# Procurely Admin Course, Module A3: Intake and Publishing

> **AUTHOR'S NOTE (remove before publishing):** Draft for the CLI cleaning pass. This module is for the Operator path and the Zone Leader path (Agents have no intake queue and skip it). Sources: Procurely Manual staff/S02-intake-and-publishing, staff/S12-intake-extension and, for the overnight jobs that touch intake, staff/S13-scheduled-jobs-and-integrations (written 2026-11-30 from the code). Content gate applied: the whole of S13 is otherwise platform administration (job switches, outside services, secrets) and is left to that course; only the jobs that explain intake and Radar behavior are used here.

**Module objective:** By the end of this module you will be able to take a solicitation from the staging bucket to a published opportunity, say exactly why a publish was blocked, capture a posting with the browser extension, and check the right things when Radar looks stale.

**Lessons**
- A3.1 The intake queue and the life of a record
- A3.2 Scanning, the Opportunity Brief and the publish checks
- A3.3 The browser extension
- A3.4 When Radar looks stale: common problems

---

## A3.1 The intake queue and the life of a record

> **Objective:** Describe how a solicitation becomes an opportunity, who may do each step, and the statuses a record moves through.

Intake is how a government solicitation becomes an opportunity customers can see on Radar. A person adds it, the AI reads the document and drafts the details, a person checks, a reviewer approves, and a Zone Leader or Superadmin publishes. Intake is the product's supply line, so if it stops, Radar goes stale.

**Where it lives.** Open Operations and then the Intake tab, titled Intake Workbench. Each record opens on its own page.

**Who does what.**

| Role | What they can do in intake |
|---|---|
| Operator | Add records, upload documents, run scans, edit, and submit for review; cannot approve or publish |
| Agent | No intake queue; sees Solicitations (published, read-only) instead |
| Zone Leader | Everything an Operator does, plus approve and publish |
| Superadmin | Everything, plus reject, mark a brief section Not applicable, and publish past an incomplete brief |

**The tabs.**

| Tab | What it is |
|---|---|
| My Queue | Your assigned records and submissions, most overdue first |
| Intake Workbench | All active records, filtered by status, zone, close date and operator flags; published and archived are hidden by default |
| Solicitations | Everything live on the platform, with the opportunity status (Open, Closed, Awarded, Cancelled) and a Live or Demo filter |
| Archive | Archived solicitations |
| Publish Warnings | Records published with a warning, such as an incomplete brief, no close date or no AI scan |
| Pre-Bid Meetings | Meetings pulled from published solicitations |

A Staging Bucket panel lets you drop up to 20 PDFs at a time, each up to 100 MB, and press Scan to create a record for each file and start the AI scan.

**Adding a record.** There are three ways. The New intake form (Create Intake) asks for the title, agency, source type (State Portal, County Portal, City Portal, University, Utility or Other), posting platform (for example GPR, Bonfire, Bidnet, Ionwave, OpenGov or a local listing), ingestion channel, links and dates. The Staging Bucket creates a record for every dropped file. The browser extension creates a record from the page you are viewing, which A3.3 covers. When an Operator is assigned a record, the due date is set automatically to three days out.

**Statuses.** A record moves through these in order, and the arrows below are the only moves allowed.

| Status | Meaning | Moves to |
|---|---|---|
| Draft | Just created, or sent back | Docs Needed, Archived |
| Docs Needed | Waiting on documents | Needs Review, Archived |
| Ready for Extraction, Extracting | The AI is working, set automatically | |
| Needs Review | Ready for a reviewer | Approved, Rejected, Archived |
| Approved | A reviewer accepted it | Needs Review, Archived, or Publish |
| Published | Live on Radar | None; re-publishing refreshes it |
| Rejected | A Superadmin sent it back with a reason | Draft |
| Archived | Out of the working list | Draft |

Two rules matter most. A record can never be set to Published by editing it, because only the Publish action creates the opportunity, and only a Zone Leader or Superadmin can approve. A rejected record returns to Draft with the reason shown in a red banner.

**Triage flags.** Operators can mark a record Urgent (needs immediate attention), Follow Up (requires follow-up with the agency) or Re-Evaluate (quality needs a second look).

> **Retrieval practice:** Without looking back, list the three ways to add a record and say who can move a record from Needs Review to Approved.

> **Takeaway:** A record travels from Draft through Needs Review and Approved to Published by fixed steps, and an Operator's part ends at submitting it for review.

> **When you're working in the panel:** Open My Queue first each day, because it lists your most overdue records on top. A record that sits unassigned or overdue is the quietest way for Radar to go stale.

---

## A3.2 Scanning, the Opportunity Brief and the publish checks

> **Objective:** Run and correct the AI scan, complete the Opportunity Brief and the checklist, and explain every reason a publish can be blocked.

**Uploading documents.** On the record's Documents section, add every file of the solicitation, including the main document, addenda and forms. A record can be flagged multi-document, and the platform has a combined scan that reads several documents in one pass, though how staff start it has not been confirmed, so follow the controls you see.

**Running the AI scan.** The scan reads the document and fills the title, agency, solicitation number, dates, value, county, set-aside and the Opportunity Brief. A scan can be run again, and a re-scan does not overwrite a field a person has already corrected, which is why you correct fields by hand rather than hoping a second scan fixes them. Three further tools sit on the record. Match keywords suggests the primary and secondary service keywords, Match index codes asks you to choose NAICS or NIGP first and then scans, and the duplicate check lets you mark a record as a duplicate of another.

**Reviewing the Opportunity Brief.** The brief is what customers and the Assistant read, so accuracy matters more here than anywhere else in intake. It has eight sections: Timeline, Submission, Insurance, Bonding, Evaluation, Documents, Contacts and Meetings. Each shows pass or fail, and a person reads the AI's output against the document and corrects it. Extraction is a draft until a person has checked it, and the brief does not follow addenda automatically, so you must read the amendments yourself.

Three cautions apply. A document can contain text written to steer the AI, so if a scan result looks odd or off-topic, treat the document as suspect and read it yourself. A value Procurely estimated is marked as an estimate, and you must not turn an estimate into a stated figure. And although solicitation documents are public, never paste them into an outside AI tool; use the platform's own scan.

**The completeness score and the checklist.** The completeness score is made of seven checks, each worth the same: agency confirmed, county assigned, close date set, source URL present, solicitation number, a document uploaded, and the AI scan complete. A score of 60 or more is required to publish, which means at least 5 of the 7 checks. The Publish Checklist asks you to tick five items: title and agency confirmed, source URL verified and accessible, close date confirmed, documents uploaded, and AI scan complete.

**Submit, approve, publish.** The Operator moves the record to Needs Review. A Zone Leader or Superadmin moves it to Approved, then presses Publish, and a confirmation lists any warnings.

**What blocks a publish.** All of these must be true.

- The status is Approved, or the record is already Published.
- Completeness is at least 60.
- A title and a source are present.
- All eight brief sections are filled or marked Not applicable. Only a Superadmin can mark a section Not applicable, and only a Superadmin can publish past an incomplete brief, an override that is recorded and appears in Publish Warnings.

**What Publish does.** It creates or refreshes the opportunity on Radar with its index codes, requirements, insurance and bonding lines and checklist items, matches it to saved searches, creates contacts from the brief's contacts, writes the publish log and notifies staff. Re-publishing is safe and is the way to repair or refresh a record, so when a customer says an opportunity is wrong, fix it on the record and publish again.

**After publish.** Check the Publish Warnings tab for any record that went out with a warning and fix it, because nothing else shows these once the moment has passed. Radar then shows the opportunity to customers whose profile matches, and the Dashboard's New on Radar counter picks it up. Closed opportunities cannot be added to a pipeline.

**Archive.** Archiving takes a record off the working list and needs you to re-enter your password. A weekly job also archives overdue intake, as the next lesson explains.

> **Retrieval practice:** A publish is blocked. Write down the four things you would check, in order, and the role who can fix each.

> **Takeaway:** A publish needs an Approved record, a completeness score of at least 60 and a brief with all eight sections filled or marked Not applicable, and a person must have read the AI's brief against the source before any of it goes live.

> **When you're working in the panel:** Read the addenda before you trust the brief. The brief reflects the main document only, and an amendment that moves a close date or changes a requirement is exactly the kind of error a customer acts on.

---

## A3.3 The browser extension

> **Objective:** Install the extension, capture a posting with its documents, and link the capture to an Intake Report.

Procurely Intake Capture is a Chrome extension that copies a solicitation's facts from a procurement portal page into a new intake record, so staff do not retype them. It reads page details and links and does not read or parse the documents, which it attaches for the normal scan. It is for internal use only and is not in the Chrome Web Store.

**Who can use it.** Staff who have been given an API key by a Superadmin. The key can only create intake records, attach index codes, attach a document, and read the names of your own open Intake Reports, so a leaked key cannot reach anything else. Treat the key as a secret regardless: never share it, paste it into chat, or save it in a document, and if it leaks a Superadmin revokes it. A lost key cannot be recovered and has to be replaced.

**Setting it up once.**

1. A Superadmin gives you your key once, so copy it at that moment.
2. Install the extension from the folder the team provides, using Chrome's extensions page with Developer mode on and Load unpacked. Accept the permission to read and change data on websites, which is intentional so the panel can stay open as you move between tabs. Install it only on a work browser profile.
3. Click the extension icon and open its Settings, which opens in a normal tab so it stays open while you fetch the key.
4. Enter the Procurely API base URL and your key, then Save. The base URL must start with https://, with exceptions only for developers working locally.

**Capturing a posting.**

1. Open the solicitation page on the portal. Do not capture pages that need a login you are not allowed to use for Procurely.
2. Click the extension icon so the side panel opens, and it stays open while you scroll and click.
3. Check the fields it filled: Original Posting Name, Posting URL, Source, Agency, Solicitation Number, Open Date, Close Date, State, County and Source Type, and the flags Addendum (addenda issued), Multi-Doc (attachments beyond the main solicitation) and E-Bid (needs an electronic bidding portal). Add notes, which are saved as operator notes.
4. Add any index codes you see on the page.
5. Tick the links worth keeping, remembering that only http and https links are kept.
6. Add the files under Documents to Attach, up to 100 MB each. They go straight to the record, and any that fail are listed by name with the reason so you can retry from the record.
7. Press Capture to Procurely, which creates a new intake record whose scan you start from the record.

Rescan Page re-reads the current page and replaces the form, which is deliberate so that switching tabs never wipes your work, and everything you type is saved as a draft even if you close the panel. Drafts are kept per page, so a "disappeared" draft usually means you used Rescan or opened a different page.

**Tying captures to an Intake Report.** If you have an Intake Report open in the Workbench, the panel shows an Intake report box. Choose the report and the directory source for the county, and each capture is linked to that source exactly. Choosing no source files it under the report's unmatched list, and Refresh reloads your open reports.

**A captured record is a draft.** A person still reads the documents and the Opportunity Brief before anything is published.

**Common problems.** A message that the base URL must start with https:// means you should enter the https address of the backend. A capture that fails usually means the key was revoked, the URL is wrong or the key belongs to someone else, so check those three.

> **Retrieval practice:** List what the extension captures from a page, what it does with documents, and what the API key can and cannot do.

> **Takeaway:** The extension saves retyping by copying a page's facts and attaching its documents to a new draft record, and it never reads those documents, so the scan and a person's review still follow.

> **When you're working in the panel:** Tie each capture to the right directory source when you are working an Intake Report. It is the step that turns a pile of captures into a reliable "last checked" record for each source.

---

## A3.4 When Radar looks stale: common problems

> **Objective:** Check the right things when customers say Radar is empty or old, and explain the overnight jobs that affect intake.

Customers see only what intake has published and what the overnight jobs have left open, so a stale Radar usually has one of a few causes. Check them in this order.

1. **Is intake publishing?** Look at My Queue, the Intake Workbench and Publish Warnings for records stuck in Draft, Docs Needed or Needs Review.
2. **Did the overnight close job run?** At 12:15 a.m. Eastern each night, Georgia opportunities whose close date has passed are closed and leave Radar.
3. **Is something being archived you expected to see?** Each Sunday at 3 a.m. Eastern, intake records that are 30 or more days past close with no final status are soft-archived, never hard deleted, and they can be restored to Draft.
4. **Is a record hiding because of a filter?** The Intake Workbench excludes published and archived records by default, so check the status filter before concluding a record is missing.

Two other overnight jobs touch your work. At 4:30 a.m. Eastern, pre-bid meetings more than 14 days past with no report are cleared, which shrinks the Workbench queue, and on Mondays an aged intake-issue alert flags problems that have stayed open a long time. If a stale Radar does not trace to any of these, tell a Zone Leader, because the cause may be a platform-level problem that Operators cannot see.

**Common questions and their answers.**

- **"Publish says the brief is incomplete."** One of the eight sections is empty. Fill it, or ask a Superadmin to mark it Not applicable where the solicitation really has none.
- **"Publish says completeness is below 60."** You are missing three or more of the seven checks, and the list shows which.
- **"I cannot approve."** You are an Operator, so submit the record for review.
- **"A customer says an opportunity is wrong."** Fix it on the record and publish again.

> **Retrieval practice:** A Zone Leader says Radar has shown nothing new for two days. List the first three places you would look.

> **Takeaway:** A stale Radar usually traces to records stuck before publication or to a routine overnight close or archive, and a short ordered check finds the cause faster than guessing.

> **When you're working in the panel:** When you answer a customer who says something "vanished overnight," name the job that explains it rather than guessing. The closing and archiving jobs are routine, predictable and easy to explain once you know them.

---

## Glossary

| Term | Definition |
|---|---|
| Intake | The process that turns a solicitation into a published opportunity |
| Intake Workbench | The page where staff work intake records |
| Staging Bucket | A drop area for up to 20 PDFs that creates a record for each |
| AI scan | The platform's own reading of a document to fill record fields |
| Opportunity Brief | The eight-section summary customers and the Assistant read |
| Completeness score | Seven equal checks; 60 or more is needed to publish |
| Publish Checklist | Five items to tick before publishing |
| Needs Review, Approved, Published | Record statuses for reviewing, accepting and going live |
| Not applicable | A marking only a Superadmin can place on a brief section |
| Publish Warning | A record that went live with a flagged gap |
| Operator flags | Urgent, Follow Up and Re-Evaluate triage marks |
| Intake Capture extension | The Chrome extension that copies a posting into a record |
| API key | A secret that lets the extension create intake records and nothing else |
| Addendum | An amendment to a solicitation that the brief does not follow automatically |

---

## Mastery check

Eight questions; a suggested pass mark is 80 percent.

**1.** What completeness score is the minimum needed to publish?
A. 40
B. 50
C. 60
D. 80

**2.** Who can mark an Opportunity Brief section Not applicable?
A. A Superadmin only
B. Any Operator
C. Any Zone Leader
D. The customer

**3.** Which status can never be set by editing a record?
A. Draft
B. Needs Review
C. Approved
D. Published

**4.** What can an Operator do in intake?
A. Approve and publish records
B. Add records, run scans and submit for review, but not approve or publish
C. Only read published solicitations
D. Reject records and override the brief

**5.** What does a re-scan do to a field a person has already corrected?
A. It leaves the corrected field alone
B. It overwrites the field with the AI's new reading
C. It flags the field as a duplicate
D. It clears the field

**6.** What does the browser extension do with a solicitation's documents?
A. It reads and summarizes them
B. It uploads them to an outside AI tool
C. It attaches them to the record without reading them
D. It ignores them

**7.** What does a Publish Warning tell you?
A. The record was rejected
B. The record is a duplicate
C. The record is archived
D. The record went live with a flagged gap, such as an incomplete brief, no close date or no AI scan

**8.** What can an extension API key do?
A. Read any customer's data
B. Create intake records, attach index codes and documents, and read the names of your own open Intake Reports
C. Publish opportunities
D. Change staff roles

> **AUTHOR'S NOTE (remove before publishing):** Answer key: 1 C, 2 A, 3 D, 4 B, 5 A, 6 C, 7 D, 8 B. Positions are spread across A to D. The CLI sets the pass mark.

---

## Sources

- Procurely Manual: staff/S02-intake-and-publishing; staff/S12-intake-extension; staff/S13-scheduled-jobs-and-integrations (intake-related jobs only) (written 2026-11-30 from the code; the manual's rule is that the code wins when they disagree).

---

> **AUTHOR'S NOTE (remove before publishing): items for the CLI pass and the Business Owner**
>
> 1. **[confirm in the app] item kept neutral:** how staff start the combined multi-document scan (lesson says to follow the controls on screen).
> 2. **Content gate:** left to the platform administration course: the job master switch and its boot-log check, the full job schedule, the outside-services table (including which AI vendor and model does extraction), secrets and rotation, creating and revoking API keys, the extension's signing key file, and the manual's reference to the incident plan. The lesson says "the platform's own AI scan" rather than naming a vendor or model.
> 3. **Wording changes from the manual:** file paths, script names and the extension's folder name are left out ("the folder the team provides"); "Superadmin" kept where the manual names it. The manual's "operator notes" is kept.
> 4. **Stale-prone facts:** the 60-point publish threshold (5 of 7 checks); the 20-file and 100 MB staging limits; the 3-day automatic due date; the five checklist items and eight brief sections; the Sunday 3 a.m. weekly archive (30 days past close); the 12:15 a.m. close job; the 14-day pre-bid grace; the extension version (1.3.0) and its permission behavior; posting platform and source type lists.
> 5. **Prompt-steering caution:** the manual says a document can contain text written to steer the AI. The lesson tells staff to treat an odd scan as a suspect document. Confirm with engineering that this is how you want staff to handle and report it.
> 6. **Real solicitations in labs:** the manual's practice task uses a real public solicitation uploaded to a test record. Use only public solicitation documents, never a customer's document, and keep test records clearly labelled and out of customer counts. Publishing a lab record creates a live opportunity on Radar, so the lab needs either a labelled test record that is archived immediately or a Demo filter approach; training-account setup is still an open item.
> 7. **Roles for the lab:** approve and publish are Zone Leader and Superadmin only, so the Operator and Zone Leader practicals must be run as a pair.
> 8. **Operator path practical (from the manual):** "Operator publishes a real public solicitation" conflicts with the rule that Operators cannot publish. Treat the practical as "Operator takes a record to Needs Review, Zone Leader approves and publishes."
