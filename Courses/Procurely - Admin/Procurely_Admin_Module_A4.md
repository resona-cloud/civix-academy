# Procurely Admin Course, Module A4: Accounts and Sales

> **AUTHOR'S NOTE (remove before publishing):** Draft for the CLI cleaning pass. This module is for the Agent path and the Zone Leader path (Operators cannot see Sales, the Lead Pool or the Field app, so they skip it). Sources: Procurely Manual staff/S03-customer-accounts, S04-sales, S05-lead-pool-and-field-scans and S11-field-app (written 2026-11-30 from the code). Content gate applied: no rankings between people, no revenue figures beyond published plan prices, and no platform-administration detail. See the closing notes for two judgment calls (the promo-code table and the weekly scorecard targets) that you should confirm.

**Module objective:** By the end of this module you will be able to read a customer account's health, sign up a customer and explain what happens when a trial ends, follow the impersonation and portal-link rules, move a prospect through every sales gate, handle an opt-out correctly, claim and work a lead, and use the Field app at an event.

**Lessons**
- A4.1 Customer accounts: Resources, Mirror and health
- A4.2 Signing up a customer, trials, impersonation and portal links
- A4.3 Sales: prospects, gates, calls and outreach rules
- A4.4 The Lead Pool, lead scans and the Field app

---

## A4.1 Customer accounts: Resources, Mirror and health

> **Objective:** Find a customer account, read its health, and keep notes the right way.

Everything staff do to look after a customer account starts with finding it and seeing how healthy it is. Three tools cover that.

| Tool | Where | Who |
|---|---|---|
| Resources | Menu item Resources | Users tab for Zone Leaders and Superadmins; Organizations and Agencies tabs for all staff |
| Mirror (titled Rep Workspace) | Operations, then the Mirror tab | Superadmin, Zone Leader, Agent (own accounts); not Operators |
| Client reports | From the account screens | Staff who work the account |

**Which accounts you can open.** An Agent works accounts they created (signed up) and accounts whose county is in their zone, and impersonation follows the same limit. Zone Leaders and Superadmins can open any account. If you cannot open one, it is outside your zone and you did not create it, so ask a Zone Leader.

**Resources.**
- **Users tab (Zone Leaders and Superadmins).** This is the whole customer directory, searchable by name or email and filterable by role. A Superadmin alone can change a staff member's role or deactivate a staff account, and the last Superadmin can never be demoted or deactivated. The rule behind it is to grant the role a person needs, never the highest one.
- **Organizations tab.** One row per customer company showing the plan badge, last login, pipeline entries, team members and NAICS codes. Check verification shows whether the company meets the Profile complete badge rules and which rule it fails, and Auto-check verification re-evaluates every company and reports how many were granted, revoked and checked.
- **Agencies tab.** The agency directory that staff maintain.

**Mirror.** The Rep Workspace shows "N clients in your portfolio," with a search box and a plan filter on the left and the selected client's detail on the right.

| Part | What it shows |
|---|---|
| Pipeline | What the client is tracking |
| Client Health | Last Login, Days Since Activity, Onboarding status, Member Since and Tier |
| Activity | Three tabs: Assessments (Bid Decision results), Pursuit Scans (Alliance scans) and Proposals (Submitted or Finalized) |
| Client Notes | Private staff notes, which you can add, edit and delete |

A color shows how recently the client was active: green within 7 days, amber within 30 days, and red beyond that or never. Pending Activation appears when an invite has not been accepted, with a Resend invite button. Client Notes are visible to staff only, and their text is never shown to the customer, because the portal shows only the kind of work done. Write them accordingly: factual, useful to a colleague, and never anything you would not want read aloud. Opening an account in Mirror is logged with who, which account and when.

**Rules that go with every account.**
- Staff never see customers' passwords. To reset a customer's access, send a reset email, and never ask for the password.
- Staff cannot change a customer's live subscription. Route any request about plan changes, refunds or goodwill to the Business Owner (Joseph).
- Account takeovers and a leaving staff member's access are handled by the Business Owner (Joseph); report them straight away.

> **Retrieval practice:** A customer has not logged in for five weeks. State the Client Health color, say where you would look to see what they last did, and name the tool that logs your viewing.

> **Takeaway:** Mirror shows a client's pipeline, health and activity, the health color flags who has gone quiet, and every account you open is logged.

> **When you're working in the panel:** Read Client Health at the start of the week and write one factual note for each account you follow up. Notes that explain why you reached out save colleagues from repeating the call.

---

## A4.2 Signing up a customer, trials, impersonation and portal links

> **Objective:** Sign up a customer on a call, explain what happens when a trial ends, and follow the rules for impersonation and portal links.

**Agent Signup.** Use it when you sign a customer up on a call.

1. Enter the company name, contact name and email, which are required. Optional fields are the primary index code and type (NAICS by default), primary service keyword, county, state, set-aside status, years in business and a promo code.
2. The account is created on the plan you choose, and Agents can choose Free, Scout or Agent. A Team account needs a Zone Leader or Superadmin, and the panel defaults to Agent.
3. The new company is marked pending activation and trialing, with a trial end date 30 days out, or the promo code's trial length if you entered a valid, unexpired code that still has uses left.
4. An invite email goes to the contact, who sets a password and accepts the Terms. The account is credited to you, which gives you access.
5. The index code and service keyword are saved to the company profile.
6. Resend invite is on the Mirror. Confirm that it actually sends by asking the customer to check, because an older note says a resend may create a link without emailing it. If the customer never receives it, tell a Zone Leader.

**What happens when a trial ends.** A staff-created account has no payment subscription, so a daily job at 6:30 a.m. Eastern ends it. When the trial end date passes, the account moves to the Free plan with one seat and no viewers, and its status becomes trial expired. Three days before, staff are notified that the trial ends in a number of days, so the Agent can help the customer start a paid subscription first. An expired trial's data is kept and the customer simply sits on Free, with 3 active pipeline entries and the first four stages only. If the customer subscribes through checkout, the subscription takes over and the job leaves the account alone. Tell customers this plainly before they accept a trial. There is no extend button, so any request to extend a trial goes to the Business Owner (Joseph) before the date passes.

**Impersonation.** Impersonation means acting inside the customer's account, and you use it only to support the customer, fix a reported problem or run a service they asked for, as the Terms provide. It is not a way to browse.

- Start it from the Mirror with Impersonate, and a banner shows who you are acting as.
- Every session is recorded with the staff member, account, start and end.
- A session counts for at most 8 hours, and closing the tab without ending it does not leave it open forever.
- Messages you send as the customer are logged one by one.
- The customer's getting-started checklist is hidden while you act, so you cannot dismiss it for them.
- Change data only to resolve what the customer asked for.

**Portal links.** Generate portal link makes a token link, valid for 30 days, that opens a public page titled BD Activity Portal. It shows Active Pursuits, Total Pipeline Value, Assessments Run, a Pipeline Status table (opportunity, stage, close date, updated), Upcoming Actions and Recent Activity, and it never shows note text. Anyone with the link can read it until it expires or is revoked, and tokens and access counts are listed for each organization. An expired link tells the visitor to contact their representative for a new one. Send a portal link only to the customer's own contact.

**Client reports.** Client reports use recent activity to produce a report for a customer, and they follow the same recipient rule as any report: at most 20 valid addresses, no domain limit, a list check before every send, and no outside address without the Business Owner's say-so.

> **Retrieval practice:** A prospect asks, "What happens after my 30-day trial?" Write the three-sentence answer, including the data and the plan limits.

> **Takeaway:** A staff-created trial lasts 30 days and then drops to Free with data kept, impersonation is for helping a customer and is logged and limited to 8 hours, and a portal link lasts 30 days and shows no note text.

> **When you're working in the panel:** Before an Agent Signup call ends, say the trial rule out loud and confirm the customer heard it. A customer who knows the date does not feel surprised when the account drops to Free.

---

## A4.3 Sales: prospects, gates, calls and outreach rules

> **Objective:** Move a prospect through every sales gate, log a discovery call, handle an opt-out correctly, and follow the outreach rules.

The sales side is how Procurely signs up new contractors. A prospect is a contractor company the team is working, and prospects move across a board from first contact to a closed deal. The Sales menu has three tabs, Prospects (the board), Scorecard (the Weekly Scorecard) and Resources (Sales Resources). Operators cannot see Sales. An Agent sees their own prospects plus unclaimed ones so that new leads can be picked up, while Zone Leaders and Superadmins see all.

**The six stages and their gates.**

| Stage | Meaning | To move into it you must |
|---|---|---|
| Identified | A name on the list | Nothing |
| Contacted | Outreach has begun | Reveal the contact details, which also moves an Identified prospect to Contacted |
| Qualified | You spoke with them and they fit | Log a Discovery Call Review marked attended |
| Proposal Sent | A proposal or offer went out | Set an estimated value above zero |
| Won | They bought | Set an estimated value above zero; you may go straight to Won from Contacted or Qualified |
| Lost | Not happening | Choose a loss reason: Price, Timing, Went with someone else, No response or Other |

Forward moves go one stage at a time, and the message reads "Move through each stage in order, no skipping ahead." Moving backward or sideways is always allowed. The gates exist because the board feeds the scorecard, so each stage has to mean something, which is why you must never invent a call review to get past one.

**Adding a prospect.** Use New prospect on the board, claim a lead from the Lead Pool, or capture one in the field. Fields include company, contact, email, phone, county, estimated value, plan, source and temperature (Cold, Warm or Active). Sources include Manual, GPR Registry, Event Badge Scan, Referral, Pre-Bid Meeting Contact, Vendor Platform, GovCon Contact List, Inbound Booking and Other. If the company name matches an existing prospect, the system flags a likely duplicate without blocking you, so check before you work it. A prospect with a county but no owner is routed automatically to the least-loaded Agent in that zone, and an Agent who adds their own prospect owns it.

**Reveal.** Email and phone stay masked until you press Reveal. Revealing an unclaimed prospect claims it for you, though Zone Leaders can look without taking it. If two Agents click at once, one wins and the other sees that another Agent just claimed the prospect.

**Discovery Call Review.** Log one for every discovery call with Call Focus, Scheduled, Attended, Outcome (Qualified, Won, Lost or Needs Follow-Up), Loss Reason if lost, Needs Identified, Objections Raised, Pricing Discussed, Next Steps and Notes. The outcome moves the prospect's stage for you, and reviews are kept with the prospect and deleted with it.

**Plan value and promo codes.** The board shows a Plan Value from the plan, seats and any promo code, using the published monthly prices of Scout $29, Agent $149 and Team $199 plus $99 per seat over two. Promo codes apply to Agent and Team only.

| Code | Discount |
|---|---|
| FOUNDING | 50 percent off for 12 months |
| SPRING and FALL | 20 percent off for 3 months |
| BFCM and NEWYEAR | 15 percent off for 1 month |

Seasonal codes switch on and off by date automatically, so check that a code is live before you mention it, and do not offer any discount other than the listed codes without the Business Owner (Joseph).

**Follow-up.** Each prospect has next actions with due dates, and the Priority and Due views surface who to work first. A demand-fit score, computed by a scoring job rather than set by hand, helps rank prospects. A tracked link attached to a prospect logs when the prospect opens it.

**Do not contact, archive and return to pool.** Use Do not contact whenever someone asks to stop. The prospect can no longer be revealed or re-added, and a hashed suppression is kept so that a later import does not bring them back, and you may also erase their details on request. Archive retires a prospect from the board and Unarchive restores it, and Return to Lead Pool gives an unworked prospect back.

**The Weekly Scorecard.** Weeks run Monday to Sunday in Eastern time. For each person it counts prospects worked (contacts revealed), conversations, demos (discovery calls attended) and closes with the value won. The weekly targets are 15 contacts and 2 conversations, and a number turns green once the target is met and amber past halfway. The scorecard shows your own work, so it is a mirror for you rather than a league table.

**Sales Resources.** Message templates are numbered touches with a body and merge fields such as the contact's name. A template made by a Zone Leader or Superadmin is shared with the team, while one made by an Agent is personal. Assets are uploaded PDF, Word, PowerPoint or image files with a title and a note on when to use them. A sales asset may never claim a certification, audit or penetration test that Procurely does not have, because Procurely has no SOC 2 report and no outside penetration test.

**Outreach rules in plain terms.** This is not legal advice.
- **Email.** Every commercial email needs a real sender, the company's postal address and a working opt-out line. Your own email tools supply these, since the product does not.
- **Phone and text.** Call and email only, with no texting and no autodialer to prospects, until counsel says otherwise.
- **Opt-outs outside the app,** such as a reply or a voicemail, are entered the same day with Do not contact.
- **Sources.** Keep a note of where each list came from and the import date, because the Privacy Policy promises that people can ask.
- **Recording** is not switched on, and you must not record a call until the Business Owner (Joseph) confirms the tool and the consent steps.

**What not to say.** Never describe the Profile complete badge as Procurely checking licenses or insurance. Do not promise features the product cannot sell, such as extra viewers on Team. Say plainly that a trial ends on its date and the account drops to Free.

> **Retrieval practice:** Try to explain, with no notes, why you cannot mark a prospect Qualified without a call review, and what you do when a prospect leaves a voicemail asking not to be called again.

> **Takeaway:** Each stage on the board has a gate that keeps the scorecard honest, an opt-out is entered the same day, and prospects are contacted by call and email only.

> **When you're working in the panel:** When two prospects look like the same company, check for the duplicate flag before you reveal anyone. A duplicate worked twice is a faster way to annoy a contractor than any script.

---

## A4.4 The Lead Pool, lead scans and the Field app

> **Objective:** Claim, work and release a lead, turn a card photo into a prospect, and use the Field app at an event.

**The Lead Pool.** The pool is a shared list of contractor companies imported from public sources such as GDOT's list. An Agent claims a lead, which copies it into their Sales prospects. The Lead Pool menu is open to Superadmins, Zone Leaders and Agents, and Operators cannot see it. The pool lists unclaimed leads that are not marked do-not-contact, alphabetically by company, 50 to a page. Columns are Company, Contact, Trade(s), City/State, Zone and Status, with filters for zone, state, trade and a search over company and contact name. Zones are Z1 to Z5 plus OCN, Outside Current Network, a sorting tag for leads that do not fall in a Procurely zone, which are kept rather than dropped. Every Agent sees the same unclaimed pool.

**Claiming and releasing.** Claim copies the lead into a new prospect assigned to you, and if its county maps to a zone it follows the normal routing rules. A claimed lead still in Identified with no activity for 7 days returns to the pool automatically, in a daily job at 5 a.m. Eastern. Activity means claiming it, revealing the contact, a note or stage change, or a last-touchpoint date. You can also use Return to Lead Pool on the prospect yourself. The rule of thumb is to work a lead within a week or release it. Do not contact works on a lead the same way as on a prospect: it flags the lead and any prospect made from it, keeps a hashed suppression, and with erase blanks the personal details held.

**Lead scans.** A lead scan turns a photo of a business card, badge or flyer into a prospect.

1. Take or upload a photo, choosing business card, badge, flyer or other. Only allowed image types are accepted and very large images are refused.
2. The image is stored and the AI reads it, and the scan shows pending and then its result.
3. Correct any field the AI got wrong, then link or create the prospect from it.
4. Discard a scan to delete it and its image.

A scan belongs to the person who took it until it becomes a prospect, Agents see their own scans, and staff roles above see all. Scan photos are kept for 90 days and then deleted. Because the AI is reading a photo of a real person's card, check the details before saving and do not keep scans of people who ask you not to. The same contact rule applies: no texting or autodialing anyone you find this way.

**The Field app.** The Field app is a phone-sized version of the staff tools for events, pre-bid meetings and customer visits, installable to the home screen from /field. Superadmins, Zone Leaders and Agents can use it, and Operators cannot. On a phone, signing in sends staff there automatically, and a signed-in field session has the same role limits as the desktop panel.

| Item | What it does |
|---|---|
| My Badge | A digital ID with your photo, name and role, and a QR code a prospect can scan to reach you |
| Capture Lead | A quick form with Business Name and Contact Name required, plus trade and index code from lists; a QR scan can pre-fill it |
| Create Account | Full sign-up that starts a real trial and needs a connection, the same as Agent Signup |
| Solicitations | Browse live opportunities and open a brief to talk through with a prospect |
| My Pipeline | See and work your active prospects |
| Resources | Capability statements, sell sheets and case studies |
| Field Pitch Script | The five-move live walkthrough, in order |
| Inside Procurely | A scrollable look at the product |

To capture a lead at an event, open Capture Lead, enter the business and contact, choose the trade and save, and it becomes a prospect assigned to you. If saving fails, press Retry. To sign a customer up on the spot, use Create Account, which creates a real trial and sends the invite, so use it only with a customer who agreed. If it fails for lack of signal, retry later and do not create the same account twice.

**Device rules.** Never leave a phone that holds customer data unlocked, because screen lock and device encryption are required for such devices. Photos of cards and badges are scans and are kept for 90 days.

> **Retrieval practice:** An Agent claimed a lead nine days ago and has not touched it. Say where the lead probably is now, and what would have kept it with the Agent.

> **Takeaway:** A claimed lead returns to the pool after 7 idle days in Identified, a card photo becomes a prospect once you correct the AI's reading, and the Field app's Create Account starts a real trial and so needs a customer who agreed.

> **When you're working in the panel:** At an event, capture the lead before you start the conversation, not after. A moment with the badge and the QR code makes sure the prospect's details are in the system with their consent.

---

## Glossary

| Term | Definition |
|---|---|
| Resources | The staff menu item for users, organizations and agencies |
| Mirror (Rep Workspace) | The client portfolio with pipeline, health, activity and notes |
| Client Health | Last Login, Days Since Activity, Onboarding, Member Since and Tier, with a color |
| Pending Activation | An invite that the contact has not yet accepted |
| Agent Signup | The panel for creating a customer account on a call |
| Trial | A staff-created 30-day account without a payment subscription |
| Impersonation | Acting inside a customer's account to help; logged and limited to 8 hours |
| Portal link | A 30-day public read-only page for a customer, showing no note text |
| Prospect | A contractor company the sales team is working |
| Gate | A requirement for moving a prospect into a stage |
| Reveal | The click that unmasks contact details and claims an unclaimed prospect |
| Discovery Call Review | The record of a discovery call that moves the prospect's stage |
| Do not contact | A flag that stops outreach and keeps a hashed suppression |
| Lead Pool | The shared list of unclaimed imported leads |
| OCN | Outside Current Network, a tag for leads outside Procurely's zones |
| Lead scan | A photo of a card, badge or flyer read into a prospect |
| Field app | The phone version of staff tools at /field |

---

## Mastery check

Eight questions; a suggested pass mark is 80 percent.

**1.** What must you do to move a prospect into Qualified?
A. Reveal the contact details
B. Log a Discovery Call Review marked attended
C. Set an estimated value above zero
D. Choose a loss reason

**2.** What happens when a staff-created trial ends?
A. The account is deleted
B. The account converts to Scout
C. The account moves to the Free plan and its data is kept
D. The account is locked until the customer pays

**3.** Which statement about impersonation is correct?
A. It may be used to browse a customer's data
B. It is logged only when it ends
C. It can stay open indefinitely
D. It is for supporting the customer, it is limited to 8 hours, and sessions and messages are logged

**4.** How long is a portal link valid, and what does it never show?
A. 30 days; note text
B. 7 days; the pipeline table
C. 90 days; active pursuits
D. Until revoked; recent activity

**5.** A prospect leaves a voicemail asking not to be called again. What do you do?
A. Wait to see if they call back
B. Enter it the same day and mark Do not contact
C. Ignore it, since it was not in the app
D. Delete the prospect

**6.** From which stages can a prospect go straight to Won?
A. Qualified only
B. Identified
C. Proposal Sent only
D. Contacted or Qualified

**7.** How long can a claimed lead sit in Identified with no activity before it returns to the pool?
A. 7 days
B. 3 days
C. 30 days
D. 90 days

**8.** What does Create Account in the Field app do?
A. It saves a lead without sending anything
B. It works offline and syncs later
C. It starts a real trial and sends the invite, and it needs a connection
D. It creates a prospect only

> **AUTHOR'S NOTE (remove before publishing):** Answer key: 1 B, 2 C, 3 D, 4 A, 5 B, 6 D, 7 A, 8 C. Positions are spread across A to D. The CLI sets the pass mark.

---

## Sources

- Procurely Manual: staff/S03-customer-accounts; staff/S04-sales; staff/S05-lead-pool-and-field-scans; staff/S11-field-app (written 2026-11-30 from the code; the manual's rule is that the code wins when they disagree).

---

> **AUTHOR'S NOTE (remove before publishing): items for the CLI pass and the Business Owner**
>
> 1. **Two judgment calls to confirm.** (a) The promo-code table in A4.3 comes from the sales chapter, since Agents need it when they sign customers up. The same codes appear in the superadmin chapter with their calendar dates and the FOUNDING redemption cap, which are left out here. Confirm you want discount codes in trainee-facing content, and whether FOUNDING should be shown at all. (b) The weekly scorecard targets (15 contacts, 2 conversations) are included because the manual presents them as targets; the lesson frames the scorecard as a personal mirror and omits any comparison between people. Confirm the targets are meant to be shared with Agents.
> 2. **[confirm in the app] item kept neutral:** the source tag a Field app lead capture receives (lesson says only that it becomes a prospect assigned to you).
> 3. **Resend invite caveat:** the manual says an older note suggests a resend may create a link without emailing it. The lesson tells staff to confirm delivery with the customer and report a miss to a Zone Leader. Ask engineering to confirm and remove the caveat if it is fixed.
> 4. **Trial extension:** the manual says there is no extend button and the date must be changed by engineering before it passes. The lesson routes any extension request to the Business Owner (Joseph) without describing the engineering step.
> 5. **Content gate:** left out: the Plan Value blending method for promo codes, the incident-plan reference for account takeovers, shell-level and script-level steps, the Supabase ban step, and the daily job's name beyond what staff need. The lesson tells staff to report takeovers or a leaving staff member's access to the Business Owner (Joseph).
> 6. **Outreach law:** the section is the manual's plain-terms summary and not legal advice. Counsel review is an open item for texting and mobile-number calling, recording consent, and the Privacy Policy's promise about telling people where their details came from; this matches the contact-policy item that is open across the courses.
> 7. **Wording changes from the manual:** "Agent (rep)" shortened to Agent per Module A1; file paths, endpoints and component names removed; "Terms section 7" referred to as "the Terms."
> 8. **Stale-prone facts:** the 30-day trial and the 3-day trial warning; the 6:30 a.m. trial job and 5 a.m. lead release; the 7-day release and 90-day scan retention; the 8-hour impersonation limit; the 30-day portal link; the 20-recipient report limit; the weekly targets; plan prices and promo discounts; pool page size of 50; the list of sources, loss reasons and zone names.
> 9. **Practice tasks assume labelled test accounts with cleanup:** sign up a test customer on the Agent plan with a promo code, resend the invite, open Mirror, add a note, generate a portal link and open it in a private window; create a test prospect, try to jump to Won, reveal, log a call, add a value and close it, then mark a second prospect Do not contact and try to reveal it; claim a lead and release it; capture two leads from the Field app. Signup creates a real trial and sends a real invite, so the lab needs test inboxes and a cleanup step that removes test accounts, prospects and leads without disturbing customer counts or the real Lead Pool. Do not contact with erase is permanent, so use only test leads. Training-account setup is still an open item.
> 10. **Operator exclusion:** Operators cannot see Sales, the Lead Pool or the Field app, so the Operator path skips this module.
