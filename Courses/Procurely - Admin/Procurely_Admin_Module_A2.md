# Procurely Admin Course, Module A2: Shared Staff Tools

> **AUTHOR'S NOTE (remove before publishing):** Draft for the CLI cleaning pass. This module is taken by Operators, Agents and Zone Leaders alike. Sources: Procurely Manual staff/S09-calendar-and-booking and staff/S07-workbench-and-reports (written 2026-11-30 from the code). Content gate applied: security-configuration detail about the public booking form (which bot check is or is not switched on) is left to the platform administration course. Voice and wording follow Module A1.

**Module objective:** By the end of this module you will be able to publish a working booking page, book a call for someone, explain what the system creates automatically on a booking, clear your Workbench queue, file each kind of report, and send a cohesive report safely.

**Lessons**
- A2.1 Your availability and booking page
- A2.2 Booking calls and what happens next
- A2.3 The Workbench: logging your work
- A2.4 Cohesive reports

---

## A2.1 Your availability and booking page

> **Objective:** Set up your availability once, publish a booking page, and know who can host which call type.

Staff publish a personal booking page where prospects and customers pick a time. Procurely checks availability, creates a Zoom meeting, emails both sides and, for a new visitor, creates a sales prospect. The Calendar item in the staff menu has two tabs, Calendar and Availability, and all four staff roles can host and book.

**Call types.** A call type sets the length, the buffer after the call and who may host it.

| Call type | Length | Buffer after | Who can host |
|---|---|---|---|
| Discovery Call | 30 minutes | 10 minutes | Agent, Zone Leader, Superadmin |
| Implementation Call | 45 minutes | 15 minutes | Operator, Zone Leader, Superadmin |
| Support Call | 30 minutes | 10 minutes | Operator, Zone Leader, Superadmin |

**Setting up availability.** You do this once, on the Availability tab, and then adjust it as your schedule changes.

1. **Call types you take.** Tick the ones you host, which the table above limits by role.
2. **Weekly hours.** Add one or more windows per day, and note that a day with none shows as Unavailable.
3. **Timezone.** The default is Eastern.
4. **Booking rules.** Minimum notice runs from 0 to 336 hours (the default is 4), and Bookable up to sets how many days ahead people can book, from 1 to 180.
5. **Booking link.** This is a short name of 3 to 40 characters using lowercase letters, numbers and dashes, created automatically the first time you save, and your page lives at /book/ followed by that name.
6. **Accepting bookings.** Switch it off to stop new bookings without deleting anything.
7. **Team booking links.** Opt in if you want to be included in round-robin links that share bookings across a team for a call type.
8. **Meeting link.** This is a fallback used only if Zoom cannot create a meeting, and a Zoom account email is needed only when it differs from your Procurely login.

A host is bookable only while their profile is active and their login is not deactivated, so deactivating someone takes their page offline within about a minute.

**Time off.** Add time blocks for personal time or vacation. They count as busy exactly as entered, with no buffer added.

**Honest availability.** Keep your hours accurate, because a double-booked host damages a prospect's trust more than a closed page does.

**Troubleshooting.** Three symptoms cover most reports. A page that says "not found" usually means the profile is inactive, the link was changed or the login is deactivated. A page with no slots usually means the weekly hours are empty, the call type is not ticked, or the minimum notice is longer than the booking window. A booking with no Zoom link usually means Zoom failed and either the fallback link was used or none was set, so add a fallback link.

> **Retrieval practice:** Without looking back, say which call types your role can host, and list two reasons a booking page might show no times.

> **Takeaway:** You set your hours, rules and link once on the Availability tab, your role decides which call types you can host, and the page stays bookable only while your profile and login are active.

> **When you're working in the panel:** After saving your availability, open your page in a private window and look at it as a visitor would. A thirty-second check catches empty hours and an unticked call type before a prospect does.

---

## A2.2 Booking calls and what happens next

> **Objective:** Book a call for someone, change or cancel it, and explain what the system creates automatically.

**Booking a call for someone.** On the Calendar tab, choose the host, the call type and a slot, then enter the invitee's details. Staff may book inside a host's notice window, for example a call later today, but never outside the host's real availability. A booking can be linked to a prospect, to a customer organization or to a support ticket, which keeps the history together.

**Changing and cancelling.** Reschedule moves the same booking to a new slot, keeping the same record and manage link while Zoom is updated or replaced. Cancel frees the slot and notifies the invitee. The invitee can do both from the manage link in their confirmation email.

**What the visitor sees.** A visitor chooses a call type, then a date and time shown in their own timezone, and enters a name, email, phone number and notes. They receive a confirmation email with the meeting link and a manage link. A booking page shows only the host's display name and never an email address.

**What the system does on a booking.** Several things happen in order.

1. The slot is re-checked, and only a time that is really free is accepted. Two people cannot take the same slot, and the second sees that someone else took it.
2. A Zoom meeting is created. If Zoom fails, your fallback link is used and the booking still stands.
3. Confirmation emails go out to both sides, and again when a booking is rescheduled.
4. A new visitor becomes a prospect. If no existing contact has that email, a prospect is created in Sales with the source Inbound Booking and the stage Identified, assigned to the host. If the email matches an existing customer user, the booking is linked to that customer's organization instead.
5. The visitor's notes stay in Procurely, visible to the host and in the confirmation email, while Zoom receives only who and when.

**Limits on public bookings.** The public form has protections against abuse, including a rate limit and caps per email address (at most 3 upcoming bookings and 5 a day) and per host (30 public bookings a day). A host who reaches the cap sees online booking described as temporarily unavailable for that person, and staff bookings are exempt. Slots are worked out on the server, so a browser cannot book a time the server did not offer.

**The team calendar.** Zone Leaders and Superadmins can open Team Calendar in the Command Center to see everyone's calls and bookings in one agenda.

**Calls are not recorded.** Recording is planned but not in use. Do not record any call until the Business Owner (Joseph) confirms the tool and the consent steps. When recording begins, consent comes from everyone on the call, so you would say "This call is recorded so we can take accurate notes. Is that okay?" and stop recording if the answer is no.

> **Retrieval practice:** A stranger books a Discovery Call through your page. List what appears in Sales afterward, and name the source and stage.

> **Takeaway:** A booking is a checked slot, a Zoom meeting, two confirmation emails and, for a new visitor, a prospect in Sales with the source Inbound Booking.

> **When you're working in the panel:** After a booking comes in, open the new prospect before the call and read the visitor's notes. Arriving knowing why they booked is the quickest way to make the call useful.

---

## A2.3 The Workbench: logging your work

> **Objective:** Clear your Needs Attention queue and file each kind of record accurately.

The Workbench is where staff record the work they did and see what still needs doing. Every record becomes part of the audit trail, and reports are built from them. It has two modes, Log an Action and Cohesive Reports, and all four roles can use it, with what you see limited to your zones. Zone Leaders and Superadmins see everything.

**Needs Your Attention.** The system builds a to-do list for you.

- **Pre-bid meetings** that you have not filed a report on. A meeting can be dismissed for everyone as too stale to chase, and Archive stale clears every meeting whose date has passed. A daily job also clears them after a 14-day grace window.
- **Submissions with an award decision but no completed debrief.**
- **Zone Territory Reviews** that have been generated but not submitted.

Discovery calls never appear here, because a call does not exist in the system until an Agent logs it. A sidebar called Your Activity This Week counts what you logged since Monday, grouped by action type.

**The six actions.**

| Action | Use it to | Who |
|---|---|---|
| Intake Report | Work through one zone's directory sources and record what you found, source by source | Operators file their own, Zone Leaders see all, Agents neither file nor see them |
| Pre-Bid Meeting Report | Report on a meeting you attended or are about to attend | Staff |
| Discovery Call | Log a sales call against a prospect | Not Operators |
| Post-Award Debrief | Capture why a submission went the way it did | Staff |
| Zone Territory Review | Add the narrative fields to a generated weekly review | Zone staff |
| Compliance Soft-Vet | Work through the four checks on a submission | Staff |

**The Intake Report in detail.** One report is one person's sitting in one zone, and starting it creates a row for every directory source in that zone. For each source you record an outcome, a count, flags and notes. The outcomes are New found, Nothing new, Portal issue, Access blocked, Discrepancy and Covered by scan, which means a scan already covered that source. Nothing new and Covered by scan can be applied in bulk. To submit, check at least one source, and handle every source that has a problem outcome (Portal issue, Access blocked or Discrepancy) first. That explains the most common report that a report will not submit. A submitted report is locked, and a Zone Leader can reopen it with a reason. Submitted reports are the accountability record and the source of each source's "last checked" history, which the County Directory shows. Records captured with the browser extension can be stamped with the report so they stay linked.

**The Pre-Bid Meeting Report** records what happened at a meeting and takes attachments, and it can pull in the agency's contacts. The exact fields have not been confirmed, so follow the form on screen.

**The Post-Award Debrief** is created automatically when an award decision is set on a submission. Its fields are the primary reason, competitor, agency debrief notes, what worked, what to improve, and notes, and submitting locks the first submission and logs it.

**The Compliance Soft-Vet** has four checks for each submission: insurance, bonding, business legitimacy and E-Verify. Insurance and bonding also record a method. Insurance is recorded from the customer's profile at the moment of submission, and the others start as "manual lookup required." This is a soft vet, which means a record that someone looked and not a guarantee, so never describe it to a customer as Procurely verifying their licenses or insurance.

**Habits that keep the record sound.** Log each item the same day, because the audit trail and the scorecard depend on it. A submitted report is locked, so never ask for one to be reopened to hide an error, since a reopening needs a reason and is itself recorded. Never put customer documents or personal data into outside AI tools while writing a report.

> **Retrieval practice:** An Intake Report will not submit. List the two possible causes and the fix for each.

> **Takeaway:** The Workbench turns your daily work into the audit trail, a report cannot be submitted until every problem source is handled, and the soft vet records that someone checked without verifying anything for the customer.

> **When you're working in the panel:** Clear Needs Your Attention at the start of the week, and archive anything too stale to chase. A short queue is easier to trust than a long one.

---

## A2.4 Cohesive reports

> **Objective:** Build a report template, run it for a period, and send it to the right people.

Cohesive Reports lets you build a template and run it for a period.

1. **Pick the blocks.** Choose the blocks to include (the system supplies the available blocks), reorder them by dragging, and use the preview to check the structure.
2. **Set recipients and a name,** then save the template. Templates belong to a zone, or to all zones for staff who work across them.
3. **Generate.** Choose a period start and end and press Generate. The run appears in a list and you can click it to preview.
4. **Send.** The run goes to the recipients on the template or to addresses you type.

**Recipients.** Only valid email addresses are accepted, and a report can have at most 20. The system does not limit recipients to Resona's own domain, so the discipline is yours: check the list before every send, and never add an outside address without the Business Owner's say-so.

A report can also be generated for a single customer from their account and exported, which a later module covers.

**The same habits apply.** Never paste customer documents or personal data into outside AI tools while writing a report, and have a person read anything the AI drafted before it goes out.

> **Retrieval practice:** Describe the four steps from template to send, and name the one check you make immediately before sending.

> **Takeaway:** A cohesive report is built from blocks, run for a period and sent to at most 20 valid addresses, and the sender is responsible for checking that list each time.

> **When you're working in the panel:** The first time you use a new template, send it to yourself only. Seeing the finished report as a recipient sees it catches layout problems before anyone else does.

---

## Glossary

| Term | Definition |
|---|---|
| Booking page | A staff member's public page where visitors pick a time |
| Call type | Discovery, Implementation or Support, each with its own length and host roles |
| Buffer | Time held free after a call |
| Minimum notice | The shortest lead time a visitor must give |
| Manage link | A link in the confirmation email to cancel or reschedule |
| Round-robin link | A team link that shares bookings across opted-in hosts |
| Inbound Booking | The source given to a prospect created by a booking |
| Workbench | Where staff log work and see what still needs doing |
| Needs Your Attention | The Workbench queue of unfiled items |
| Intake Report | One person's record of one zone's directory sources |
| Covered by scan | An Intake Report outcome meaning a scan already covered the source |
| Post-Award Debrief | The record of why a submission went the way it did |
| Compliance Soft-Vet | Four checks recorded on a submission, not a guarantee |
| Cohesive Report | A template-built report run for a period and sent to recipients |

---

## Mastery check

Eight questions; a suggested pass mark is 80 percent.

**1.** Who can host an Implementation Call?
A. Agent only
B. Operator, Zone Leader and Superadmin
C. Agent and Operator only
D. Any staff role

**2.** A new visitor books a call and no contact has their email. What does the system create?
A. A customer account
B. A support ticket
C. An Intake Report
D. A prospect in Sales with the source Inbound Booking and the stage Identified

**3.** Which statement about staff booking a call for someone is correct?
A. Staff may book inside the notice window but never outside the host's real availability
B. Staff may book any time the invitee prefers
C. Staff must always respect the minimum notice
D. Staff cannot book for a host other than themselves

**4.** What is the rule about recording calls?
A. Record all calls and tell people afterward
B. Record only discovery calls
C. Calls are not recorded until the Business Owner (Joseph) confirms the tool and the consent steps
D. Record when the invitee asks by email

**5.** Which of these stops an Intake Report from submitting?
A. A source marked Nothing new
B. A source marked Covered by scan
C. A report with more than ten sources
D. A source with a problem outcome that has not been handled, or no source checked

**6.** Who can reopen a submitted Intake Report?
A. Any Operator
B. A Zone Leader, with a reason
C. The staff member who filed it
D. Nobody; submitted reports are final

**7.** What is the largest number of recipients a cohesive report can have?
A. 5
B. 10
C. 20
D. 50

**8.** How should you describe the Compliance Soft-Vet to a customer?
A. As a record that someone looked, never as Procurely verifying their licenses or insurance
B. As Procurely's verification of their licenses
C. As a guarantee of their insurance
D. As an audit of their company

> **AUTHOR'S NOTE (remove before publishing):** Answer key: 1 B, 2 D, 3 A, 4 C, 5 D, 6 B, 7 C, 8 A. Positions are spread across A to D. The CLI sets the pass mark.

---

## Sources

- Procurely Manual: staff/S09-calendar-and-booking; staff/S07-workbench-and-reports (written 2026-11-30 from the code; the manual's rule is that the code wins when they disagree).

---

> **AUTHOR'S NOTE (remove before publishing): items for the CLI pass and the Business Owner**
>
> 1. **[confirm in the app] items kept neutral:** the exact fields of the Pre-Bid Meeting Report (lesson says to follow the form on screen).
> 2. **Ambiguous manual wording:** the manual says a meeting can be dismissed for everyone ("too stale to chase", staff only). The lesson does not say which roles can do it. Confirm in the app and add the role if it is limited.
> 3. **Content gate:** the manual's statement about which bot check protects the public booking form, and that it is not switched on, is a security-configuration detail left to the platform administration course. The lesson mentions only the visible limits (the per-email and per-host caps). Also left out: file names, the migration reference, and the Zoom account setup beyond the fallback link.
> 4. **Recording rule:** the lesson repeats the manual's consent script and the rule that calls are not recorded until the Business Owner confirms the tool and consent steps. Counsel review of recording-consent wording is an open owner decision, and Georgia's audio and video recording rules differ, as the Relationship Building course noted.
> 5. **Report recipients:** the manual says the system does not limit recipients to the company domain and lists "whether report recipients are limited to the company domain" as an owner decision. The lesson teaches the manual discipline (check the list, no outside address without the owner's say-so). If you decide to restrict recipients in the product, update A2.4.
> 6. **Stale-prone facts:** call lengths and buffers; the minimum notice range (0 to 336 hours) and booking window (1 to 180 days); the per-email caps (3 upcoming, 5 per day) and the per-host cap (30 a day); the 14-day grace window for pre-bid meetings; the 20-recipient limit.
> 7. **Customer-report reference:** A2.4 mentions customer reports generated from an account only in passing, because they belong with the customer accounts module (A4).
> 8. **Practice tasks assume labelled test accounts with cleanup:** set availability for a test host, book yourself from the public page in a private window, reschedule from the manage link, then check the prospect in Sales (which creates a test prospect that must be removed afterward); file an Intake Report for a test zone with one problem source, resolve it and submit, and build and preview a template and send it to yourself only. Test hosts, a test zone and cleanup of the test prospect are part of the open training-account setup.
> 9. **Wording:** "staff member" used throughout. Agent on screen equals Rep in Resona's other courses, as A1 explains.
