# Procurely User Course, Module 2: Finding and Tracking Opportunities

> **AUTHOR'S NOTE (remove before publishing):** Draft for the CLI cleaning pass. Staff-facing voice, same as Module 1. Sources: Procurely Manual customer/04-radar and customer/05-pipeline (written 2026-11-30 from the code). The manual's two chapters disagree on one point (see author's note 1 at the end), and the lesson follows the profile chapter and the code-sourced scoring rule.

**Module objective:** By the end of this module you will be able to help a customer find, read, score and add an opportunity, explain each pipeline stage and what each plan allows, run the Qualify questions, read a Bid Decision Assessment, and describe what happens from Pursuit through Submit.

**Lessons**
- U2.1 Radar: finding opportunities
- U2.2 The pipeline: stages, moves, limits and the archive
- U2.3 Qualify and Decision
- U2.4 Pursuit, Engage and Submit

---

## U2.1 Radar: finding opportunities

> **Objective:** Help a customer find, read, score and add a first opportunity in under five minutes.

Radar is the list of open solicitations a customer can pursue, and every card on it has already been scored against the company's profile. It is titled "Opportunity Radar" on the page, sits in the menu as Radar, and is available on every plan, though viewers can look without being able to add anything to the pipeline.

**What Radar contains.** The list holds state and local solicitations only, so federal records and anything from SAM.gov are excluded. It shows only open solicitations that have not passed their close date, it leads with Georgia because Procurely serves Georgia, and demo records are hidden from normal accounts. Up to 1,000 records load at once and the page shows 50 at a time; if more than 1,000 match, a message asks the customer to narrow the filters. Staff publish solicitations through intake and import jobs also add records, so how current the list is depends on that work, a subject the Admin Course covers.

**Narrowing the list.** A customer can search by title, pick a set-aside (8(a), HUBZone, SDVOSB, VOSB, WOSB, EDWOSB, Small Business or Unrestricted), and enter a value range in thousands of dollars. A second row offers Only my counties (shown when the company chose counties, and ticked by default), a sort menu, and state and county menus, while Clear filters resets everything. Sorting offers Most Relevant (the default, highest compatibility first), Least Relevant, Most recent and Least recent. Relevance is worked out in the browser from the company's own profile, which is why the whole list loads at once.

**Reading a card.** Each card shows the title, agency, index codes, value (marked as an estimate when it is one), and the close date, which shows days left when the date is near and "Closed" when it has passed. Two small markers are worth knowing: a Set-Aside Match star appears when the opportunity's set-aside matches the company, and a Sole Source tag appears when the opportunity is eligible for sole-source award. The compatibility score appears as a colored pill, and clicking it shows the eight-factor breakdown from Module 1. Clicking the card itself opens a detail panel with the breakdown plus the agency, value, close and posted dates, set-aside, location, solicitation number, index codes, NAICS code, source, service keywords and synopsis.

**Adding to the pipeline.** A customer presses Add to Pipeline on the card or in the panel, and several outcomes are possible.

| Situation | What happens |
|---|---|
| Score below 45 (Low fit, red) | A warning says the opportunity may not be a strong fit, and the customer can Cancel or Proceed Anyway |
| Normal add | The opportunity enters the Watch stage, the message says "Added to Pipeline - view it in Watch", and the button changes to "In Pipeline" |
| Already in the pipeline | The app says the opportunity is already there |
| Plan limit reached | The "Pipeline limit reached" upgrade box opens (Free allows 3 active entries, Scout 7, Agent and Team unlimited) |

A stage named Radar does exist in the pipeline, but nothing in the app places new entries there from the Radar page, so a customer who asks why an added opportunity went to Watch has the right answer in front of them: Watch is where additions begin.

**Rules to remember.** A person can load the full list 60 times an hour, and past that the page says they have refreshed it a lot this hour, which normal use never reaches. Radar scores come from the company's own profile, so a thin profile makes every card look low, and the right fix is the profile rather than Radar. A missing revenue range also holds back the contract-worth points, as Module 1 explained.

> **Retrieval practice:** A customer says they see nothing on Radar. List three filters you would check first, and explain why a customer might also see an unusually narrow list even with no filters set.

> **Takeaway:** Radar shows open Georgia state and local solicitations scored against the customer's own profile, and adding one places it in Watch after a warning if the fit is low and a limit check if the plan is full.

> **When you're using the product:** Federal bids are the most common surprise. If a customer asks where they are, say plainly that Radar covers state and local solicitations only, and avoid suggesting the data is missing or broken.

---

## U2.2 The pipeline: stages, moves, limits and the archive

> **Objective:** Explain each stage, the move rules and the plan limits, and help a customer who is blocked or moved something by mistake.

The pipeline is a customer's list of tracked opportunities, each at a stage that says how far along it is, and moving through the stages is how a company decides, prepares and submits. It lives under the Pipeline menu with six tabs: Pipeline, Velocity, Meetings, Workspace, Calendar and Archive. Each opportunity also has its own pages for a workspace, a Compliance Room, a Pursuit Package and the Proposal Builder, all reached from the opportunity.

**The stages**

| Stage | Meaning | Typical work |
|---|---|---|
| Radar | Monitoring, not yet committed | Rarely used |
| Watch | Actively watching, evaluating fit | Review fit, read the brief |
| Qualify | Gathering intelligence before committing | Answer seven questions |
| Decision | Should the company pursue this? | Bid Decision Assessment (Agent plan and up) |
| Pursuit | Committed, building the proposal package | Pursuit Package, Compliance Room, proposal |
| Engage | Active engagement with the agency | Questions, meetings, final preparation |
| Submit | Submitted, awaiting the agency | Track the expected award date |
| Award | Won | Closed stage |
| Lost | Not won or dropped | Closed stage; needs a reason |
| Alliance | A parallel track rather than a step | Look for a prime or partners |

Radar through Decision is the analysis half of the journey, and Pursuit through Award is the action half. Alliance is a separate track a customer can step into from the early stages and return from, and a later module covers it.

**Plan rules.** Free allows 3 active entries and cannot move an entry into Pursuit, Engage, Submit, Award or Alliance, so trying shows an upgrade box that says Free accounts cannot move opportunities into that stage. Scout allows 7 active entries and the full pipeline through Award plus Alliance. Agent and Team allow unlimited entries. "Active" means not archived and not in Award or Lost, so closing or archiving entries frees room under a limit.

**The move map.** The app enforces which stage can follow which, and a move that is not on the map is refused with a message such as "An opportunity in watch cannot move straight to decision."

| From | Allowed moves |
|---|---|
| Radar | Watch, Lost, Alliance |
| Watch | Radar, Qualify, Lost, Alliance |
| Qualify | Watch, Decision, Lost, Alliance |
| Decision | Qualify, Pursuit, Lost, Alliance |
| Pursuit | Decision, Engage, Submit, Lost |
| Engage | Pursuit, Submit, Lost |
| Submit | Engage, Award, Lost |
| Award | None; it is final |
| Lost | Restorable to Radar through Decision, Pursuit, Engage or Submit |
| Alliance | Back to the stage before it, or on to Award or Lost |

Pursuit may go straight to Submit, since Engage is optional and finalizing a proposal does exactly that, and sending the same stage again is harmless. A new entry must also begin in Radar, Watch, Qualify or Decision, and an unrecognized stage name is refused. These rules became enforced on 30 November 2026, and before that date some moves the map forbids could slip through, so an older entry's history may look unusual.

**Moving an opportunity.** The stage controls on an opportunity's card in the Velocity tab move it, and the Pipeline tab offers movement as well, though whether cards can be dragged between columns is not confirmed, so describe the controls you can see rather than promising drag and drop. A Go back control returns the opportunity one stage after a confirmation, which answers the common "I moved it by mistake," and the activity log keeps the history. Moving to Lost asks for a reason of up to 300 characters first.

**The tabs.** The Pipeline tab shows columns by stage, with Alliance as its own column, and an empty pipeline reads "Ready to Track? Add Opportunities to the Pipeline." Clicking a card opens a panel with details, the bid score, service keywords, synopsis, proposal checklist and activity log, and re-competes carry a tag and competitor tracking. Velocity is the working view, with one expandable card per opportunity showing a stage tracker, a due date colored by urgency (red under 7 days, amber under 14, green after), a velocity score whose lightning icon lights above 70, and a bullseye button that opens the action for the current stage. Meetings lists pre-bid meetings extracted from solicitations with countdowns and a map, and Calendar shows close dates, meetings and award dates together. An opportunity past its close date and not yet submitted is marked expired.

**The archive.** Entries that reach Award or Lost are archived automatically 5 days after they close, and they appear on the Archive tab with a count. A customer can also archive a closed entry by hand after a confirmation and restore it later.

> **Retrieval practice:** A Free customer has three active entries and wants to add a fourth and also move one to Pursuit. Describe what the app does with each request and what you would offer.

> **Takeaway:** The pipeline moves an opportunity through enforced stages with plan-based limits, and mistakes are recoverable through Go back, the activity log and the archive rules.

> **When you're using the product:** When a customer reports being blocked, read the message on screen first, because it usually names the plan limit or the move rule. Describe an upgrade only in terms of the published plans, and send any request for different terms to the Business Owner (Joseph).

---

## U2.3 Qualify and Decision

> **Objective:** Run the seven Qualify questions with a customer, interpret the score, and read a Bid Decision Assessment without overstating it.

**Qualify.** The Qualifying Review is where a customer gathers intelligence before committing. Each of seven questions is answered Yes (1 point), Unsure (0.5) or No (0), unanswered questions count 0, and the score is the total divided by seven as a percentage.

1. Is the scope within your primary service area?
2. Do you meet the basic eligibility requirements?
3. Is the contract value within your capacity range?
4. Is the timeline workable given current workload?
5. Have you worked with this agency before?
6. Is there a pre-bid meeting, and can you attend? (Yes if no meeting is present.)
7. Do you have, or can you obtain, the required insurance and bonding?

| Score | Label |
|---|---|
| 71 and up | Strong fit, good to proceed |
| 41 to 70 | Possible fit, proceed with caution |
| 40 and below | Weak fit, consider passing |

A customer can add custom questions, but these never count toward the score. The window also shows intelligence extracted from the solicitation when staff have processed it, and a Move to Decision button advances the entry. The most common complaint, a Qualify score of only 14 percent, almost always means one answer and six blanks, which is why answering every question matters more than answering them optimistically.

**Decision and the Bid Decision Assessment.** The assessment is available on the Agent plan and up, and below that the window shows an Upgrade link. Resona's staff can run it for a customer from the staff side without a plan. It is an AI assessment built from the company's profile, insurance, bonding, certifications and past performance together with the extracted solicitation report. It returns a recommendation of Bid, Monitor or No Bid, with a confidence from 0 to 100 and a short summary, and it also lists:

- insurance and bonding gaps, and capacity (can perform, staffing gap, or subcontractor needed)
- mandatory meetings, and how to position against each evaluation factor
- a document checklist (have, need, unknown)
- risk flags with severity and mitigation, next steps, and met and unmet requirements

Reading it correctly depends on one rule. "None entered" in the company data means unconfirmed rather than "has none," and the assessment is built not to recommend No Bid merely because information is missing; in that case it says Monitor and lists what to confirm. Because an AI wrote it, a person should review it before a customer acts on it, and you should present it as decision support rather than a verdict.

> **Retrieval practice:** Score this Qualify review: three Yes, two Unsure, one No and one unanswered. Then explain what you would tell the customer to do before moving to Decision.

> **Takeaway:** Qualify turns seven questions into a fit score where blanks count as zero, and the Bid Decision Assessment adds an AI recommendation that treats missing information as unconfirmed rather than as a reason to pass.

> **When you're using the product:** Sit with the customer through the seven questions rather than leaving them to it. A customer who answers honestly, including a few Unsure answers, gets a more useful score than one who rushes to a green result.

---

## U2.4 Pursuit, Engage and Submit

> **Objective:** Describe what a customer does in each action stage, and where the Workspace, Compliance Room and Pursuit Package fit.

Once a customer commits, the work shifts from analysis to preparation, and several tools support it.

**Pursuit Package.** The customer chooses what to include from their profile: Insurance, Certifications, Team and Personnel, Past Performance, Equipment and Contacts. It saves them from retyping material the profile already holds, which is one more reason a complete profile pays off.

**Compliance Room.** This is the requirement checklist read from the solicitation. It lists compliance requirements (insurance, bonding, certifications, meetings), the required documents with an attached file for each, and the submission details such as where to submit, copies required, instructions and additional insured wording. A countdown shows days left and DUE TODAY on the final day. Ticks save a moment after the last change and merge with teammates' ticks, and Mark compliance complete records completion. If a customer moves to Engage without completing it, the app asks them to confirm, since continuing advances the pipeline regardless.

**Proposal Builder.** An Open Proposal Builder button leads to the proposal tools, which belong to the next module and require the Agent plan.

**Engage.** This stage covers active contact with the agency: questions, meetings and final preparation. The next-action rules from Module 1 prompt a customer to log a contact for the agency during Pursuit and Engage.

**Submit.** The customer records an expected award date, which feeds the Award Forecast on the Dashboard and triggers a next action two weeks before the date. Award and Lost are the closing stages, and Lost needs a reason.

**Workspace.** From Decision onward, each opportunity has one workspace page with sections for Overview, Compatibility, Qualifying, Bid Decision, Opportunity Brief, Alliance Match Panel (while the entry is still in an evaluation stage), Capability Statement, Compliance Room, Documents, Proposal and Notes. The Capability Statement section asks free-text prompts answered in the company's own words, and the proposal generator draws on those answers.

**Teams.** On a team plan, colleagues can work the same entry. Checklist ticks merge, but notes can conflict, and when someone else has changed them the app says so rather than overwriting silently.

> **Retrieval practice:** Name the three tools a customer uses between committing to a bid and submitting it, say what each is for, and explain what happens to the Dashboard when an expected award date is entered.

> **Takeaway:** Pursuit, Engage and Submit give the customer a Pursuit Package, a Compliance Room and a workspace that carry the work from commitment to an expected award date, which in turn feeds the Dashboard.

> **When you're using the product:** If a customer reaches Pursuit and asks for help with the proposal itself, check their plan first. Proposal tools belong to the Agent plan, and an honest pointer to the published plan serves them better than a workaround.

---

## Glossary

| Term | Definition |
|---|---|
| Radar | The list of open Georgia state and local solicitations, scored against the company |
| Set-Aside Match | A star showing the opportunity's set-aside matches the company |
| Sole Source tag | Marks an opportunity eligible for sole-source award |
| Pipeline stage | A step in tracking an opportunity: Watch, Qualify, Decision, Pursuit, Engage, Submit, Award, Lost, or the parallel Alliance track |
| Move map | The enforced list of which stage can follow which |
| Active entry | A pipeline entry that is not archived and not in Award or Lost |
| Qualifying Review | Seven questions scored Yes 1, Unsure 0.5, No 0 |
| Bid Decision Assessment | An Agent-plan AI review returning Bid, Monitor or No Bid |
| Velocity | The working pipeline view with stage trackers and a velocity score |
| Pursuit Package | The profile items a customer chooses to include in a bid |
| Compliance Room | The requirement and document checklist for one opportunity |
| Expected award date | The date a customer sets in Submit, used by the Award Forecast |
| Archive | Where closed entries move automatically 5 days after they close |

---

## Mastery check

Eight questions; a suggested pass mark is 80 percent.

**1.** Which solicitations does Radar include?
A. Federal and state solicitations
B. SAM.gov records plus Georgia solicitations
C. Open state and local solicitations only
D. Closed and open solicitations from any state

**2.** Where does a customer's opportunity land when they press Add to Pipeline on Radar?
A. Watch
B. Radar
C. Qualify
D. Decision

**3.** A customer's score on an opportunity is below which value before the app shows a "may not be a strong fit" warning?
A. 75
B. 60
C. 50
D. 45

**4.** A Free customer tries to move an entry to Pursuit. What happens?
A. It moves, with a warning
B. An upgrade box appears and the move does not happen
C. It moves, but the proposal tools stay locked
D. It moves after a manager approves it

**5.** A Qualify review has three Yes, two Unsure, one No and one unanswered. What is the result?
A. 100 percent, Strong fit
B. 29 percent, Weak fit
C. 71 percent, Strong fit
D. 57 percent, Possible fit

**6.** In a Bid Decision Assessment, what does "None entered" mean?
A. The company has no insurance
B. The information is unconfirmed, not necessarily absent
C. The assessment failed to run
D. The company is ineligible

**7.** When is an entry in Award or Lost archived automatically?
A. 5 days after it closes
B. 30 days after it closes
C. Immediately
D. Only when the customer archives it

**8.** Which move does the app refuse?
A. Pursuit to Submit
B. Engage to Submit
C. Watch to Decision
D. Submit to Award

> **AUTHOR'S NOTE (remove before publishing):** Answer key: 1 C, 2 A, 3 D, 4 B, 5 D, 6 B, 7 A, 8 C. Q5 arithmetic: 3 + 1 + 0 + 0 = 4, and 4 divided by 7 is about 57 percent, inside the 41 to 70 band. Positions are spread across A to D. The CLI sets the pass mark.

---

## Sources

- Procurely Manual: customer/04-radar; customer/05-pipeline (written 2026-11-30 from the code; the manual's rule is that the code wins when they disagree).

---

> **AUTHOR'S NOTE (remove before publishing): items for the CLI pass and the Business Owner**
>
> 1. **Manual conflict:** the Radar chapter says that with no revenue range, contract worth earns 0 points when an opportunity states a value. The profile chapter (which says the logic lives in two files kept in sync by a test) says the company earns a neutral 5 of 10. Module 1 and this module teach the neutral 5. Ask engineering to confirm and correct the Radar chapter.
> 2. **[confirm in the app] items kept out of lesson wording:** whether pipeline cards can be dragged between columns; exact button labels for the Velocity stage controls and drag-and-drop; the name of the unarchive control (the lesson says "restore").
> 3. **Stale-prone facts:** plan limits (3, 7, unlimited); the 1,000-record load, 50-per-page and 60-loads-per-hour limits; the 45 warning threshold; the Qualify bands (71, 41 to 70, 40 and below); the 5-day archive; velocity-score and due-date color thresholds; the 2026-11-30 enforcement change.
> 4. **Cross-reference left to the CLI:** the lesson mentions the Alliance and Proposal Builder modules by topic only; the CLI should add links if wanted.
> 5. **Practice tasks assume labelled test accounts with cleanup:** from the manual, add four entries to a Free test account (the fourth hits the limit), try to move one to Pursuit (blocked), upgrade the test organization to Agent and run a Bid Decision. These need a labelled test organization and a cleanup step; training-account setup is still an open item.
> 6. **AI review:** the Bid Decision Assessment is AI-generated, so the lesson tells staff to present it as decision support and have a person review it, in line with the staff rule that a person reviews AI-written material.
