# Procurely Admin Course, Module A5: Zone Leadership

> **AUTHOR'S NOTE (remove before publishing):** Draft for the CLI cleaning pass. This module is for the Zone Leader path, and Superadmins take it as well. Sources: Procurely Manual staff/S06-zones-and-territory and staff/S08-agent-submissions (written 2026-11-30 from the code), together with the Zone Leader rows already used in Modules A1 to A4. This module also holds the 12-question Admin Course end review and the closing practicals. The platform administration material that used to be Module A6 is a separate restricted course and is not included.

**Module objective:** By the end of this module you will be able to name the five zones, assign staff to a zone and explain why that changes what they see, keep the County Directory and Territory Reviews current, take an agent submission from Pending to Complete while applying the fee rule exactly, and describe the other duties that belong to a Zone Leader.

**Lessons**
- A5.1 Zones and territory
- A5.2 Assigning staff to zones
- A5.3 Agent submissions and the one-time fee
- A5.4 The rest of the Zone Leader's duties

---

## A5.1 Zones and territory

> **Objective:** Name the five zones, explain what a zone controls, and use the Zone Management tabs.

Georgia is divided into five zones, and a zone is a set of counties with staff assigned to it. Zones decide which accounts and prospects an Agent can see, how new work is routed, and how health is measured, and the Zones menu item is where Zone Leaders manage all of it. Only Superadmins and Zone Leaders see the menu item, though a zone still limits what Agents and Operators see everywhere else.

| Zone | Name |
|---|---|
| Z1 | Metro Atlanta Core (Fulton, DeKalb, Cobb, Gwinnett, Clayton, Fayette, Henry, Rockdale, Douglas, Newton) |
| Z2 | Metro Atlanta Outer Ring (Cherokee, Forsyth, Paulding, Barrow, Bartow, Carroll, Coweta, Spalding, Walton, Oconee) |
| Z3 | Central Georgia (21 counties, including Bibb, Houston, Richmond and Columbia) |
| Z4 | Coastal and South Georgia (57 counties, including Chatham, Glynn and Lowndes) |
| Z5 | North and Other Georgia |

A county saved on an intake record sets its zone automatically, and a lead that falls outside every zone is tagged OCN, Outside Current Network, rather than dropped. Zones are Georgia only today, because other states appear in the agency list but are not served. A record with no zone almost always has no county, or a county that is not in the map, so the fix is to set the county.

**The tabs on Zone Management.**

| Tab | What it does |
|---|---|
| Assignments | Who works which zone, as Zone Leader or Rep; add or remove an assignment |
| Zone Health | Health indicators for each zone |
| Coverage | Agency coverage: Total Agencies, Active, Georgia agencies with a county, and agencies with a portal link |
| Team Snapshot | For one zone: the Reps in it, their sales pipeline and recent activity (needs a Rep assignment for the zone) |
| Territory Density | Opportunity density by county |
| County Directory | Procurement sources for each county |
| Territory Reviews | The narrative review written for each zone |

The exact measures behind Zone Health have not been confirmed, so read the labels on screen rather than quoting them. The page also has a Benchmark tab that compares zones; this course does not teach it.

**The County Directory.** It lists the procurement sources for each county, meaning portals and agency contacts, and it is synced from monday.com. Each source has a check cadence, which is how often it should be looked at again, from 1 to 90 days or the default for its type. The page shows whether a source is Current, Stale, Never checked or has an Open issue, together with who last checked it and the outcome. Agents see the directory but not the intake check history. The information is public-record information about agencies, and keeping it current matters because stale sources are how solicitations get missed.

**Territory Reviews.** A Monday job generates a narrative review for each zone, and a person finishes it. A Zone Leader fills in the narrative fields and submits to finalize the review, and the submission is logged like every other report. A Superadmin can also generate one on demand to backfill or test. Reviews that have been generated but not submitted appear in your Workbench queue.

> **Retrieval practice:** Without looking back, name the five zones, say what OCN stands for, and explain which tab would show you whether a county's portals have been checked recently.

> **Takeaway:** Five Georgia zones decide what staff see and how work is routed, and a current County Directory and finished Territory Reviews are how a Zone Leader keeps the territory from going quiet.

> **When you're working in the panel:** Check the County Directory for Never checked and Open issue sources before the weekly review. Those are the entries most likely to be hiding a missed solicitation.

---

## A5.2 Assigning staff to zones

> **Objective:** Assign a Rep or Zone Leader to a zone and explain why the assignment changes what a person can open.

**How to assign.**

1. Choose the zone, the person and the role, which is Zone Leader or Rep.
2. Save. The assignment decides what that person can open, namely accounts whose county is in the zone, and zone data.
3. To move a Rep, add the new zone and remove the old one.

Only a Zone Leader or Superadmin can change assignments. Because an assignment changes who can open which customer accounts, treat it like changing access: make the change for a reason you could explain, and remember that opening a customer account is logged.

**Staff roles are separate.** An assignment places a person in a zone, but the person's staff role (Operator, Agent, Zone Leader or Superadmin) is set separately, and only a Superadmin can change a role or deactivate an account. The rule behind both is to grant what a person needs and nothing more.

**Common questions.** When a new Rep cannot open an account, their zone assignment does not include that county, so check the assignment first. If an Agent can open an account they did not expect to, remember that Agents can also open accounts they created themselves.

> **Retrieval practice:** A new Rep says they cannot find a customer in Cobb County. List the two things you check, in order.

> **Takeaway:** A zone assignment is an access decision as well as a work assignment, and only Zone Leaders and Superadmins can make it.

> **When you're working in the panel:** When you move a Rep between zones, add the new assignment before removing the old one. The person never has a gap in access, and the Action Feed shows the sequence if anyone asks later.

---

## A5.3 Agent submissions and the one-time fee

> **Objective:** Take a submission from Pending to Complete and apply the fee rule exactly.

When a customer presses Submit to Agent, their proposal lands in a queue on the Submissions tab, under Operations. A Procurely agent, who is a staff member, checks it, files it with the agency, records the confirmation, and later records the award result and the debrief. Zone Leaders and Superadmins see the Submissions tab, and an Agent or Operator can work a submission for an organization they work or one assigned to them. Only staff move a submission's status, and customers never do.

**The statuses.** Staff see five, and the customer sees a different label for each.

| Staff see | Customer sees |
|---|---|
| Pending | Submitted |
| Assigned | Agent Assigned |
| In Progress | In Review |
| Submitted | Filed |
| Complete | Complete |

You can filter the list by status, and unassigned items are flagged.

**The steps.**

1. **Assign** yourself or an agent, which records who and when, and set the status to Assigned.
2. **Read the proposal** in the staff view of the draft, which has ten sections: the nine written sections and the Attachments Checklist.
3. **Edit if needed.** An agent edit is saved as a version labeled "Edited by your agent," and the copy the customer sent is frozen first and never changes.
4. **Compliance soft-vet** the submission for insurance, bonding, business legitimacy and E-Verify, in the Workbench or on the page. Remember that this is a record that someone looked, not a verification the customer can quote.
5. **Message the client** from the page. The customer sees it on Messages, and replies from both sides stay on the thread.
6. **File** the proposal with the agency, enter the confirmation (the agency's receipt) and move the status to Submitted.
7. **Unlock** the draft if the customer needs to edit again, and lock it again afterward.
8. **Record the award decision** after the agency decides: Awarded, Not Awarded or Pending, with the decision date and notes. Setting it creates the Post-Award Debrief record to complete.
9. **Move to Complete** when the debrief is done.

Every status change is recorded with who and when, and attribution is always the signed-in staff member.

**The one-time fee.** Agent-assisted submission has a one-time fee, separate from the customer's subscription. The product does not charge it. The customer is emailed the fee details, the Business Owner (Joseph) handles the amount and payment, and no work begins until it is settled. The product enforces that last point. A box on the submission records three things.

| Field | What it holds |
|---|---|
| Fee status | Pending (the default for every new submission), Paid or Waived |
| Amount | The amount that was agreed |
| Fee note | How it was paid, who agreed, or why it was waived; staff only, never shown to the customer |

Until the status is Paid or Waived, a submission can be assigned but cannot move to In Progress, Submitted or Complete, and saving such a change shows a message that the fee has not been settled and must be recorded as Paid or waived by a Zone Leader before work starts. Any staff member who works the submission can mark it Paid once the Business Owner has confirmed that the fee was settled, but only a Zone Leader or Superadmin can mark it Waived, because waiving is a business decision, and the record keeps who changed it and when.

**The process for the assigned Agent.** Do not discuss the amount or payment with the customer; send those questions to the Business Owner (Joseph). When the Business Owner confirms the fee was settled, mark the status Paid, enter the amount and note who confirmed it. Only then move the submission to In Progress. If the Business Owner agrees to waive the fee, a Zone Leader sets Waived with the reason in the note.

**Rules.**
- A person reviews the proposal before it is filed, because the AI draft is not final.
- The customer's close date and the agency's rules come first. If you cannot file on time, tell the customer immediately in the thread.
- Do not change the customer's data except to resolve what they asked for.
- The customer's insurance and certifications are recorded at the moment of submission, so if they change afterward, check which version the agency needs.

**Common questions.** An unassigned submission means nobody has picked it up, so assign it. When a customer wants to edit, unlock the draft, tell them, and lock it again when they send it back. The agency receipt goes in the confirmation field, followed by the Submitted status.

> **Retrieval practice:** An Agent wants to start work on a new submission because the customer promised to pay on Friday. State what the product allows, what the Agent must do first, and who can waive the fee.

> **Takeaway:** A submission cannot start work until its fee is recorded as Paid or Waived, only a Zone Leader or Superadmin can waive it, and the customer's sent copy never changes when an agent edits.

> **When you're working in the panel:** Read the close date on every new submission before you do anything else. A fee that is still unsettled three days before a four-day deadline is a problem you can see on day one, so tell the Business Owner (Joseph) early.

---

## A5.4 The rest of the Zone Leader's duties

> **Objective:** Name the duties that sit with Zone Leaders across the staff panel, and know where each one is taught.

Several tasks across the earlier modules belong to Zone Leaders and Superadmins only, so a Zone Leader is the person other staff turn to for them.

| Duty | What it involves |
|---|---|
| Approve and publish intake | Move a record from Needs Review to Approved and press Publish, after reading the Opportunity Brief against the source |
| Reopen a submitted Intake Report | Only with a reason, and never to hide an error |
| Waive the agent fee | Only on the Business Owner's say-so, with the reason in the fee note |
| Change zone assignments | Add or remove Zone Leader or Rep assignments |
| Finish Territory Reviews | Fill the narrative fields and submit each week |
| Read the Team Calendar | See everyone's calls and bookings in one agenda |
| Open the Users tab | See the customer directory, check verification, and run the verification auto-check |
| Create Team accounts | Agents cannot create Team plan accounts, so these come to you |
| Answer "I cannot see that" questions | Check the person's role and zone assignment first |

You also carry the same account-access duties as everyone, with a stricter second step. Zone Leaders must sign in with an authenticator app, every account you open is logged, and anything a customer says about a breach goes to the Business Owner (Joseph).

**What stays with Superadmins.** Changing staff roles or deactivating staff accounts, rejecting intake records, marking brief sections Not applicable, publishing past an incomplete brief, and everything in the platform administration course belong to Superadmins and are not taught here.

> **Retrieval practice:** A colleague asks you to reopen a submitted Intake Report because the numbers were wrong. State what you ask for before you agree.

> **Takeaway:** A Zone Leader is the second pair of eyes for intake, the keeper of zone access, the only role besides a Superadmin who can waive a fee, and the person staff turn to when a role or zone rule blocks them.

> **When you're working in the panel:** When someone brings you a "missing account" or "missing menu" problem, ask for their role and their zone assignment before you look anywhere else. Those two answers resolve most of them.

---

## Glossary

| Term | Definition |
|---|---|
| Zone | A set of Georgia counties with staff assigned to it |
| OCN | Outside Current Network, a tag for leads outside every zone |
| Assignment | A person's placement in a zone as Zone Leader or Rep |
| Zone Health | Health indicators for each zone |
| Coverage | Counts of agencies and portal links in a zone |
| County Directory | The directory of procurement sources by county |
| Check cadence | How often a source should be checked, from 1 to 90 days |
| Stale source | A source whose check is overdue under its cadence |
| Territory Review | The weekly narrative review of a zone, finished by a person |
| Submission | A customer's proposal sent to a Procurely agent |
| Agent fee | The one-time fee for agent-assisted submission |
| Fee status | Pending, Paid or Waived |
| Waived | A fee status only a Zone Leader or Superadmin can set |
| Confirmation | The agency's receipt, recorded when a proposal is filed |
| Post-Award Debrief | The record created when an award decision is set |

---

## Mastery check

Eight questions; a suggested pass mark is 80 percent.

**1.** How many zones is Georgia divided into?
A. Three
B. Four
C. Five
D. Six

**2.** What does OCN mean?
A. Open Contracts Network
B. Outside Current Network
C. Operator Check Needed
D. Ongoing Customer Notice

**3.** Who can change zone assignments?
A. A Zone Leader or Superadmin
B. Any Agent
C. Any Operator
D. Only the Business Owner

**4.** What does a Stale source in the County Directory mean?
A. The agency has closed its portal
B. The source is a duplicate
C. The source is hidden from Agents
D. The source's check is overdue under its cadence

**5.** Who handles the one-time agent fee, and when can work begin?
A. The product charges it automatically at submission
B. The customer pays it to the agency
C. The Business Owner handles it, and work begins only after it is settled
D. Work begins at once and the fee is settled later

**6.** What happens to the customer's copy of a proposal when an agent edits it?
A. The copy the customer sent is frozen and the edit is saved as a new version
B. The customer's copy is overwritten
C. The edit is discarded
D. The customer is locked out of Messages

**7.** What must be true before a submission can move to In Progress?
A. The proposal has ten sections
B. An agent has messaged the customer
C. The customer has opened a support ticket
D. The fee status is Paid or Waived

**8.** When staff see the status Submitted, what does the customer see?
A. Agent Assigned
B. Filed
C. In Review
D. Complete

> **AUTHOR'S NOTE (remove before publishing):** Answer key: 1 C, 2 B, 3 A, 4 D, 5 C, 6 A, 7 D, 8 B. Positions are spread across A to D. The CLI sets the pass mark.

---

## Admin Course end review

Twelve questions covering Modules A1 to A5; a suggested pass mark is 80 percent.

**1.** Which staff roles must sign in to the staff panel with an authenticator app?
A. Zone Leaders and Superadmins
B. Operators only
C. Agents only
D. Every customer

**2.** What does a new visitor's booking create in Sales?
A. A customer account
B. A support ticket
C. A prospect with the source Inbound Booking
D. An Intake Report

**3.** What is the largest number of recipients a cohesive report can have?
A. 5
B. 10
C. 50
D. 20

**4.** What is required before an intake record can be published?
A. An Operator's approval alone
B. Approved status, a completeness score of at least 60, and an Opportunity Brief with all eight sections filled or marked Not applicable
C. A customer request
D. A support ticket

**5.** Who can approve and publish an intake record?
A. A Zone Leader or Superadmin
B. Any Operator
C. Any Agent
D. The customer

**6.** What happens when a staff-created trial ends?
A. The account is deleted
B. The account converts to Scout
C. The account moves to the Free plan and its data is kept
D. The account is locked

**7.** A prospect leaves a voicemail asking not to be called again. What do you do?
A. Wait to see if they call back
B. Enter it the same day and mark Do not contact
C. Ignore it, since it was not in the app
D. Delete the prospect

**8.** How long can a claimed lead sit in Identified with no activity before it returns to the pool?
A. 3 days
B. 30 days
C. 90 days
D. 7 days

**9.** Who can mark the one-time agent fee Waived?
A. A Zone Leader or Superadmin
B. Any Agent
C. The customer
D. Any Operator

**10.** Until the fee is Paid or Waived, which moves can a submission not make?
A. Assignment to an agent
B. In Progress, Submitted and Complete
C. Messaging the customer
D. Being viewed by a Zone Leader

**11.** What decides which customer accounts an Agent can open?
A. Their seniority
B. Their menu
C. Their zone assignment, plus accounts they created
D. Their plan

**12.** What creates the Post-Award Debrief record?
A. Moving a submission to Complete
B. The customer's request
C. The weekly Territory Review
D. Setting the award decision on a submission

> **AUTHOR'S NOTE (remove before publishing):** Course-end answer key: 1 A, 2 C, 3 D, 4 B, 5 A, 6 C, 7 B, 8 D, 9 A, 10 B, 11 C, 12 D. Three answers per letter.

---

## Sources

- Procurely Manual: staff/S06-zones-and-territory; staff/S08-agent-submissions; with Zone Leader duties drawn from staff/S02, S03, S07 and S09 as used in Modules A1 to A4 (written 2026-11-30 from the code; the manual's rule is that the code wins when they disagree).

---

> **AUTHOR'S NOTE (remove before publishing): items for the CLI pass and the Business Owner**
>
> 1. **[confirm in the app] items kept neutral:** which measures Zone Health shows; which measures Benchmark compares. The lesson tells staff to read the labels on screen.
> 2. **Content gate:** the Benchmark tab (zones compared against each other) is named but not taught, because it describes internal comparison between zones. Also left out: the manual's note that four older submissions were set to Waived when fee tracking began, the file names for the zone map, and the incident-plan references. Confirm whether Zone Leaders should see Zone Health and Benchmark detail in the course or only in the product.
> 3. **How the fee is collected is not in the manual.** It says only that a representative settles payment directly, outside the product. The lesson says "in the way the Business Owner (Joseph) has authorized." Decide the payment method and who may take payment, especially because Resona's people are independent contractors, and whether the fee amount should appear in the course.
> 4. **Stale source wording:** the manual lists Stale as a status and describes the check cadence separately. The lesson defines Stale as overdue under its cadence, which is a reasonable reading. Confirm in the app.
> 5. **Zone Leader path and S13:** the manual's course outline sends Zone Leaders through S13 (scheduled jobs and outside services). This course used only the intake-related jobs (Module A3) and left the rest to the platform administration course. Decide whether Zone Leaders should get a short "what runs overnight" lesson there.
> 6. **Practicals (from the manual, adapted):** the Zone Leader practical is to approve a published solicitation that an Operator took to Needs Review, assign a Rep, and test what the Rep can open; plus take a test proposal from Pending to Complete, set a not-awarded result and complete the debrief. The manual also asks for sign-off by a Zone Leader on practicals, so decide who signs off the Zone Leader practical itself (probably the Business Owner). These need labelled test accounts and a test zone assignment removed afterward; training-account setup is still open.
> 7. **Signed acknowledgment:** the manual's Part 3 asks every staff member to sign a rules acknowledgment. A draft is in the Module A1 author's notes. Whether it is signed at the end of A1 or at the end of the whole course, and who stores it, remains open.
> 8. **Stale-prone facts:** the five zone names and county lists (Z3 has 21 counties and Z4 has 57 in the manual); the check cadence range (1 to 90 days); the Monday generation of Territory Reviews; the status labels staff and customers see; the fee box fields. The zone county map is kept by hand in two places in the code, so changes to it need a manual refresh here.
> 9. **Wording changes from the manual:** "rep" shortened to Agent or Rep per Module A1; file paths, constants and component names removed.
> 10. **Follow-up for the user after this module:** the platform administration course (the old Module A6) needs its own outline, and the Resona Product Demo course is still held for your new demo method.
