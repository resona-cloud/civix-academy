#!/usr/bin/env python3
"""Generate a course-seeding migration from the module markdown files.

Handles the format used by High Yield Sales and Relationship Building:
  ## Module N: Title
  ## Lesson N.M: Title      (> **Objective**, ### page headings, > Retrieval Practice /
                              Takeaway / When you're working..., ### Glossary table)
  ## Module N Mastery Check (**Q1.** prompt, - A. option, **bold** + (correct))
  ## Course-End Review      (same question format, last module only)

Usage: course_from_markdown.py CONFIG.json OUT.sql [--digest]
CONFIG: slug, title, description, id_prefix, category_prefix, source_dir, files[],
        retrieval (path to JSON {"1.1": {prompt, options[4], correct, explanation}}),
        review_title, check_title (default "Module {n} Check")
Same content model as 0018/0020: one gated multiple-choice retrieval question per
lesson, one gated block per module-check question, exam + quick_review rows.
"""
import json, re, sys, os, collections

SHUFFLE = False
SHUFFLE_COUNT = [0]
DRAFT_NOTES = []  # editor notes found in the source; reported, never published


def clean(text):
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)      # links -> text
    text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
    text = re.sub(r"(?<![\w*])\*([^*\n]+)\*(?![\w*])", r"\1", text)
    text = text.replace("`", "")
    return re.sub(r"\s+", " ", text).strip()


def table_rows(lines):
    cells = [[c.strip() for c in l.strip().strip("|").split("|")] for l in lines]
    header, rows = cells[0], [r for r in cells[2:]]
    out = []
    for r in rows:
        if len(header) == 2:
            out.append(f"{clean(r[0])}: {clean(r[1])}")
        else:
            parts = [clean(r[0])] + [f"{clean(header[i])}: {clean(r[i])}" for i in range(1, len(r))]
            out.append(". ".join(p.rstrip(".") for p in parts if p))
    return [o if o.endswith((".", "?", "!", '"')) else o for o in out]

FORMAT = ""


def convert_procurely(text):
    """Procurely staff-course drafts -> the House format the parser reads.
    Differences: "## U1.1 Title" lessons, inline "> **Objective:** ..." labels,
    bold lines as sub-headings, unmarked quiz options with the answer key held in an
    author's note, and author's notes / sources that are never published."""
    lines = text.split("\n")
    keys, out, i = [], [], 0
    while i < len(lines):  # pull author's notes (keeping answer keys) out of the text
        if lines[i].startswith("> **AUTHOR'S NOTE"):
            j = i
            while j < len(lines) and lines[j].startswith(">"):
                j += 1
            note = " ".join(l.lstrip("> ") for l in lines[i:j])
            m = re.search(r"answer key: ((?:\d+ [A-D](?:, )?)+)", note, re.I)
            if m:
                keys.append({int(a): b for a, b in re.findall(r"(\d+) ([A-D])", m.group(1))})
            i = j
            continue
        out.append(lines[i])
        i += 1
    lines, res, section, key_i, mod_n, skip = out, [], "", 0, None, False
    for l in lines:
        m = re.match(r"# Procurely .*? Module [UA]?(\d+): (.+)", l)
        if m:
            mod_n = m.group(1)
            res.append(f"## Module {mod_n}: {m.group(2)}")
            continue
        if l.startswith("## "):
            skip = False
            h = l[3:].strip()
            mm = re.match(r"[UA](\d+)\.(\d+) (.+)", h)
            if mm:
                section = "lesson"
                res.append(f"## Lesson {mm.group(1)}.{mm.group(2)}: {mm.group(3)}")
            elif h == "Glossary":
                section = "glossary"
                res.append("### Glossary")
            elif h.lower() == "mastery check":
                section = "quiz"
                res.append(f"## Module {mod_n} Mastery Check")
            elif re.search(r"end review", h, re.I):
                section = "quiz"
                res.append("## Course-End Review")
            elif h == "Sources":
                skip = True
            else:
                section = ""
                res.append(l)
            continue
        if skip:
            continue
        if section == "lesson":
            m = re.match(r"> \*\*(Objective|Retrieval practice|Takeaway|When you.re [^*:]+):\*\* ?(.*)", l)
            if m:
                label = {"Retrieval practice": "Retrieval Practice"}.get(m.group(1), m.group(1))
                res.append(f"> **{label}**")
                res.append("> " + ("1. " if label == "Retrieval Practice" else "") + m.group(2))
                continue
            m = re.match(r"\*\*([^*]+)\*\*$", l.strip())
            if m:
                res.append("### " + m.group(1).strip().rstrip("."))
                continue
        if section == "quiz":
            m = re.match(r"\*\*(\d+)\.\*\* (.*)", l)
            if m:
                res.append(f"**Q{m.group(1)}.** {m.group(2)}")
                cur_q = int(m.group(1))
                cur_key = keys[min(key_i, len(keys) - 1)] if keys else {}
                continue
            m = re.match(r"([A-D])\. (.*)", l)
            if m:
                right = cur_key.get(cur_q) == m.group(1)
                res.append(f"- {m.group(1)}. {m.group(2)}" + (" (correct)" if right else ""))
                continue
            if l.startswith("**") is False and l.strip() == "---":
                pass
        if section == "quiz" and l.strip() == "---":
            key_i += 1
        res.append(l)
    return "\n".join(res)


def parse_questions(lines):
    qs, cur = [], None
    for line in lines:
        m = re.match(r"\*\*Q(\d+)\.\*\*\s*(.*)", line)
        if m:
            cur = {"n": int(m.group(1)), "prompt": clean(re.sub(r"^\(Module \d+\)\s*", "", m.group(2))), "options": [], "correct": None}
            qs.append(cur)
            continue
        m = re.match(r"- (\*\*)?([A-D])\.\s*(.*?)(\*\*)?( \(correct\))?\s*$", line)
        if m and cur is not None:
            text = m.group(3)
            is_correct = bool(m.group(5)) or bool(re.search(r"\(correct[^)]*\)\s*$", text))
            text = re.sub(r"\*\*|\s*\(correct[^)]*\)\s*$", "", text).strip()
            cur["options"].append(clean(text))
            if is_correct:
                cur["correct"] = m.group(2).lower()
            assert m.group(2).lower() == "abcd"[len(cur["options"]) - 1], (cur["n"], line)
    for q in qs:
        assert len(q["options"]) == 4 and q["correct"], f"bad question: {q}"
        if SHUFFLE and not re.search(r"\b(neither|both|all of the above|none of the above)\b", " ".join(q["options"]), re.I):
            # the source skews its answer letters; swap the right answer into a rotating slot
            target = SHUFFLE_COUNT[0] % 4
            SHUFFLE_COUNT[0] += 1
            cur_i = "abcd".index(q["correct"])
            q["options"][cur_i], q["options"][target] = q["options"][target], q["options"][cur_i]
            q["correct"] = "abcd"[target]
    return qs


def blockify(body_lines):
    """Lines of one page -> list of rich_text paragraph groups / callouts."""
    blocks, para, group = [], [], []

    def flush_para():
        if para:
            group.append(clean(" ".join(para)))
            para.clear()

    def flush_group():
        flush_para()
        if group:
            blocks.append(("rich_text", list(group)))
            group.clear()

    i = 0
    while i < len(body_lines):
        line = body_lines[i]
        s = line.strip()
        if not s or s == "---":
            flush_para()
        elif s.startswith("|"):
            flush_group()
            j = i
            while j < len(body_lines) and body_lines[j].strip().startswith("|"):
                j += 1
            blocks.append(("rich_text", table_rows(body_lines[i:j])))
            i = j
            continue
        elif re.match(r"(- |\d+\. )", s):
            flush_para()
            group.append(clean(s[2:] if s.startswith("- ") else s))
        elif s.startswith(">"):
            flush_para()
            text = s.lstrip("> ").strip()
            if text.startswith("**Draft note for the course editor"):
                DRAFT_NOTES.append(clean(text))
            else:
                group.append(clean(text))
        else:
            para.append(s)
        i += 1
    flush_group()
    return blocks


def parse_module(path):
    raw = open(path, encoding="utf-8").read()
    lines = (convert_procurely(raw) if FORMAT == "procurely" else raw).split("\n")
    mod = {"lessons": [], "check": [], "glossary": [], "review": []}
    for l in lines:
        m = re.match(r"## Module (\d+): (.+)", l)
        if m:
            mod["n"], mod["title"] = int(m.group(1)), clean(m.group(2))
            break

    # top-level sections split on '## '
    idx = [i for i, l in enumerate(lines) if l.startswith("## ")] + [len(lines)]
    for a, b in zip(idx, idx[1:]):
        head, seg = lines[a], lines[a:b]
        mm = re.match(r"## Lesson (\d+)\.(\d+): (.+)", head)
        if mm:
            mod["lessons"].append(parse_lesson(int(mm.group(1)), int(mm.group(2)), clean(mm.group(3)), seg[1:]))
        elif re.match(r"## Module \d+ Mastery Check", head):
            end = next((k for k, l in enumerate(seg) if l.startswith("### Author")), len(seg))
            mod["check"] = parse_questions(seg[:end])
        elif head.startswith("## Course-End Review"):
            end = next((k for k, l in enumerate(seg) if l.startswith("### Author")), len(seg))
            mod["review"] = parse_questions(seg[:end])

    # glossary may sit at the tail of the last lesson segment
    for k, l in enumerate(lines):
        if re.match(r"### (Chunk \d+: )?Glossary", l):
            t = k + 1
            while t < len(lines) and not lines[t].startswith("|"):
                t += 1
            rows = []
            while t < len(lines) and lines[t].startswith("|"):
                rows.append(lines[t])
                t += 1
            for r in table_rows(rows):
                term, _, definition = r.partition(": ")
                mod["glossary"].append((term, definition.rstrip(".") if definition.count(".") == 1 and definition.endswith(".") else definition))
    return mod


def parse_lesson(mn, ln, title, seg):
    # cut at the glossary heading, which lives in the last lesson's segment
    gl = lambda l: re.match(r"### (Chunk \d+: )?Glossary", l)
    cut = next((k for k, l in enumerate(seg) if gl(l)), None)
    if cut is not None:
        end = next((k for k in range(cut + 1, len(seg)) if seg[k].startswith((">", "## "))), len(seg))
        seg = seg[:cut] + seg[end:]
    lesson = {"n": ln, "module": mn, "title": title, "objective": "", "pages": [], "takeaway": "", "when": "", "retrieval": [], "words": 0}
    page = None
    buf = []

    def flush():
        nonlocal buf
        if page is not None:
            page["blocks"].extend(blockify(buf))
        buf = []

    i = 0
    while i < len(seg):
        line = seg[i]
        if line.startswith("> **Objective**"):
            j = i + 1
            txt = []
            while j < len(seg) and seg[j].startswith(">"):
                txt.append(seg[j].lstrip("> ").strip())
                j += 1
            lesson["objective"] = clean(" ".join(txt))
            i = j
            continue
        m = re.match(r"> \*\*(Retrieval Practice|Takeaway|When you.re (?:working with an? (?:customer|supplier|buyer|team)|using the product|working in the panel))\*\*", line)
        if m:
            j = i + 1
            txt = []
            while j < len(seg) and seg[j].startswith(">"):
                txt.append(seg[j].lstrip("> ").strip())
                j += 1
            key = m.group(1)
            if key == "Takeaway":
                lesson["takeaway"] = clean(" ".join(txt))
            elif key == "Retrieval Practice":
                lesson["retrieval"] = [clean(re.sub(r"^\d+\.\s*", "", t)) for t in txt]
            else:
                lesson["when"] = clean(" ".join(txt))
                lesson["when_title"] = clean(m.group(1))
            i = j
            continue
        if line.startswith("### "):
            flush()
            page = {"title": clean(re.sub(r"^Chunk \d+: ", "", line[4:])), "blocks": []}
            lesson["pages"].append(page)
        else:
            if page is None and line.strip() and line.strip() != "---":
                page = {"title": "Overview", "blocks": []}
                lesson["pages"].append(page)
            buf.append(line)
        i += 1
    flush()
    lesson["pages"] = [p for p in lesson["pages"] if p["blocks"]]
    lesson["words"] = sum(len(" ".join(b[1]).split()) for p in lesson["pages"] for b in p["blocks"]) + len((lesson["objective"] + lesson["takeaway"] + lesson["when"]).split())
    return lesson


# ---------------------------------------------------------------- SQL
def J(obj):
    s = json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
    assert "$j$" not in s
    return f"$j${s}$j$::jsonb"


def q(s):
    return "'" + s.replace("'", "''") + "'"


def question_json(qid, q_, pos, explanation=None):
    ans_text = q_["options"]["abcd".index(q_["correct"])]
    return {
        "id": qid, "assessment_id": None, "question_type": "multiple_choice", "prompt": q_["prompt"],
        "explanation": explanation or f"Correct answer: {ans_text}", "points": 1, "position": pos,
        "options": [{"id": "abcd"[i], "label": t} for i, t in enumerate(q_["options"])],
        "correct_option_id": q_["correct"],
    }


def generate(cfg, out):
    base = cfg["source_dir"]
    mods = [parse_module(os.path.join(base, f)) for f in cfg["files"]]
    retr = json.load(open(cfg["retrieval"], encoding="utf-8"))
    prefix, cat = cfg["id_prefix"], cfg["category_prefix"]
    problems = []
    dist = collections.Counter()

    sql = []
    w = sql.append
    total_minutes = 0
    stats = collections.Counter()
    w("begin;\n")
    w(cfg["header_comment"].rstrip() + "\n")
    w("do $$\ndeclare\n  v_course_id uuid;\n  v_m uuid;\n  v_l uuid;\n  v_p uuid;\n  v_exam_id uuid;\nbegin")

    minutes_all = []
    for mod in mods:
        for les in mod["lessons"]:
            minutes_all.append(max(3, round(les["words"] / 125)))
        minutes_all.append(10)
    total_minutes = sum(minutes_all)

    w(f"  insert into public.courses (slug, title, description, certification_id, status, position, estimated_minutes)\n  values (\n    {q(cfg['slug'])},\n    {q(cfg['title'])},\n    {q(cfg['description'])},\n    null,\n    {q(cfg.get('status', 'published'))},\n    (select coalesce(max(position), 0) + 1 from public.courses),\n    {total_minutes}\n  )\n  returning id into v_course_id;\n")

    for mod in mods:
        mn = mod["n"]
        stats["modules"] += 1
        w(f"  ------------------------------------------------------------------\n  -- MODULE {mn}: {mod['title']}\n  ------------------------------------------------------------------")
        w(f"  insert into public.modules (course_id, title, description, position)\n  values (v_course_id, {q(mod['title'])}, '', {mn})\n  returning id into v_m;\n")
        for les in mod["lessons"]:
            key = f"{mn}.{les['n']}"
            if key not in retr:
                problems.append(f"missing retrieval question for lesson {key}")
                continue
            if not les["pages"]:
                problems.append(f"lesson {key} has no content")
                continue
            r = retr[key]
            r_q = {"prompt": r["prompt"], "options": r["options"], "correct": "abcd"[r["correct"]]}
            assert len(r["options"]) == 4
            dist[r_q["correct"]] += 1
            minutes = max(3, round(les["words"] / 125))
            stats["lessons"] += 1
            w(f"  -- Lesson {key} -- {les['title']}")
            w(f"  insert into public.lessons (module_id, title, description, position, estimated_minutes, is_check)\n  values (v_m, {q(les['title'])}, '', {les['n']}, {minutes}, false)\n  returning id into v_l;\n")
            pos = 0
            for pi, page in enumerate(les["pages"]):
                pos += 1
                stats["pages"] += 1
                w(f"  insert into public.lesson_pages (lesson_id, title, position) values (v_l, {q(page['title'])}, {pos}) returning id into v_p;")
                rows, bp = [], 0
                if pi == 0 and les["objective"]:
                    bp += 1
                    rows.append(f"    (v_p, 'callout', {bp}, {J({'title': 'Objective', 'tone': 'info', 'body': les['objective']})})")
                for kind, body in page["blocks"]:
                    bp += 1
                    rows.append(f"    (v_p, 'rich_text', {bp}, {J({'body': body})})")
                if pi == len(les["pages"]) - 1:
                    bp += 1
                    stats["activities"] += 1
                    qid = "%s-l%d%d-retrieval" % (prefix, mn, les["n"])
                    act = {"gates_progress": True, "question": question_json(qid, r_q, 1, r.get("explanation"))}
                    rows.append("    (v_p, 'activity', %d, %s)" % (bp, J(act)))
                stats["blocks"] += len(rows)
                w("  insert into public.content_blocks (lesson_page_id, block_type, position, content) values\n" + ",\n".join(rows) + ";\n")
            pos += 1
            stats["pages"] += 1
            rec = []
            if les["takeaway"]:
                rec.append(f"    (v_p, 'callout', 1, {J({'title': 'Takeaway', 'tone': 'success', 'body': les['takeaway']})})")
            if les["when"]:
                when = {"title": les.get("when_title", "When you're working with a customer"), "tone": "info", "body": les["when"]}
                rec.append("    (v_p, 'callout', %d, %s)" % (len(rec) + 1, J(when)))
            if not rec:
                problems.append(f"lesson {key} has no takeaway")
            w(f"  insert into public.lesson_pages (lesson_id, title, position) values (v_l, 'Recap', {pos}) returning id into v_p;")
            w("  insert into public.content_blocks (lesson_page_id, block_type, position, content) values\n" + ",\n".join(rec) + ";\n")
            stats["blocks"] += len(rec)

        # module check
        if len(mod["check"]) != 8:
            problems.append(f"module {mn} check has {len(mod['check'])} questions")
        nl = len(mod["lessons"]) + 1
        title = cfg.get("check_title", "Module {n} Check").format(n=mn)
        stats["lessons"] += 1
        stats["pages"] += 1
        w(f"  -- Module {mn} check")
        w(f"  insert into public.lessons (module_id, title, description, position, estimated_minutes, is_check)\n  values (v_m, {q(title)}, '', {nl}, 10, true)\n  returning id into v_l;\n")
        w(f"  insert into public.lesson_pages (lesson_id, title, position) values (v_l, {q(title)}, 1) returning id into v_p;")
        rows = [f"    (v_p, 'callout', 1, {J({'title': title, 'tone': 'info', 'body': 'Answer every question correctly to finish the course lessons.'})})"]
        for qq in mod["check"]:
            dist[qq["correct"]] += 0
            qid = "%s-m%d-check-%d" % (prefix, mn, qq["n"])
            act = {"gates_progress": True, "question": question_json(qid, qq, qq["n"])}
            rows.append("    (v_p, 'activity', %d, %s)" % (qq["n"] + 1, J(act)))
            stats["activities"] += 1
        stats["blocks"] += len(rows)
        w("  insert into public.content_blocks (lesson_page_id, block_type, position, content) values\n" + ",\n".join(rows) + ";\n")

    # exam + quick review
    review = [q_ for m in mods for q_ in m["review"]]
    if len(review) != cfg.get("review_count", 12):
        problems.append(f"course-end review has {len(review)} questions")
    w("  ------------------------------------------------------------------\n  -- Course-end cumulative review: exam (80% to pass) + quick_review that\n  -- samples from the exam's pool (see 0013_study_center_schema.sql).\n  ------------------------------------------------------------------")
    w(f"  insert into public.assessments (course_id, assessment_type, title, passing_score, question_count, status)\n  values (v_course_id, 'exam', {q(cfg['review_title'])}, 80, {len(review)}, 'published')\n  returning id into v_exam_id;\n")
    qr = min(7, len(review))
    w(f"  insert into public.assessments (course_id, assessment_type, title, question_count, status)\n  values (v_course_id, 'quick_review', {q(cfg['quick_title'])}, {qr}, 'published');\n")
    rows = []
    for k, qq in enumerate(review, 1):
        ans = qq["options"]["abcd".index(qq["correct"])]
        data = {"options": [{"id": "abcd"[i], "label": t} for i, t in enumerate(qq["options"])], "correct_option_id": qq["correct"]}
        rows.append(f"    (v_exam_id, 'multiple_choice', {q(qq['prompt'])}, {q('Correct answer: ' + ans)}, 1, {k}, {J(data)})")
    w("  insert into public.assessment_questions (assessment_id, question_type, prompt, explanation, points, position, data) values\n" + ",\n".join(rows) + ";\n")

    # glossary
    w("  ------------------------------------------------------------------\n  -- Glossary: scoped to this course via glossary_terms.course_id (0017).\n  -- on conflict skips a term another course already defines\n  -- (normalized_term is globally unique).\n  ------------------------------------------------------------------")
    grows, seen = [], set()
    for mod in mods:
        for term, definition in mod["glossary"]:
            if term.lower() in seen:
                continue
            seen.add(term.lower())
            grows.append(f"  ({q(term)}, {q(definition)}, {q(cat + ': ' + mod['title'])}, v_course_id, 'published')")
    stats["glossary"] = len(grows)
    w("  insert into public.glossary_terms (term, definition, category, course_id, status) values\n" + ",\n".join(grows) + "\n  on conflict (normalized_term) do nothing;")
    w("end $$;\n\ncommit;")

    open(out, "w", encoding="utf-8").write("\n".join(sql) + "\n")
    review_dist = collections.Counter(q_["correct"] for q_ in review)
    check_dist = collections.Counter(q_["correct"] for m in mods for q_ in m["check"])
    return {"stats": dict(stats), "minutes": total_minutes, "problems": problems, "draft_notes": DRAFT_NOTES,
            "retrieval_answers": dict(sorted(collections.Counter("abcd"[retr[k]["correct"]] for k in retr).items())),
            "check_answers": dict(sorted(check_dist.items())), "review_answers": dict(sorted(review_dist.items())),
            "glossary_terms": [g.split("'")[1] for g in grows]}


if __name__ == "__main__":
    cfg = json.load(open(sys.argv[1]))
    SHUFFLE = bool(cfg.get("shuffle_answers"))
    FORMAT = cfg.get("format", "")
    if "--digest" in sys.argv:
        for f in cfg["files"]:
            m = parse_module(os.path.join(cfg["source_dir"], f))
            for l in m["lessons"]:
                print(f"\n=== {m['n']}.{l['n']} {l['title']}\nOBJ: {l['objective']}\nTAKE: {l['takeaway']}\nWHEN: {l['when']}\nRETR: " + " | ".join(l["retrieval"]))
        sys.exit()
    res = generate(cfg, sys.argv[2])
    if cfg.get("text_replace"):
        t = open(sys.argv[2], encoding="utf-8").read()
        for a, b in cfg["text_replace"].items():
            t = t.replace(a, b)
        open(sys.argv[2], "w", encoding="utf-8").write(t)
    print(json.dumps(res, indent=1, ensure_ascii=False))
