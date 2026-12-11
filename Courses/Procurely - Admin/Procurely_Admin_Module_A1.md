# Procurely Admin Course, Module A1: Staff Foundations

> **AUTHOR'S NOTE (remove before publishing):** Draft for the CLI cleaning pass. This is the module every staff role takes, so it is written for Operators, Agents and Zone Leaders together. Sources: Procurely Manual 00-foundations (sections 2 and 6), staff/S01-staff-panel-and-command-center and staff/S10-support-broadcast-settings-admin (written 2026-11-30 from the code). Content gate applied: superadmin-only figures and tools (MRR, Analytics, AI Activity, Errors, broadcasts, promo codes, API key creation, lost-authenticator recovery) are named only as things this audience does not use, and they belong in the separate platform administration course. Two-factor enforcement began on 7 December 2026, so the lesson is written as a current requirement.

**Module objective:** By the end of this module you will be able to find your way around the staff panel for your role, state what is logged when you open a customer account, follow the rules every staff member follows (including two-factor sign-in), and work a support ticket from open to resolved without promising anything you cannot deliver.

**Lessons**
- A1.1 Roles, menus and zones
- A1.2 The Command Center
- A1.3 Rules every staff member follows
- A1.4 Support tickets

---

## A1.1 Roles, menus and zones

> **Objective:** Name the staff roles, say which menu items each one sees, and explain how zones limit what you can open.

Procurely staff work in the staff panel, which sits at /admin and carries an ADMIN badge. Customers never see it, and staff accounts never see the customer app by default, because signing in sends a staff account straight to the panel. Only a superadmin has a link back to the customer app.

**Four staff roles.** The names on screen differ from the names in the database, and one of them overlaps with a plan name.

| Shown on screen | In the database | In one line |
|---|---|---|
| Operator | operator | Works the intake queue and never sees sales |
| Agent | rep | Sales and account work for their own zone or the accounts they signed up |
| Zone Leader | admin | Everything an Agent does for all accounts, plus the Alliance reports inbox |
| Superadmin | superadmin | Everything, including staff roles, API keys and platform analytics |

"Agent" on screen is the role that Resona's other courses call a Rep, and it is also the name of the $149 customer plan, so say "Agent plan" for the plan and "sales agent" or "Rep" when you mean the person. Resona's published job titles of Zone Leader, Rep and Operator map onto the three roles most staff hold, and the Superadmin role belongs to the Business Owner (Joseph) and a very small number of other people. Roles are granted for what a person needs, never for the highest level available.

**The menu.** The left-hand menu changes with the role.

| Item | Operator | Agent | Zone Leader |
|---|---|---|---|
| Command Center | yes | yes | yes |
| Operations | yes | yes | yes |
| Resources | yes | yes | yes |
| Zones | no | no | yes |
| Sales | no | yes | yes |
| Lead Pool | no | yes | yes |
| Workbench | yes | yes | yes |
| Calendar | yes | yes | yes |
| Support | yes | yes | yes |
| Settings | yes | yes | yes |

A Zone Leader sees every menu item, though a few tabs and numbers inside them are for superadmins only. At the bottom of the menu sit Notifications with an unread badge, Sign out, and your name and role, and a global search box runs along the top. Two frequent questions have short answers: an Operator who cannot find Sales has found the rule, since Operators have no Sales and no Lead Pool, and the Mirror, which shows a customer's view of the product, lives under Operations and is open to Agents and above but not Operators.

**The Field app.** A phone version at /field serves staff who work at events and visits. Operators cannot use it, and a later module covers it.

**Zones.** A zone is a geographic territory made of counties with staff assigned to it, and it limits what you can open. An Agent sees accounts in their own zone and accounts they created, an Operator works only the intake queue, and Zone Leaders and Superadmins see every account. Zone Leaders also manage the zones themselves, which a later module covers.

**Deactivation is immediate.** When a staff account is deactivated, it loses access to the staff panel, the staff API and the database at once, which is why access changes are made the day they are decided.

> **Retrieval practice:** Without looking back, say which menu items an Operator does not see, what an Agent can open that an Operator cannot, and why "Agent" needs a clarifying word when you speak.

> **Takeaway:** Your role decides your menu and your zone decides which accounts you can open, so a missing menu item or account usually means the system is working as designed rather than failing.

> **When you're working in the panel:** If a colleague says they cannot see something, ask for their on-screen role before anything else. Most "missing" items are role rules, and the answer is usually to ask a Zone Leader whether the person's role should change.

---

## A1.2 The Command Center

> **Objective:** Read the Command Center's Overview, find notifications and the Action Feed, and know which tabs are not for your role.

The Command Center is the staff home page, titled "Procurely operations overview," and it has tabs that depend on role.

| Tab | Who sees it | What it holds |
|---|---|---|
| Overview | All staff | Headline numbers, the Intake Pipeline card, Zone Status, Platform Health and recent notifications |
| Team Calendar | Zone Leaders and Superadmins | Everyone's calls and bookings |
| Action Feed | All staff | Every logged staff action across every report type, as a raw log |
| Analytics, AI Activity, Errors | Superadmins only | Platform-level tabs that this course does not cover |

**The Overview.** It shows a row of headline cards that includes Total Orgs, Published This Week and Open Tickets; a further card showing recurring revenue appears only for superadmins, so do not expect it. Below the cards, the Intake Pipeline card shows how many solicitation records are active, Zone Status shows each zone's health, and Platform Health shows Total Users, how many were active in the last seven days, and the state of the SAM sync, the scheduled import of federal records. A recent notifications list shows "All caught up" when there is nothing new. Zone Leaders also have a Backfill zones action that assigns a zone to older intake records that have a county but no zone, which is worth using only when asked.

**Notifications.** The system raises staff notifications for events such as a solicitation being published, a solicitation being published with warnings, and new support tickets. The bell shows the unread count, the Notifications item opens the panel, and the full list is on the Notifications page. Treat that list of event types as a sample, since the complete set has not been confirmed.

**Global search.** The search box at the top finds accounts and records and opens the match. How wide it searches, and whether results always respect your role, is unconfirmed, so do not assume that a record you cannot find does not exist.

**The Action Feed.** Because it lists every logged staff action, it is the place to look when a customer asks "who changed this?" or when you need to see what a colleague already did. All staff can read it, which is part of why the logging rule in the next lesson exists.

> **Retrieval practice:** List the four Overview areas you would check at the start of a shift, and say which tab you would open to see what a colleague did yesterday.

> **Takeaway:** The Overview gives every staff member a daily picture of intake, zones and platform health, the Action Feed shows what staff have done, and the superadmin tabs are outside your role.

> **When you're working in the panel:** Start each shift with notifications and the Overview, then Support. Intake warnings and new tickets are the two items most likely to be waiting for you.

---

## A1.3 Rules every staff member follows

> **Objective:** State the rules that apply to every staff member, explain what is logged when you open a customer account, and set up two-factor sign-in.

Resona's people are independent contractors, and these rules apply to everyone who works in the panel, whatever their role. They protect customers and they protect Resona's ability to say honest things about its security.

1. **Do not describe Procurely as certified, audited or penetration tested.** Procurely has no SOC 2 report and no outside penetration test, so describe only the practices you have been told to describe, and pass any security questionnaire to the person who owns those questions.
2. **Opening a customer account is logged.** Every time you open a customer's dashboard, report, notes, portal links or verification, the system records who and when. Impersonation, where you act inside a customer account to help, is logged with its start and end and with every message sent as the customer, and it is limited to 8 hours. Open an account only to support the customer or run a service they asked for.
3. **Do not text or autodial prospects.** Contact them by call and email only, until counsel says otherwise.
4. **Enter opt-outs the same day.** When someone opts out outside the app, by phone or email for example, record it that day with Do not contact on the prospect.
5. **A person reviews anything the AI wrote** before it is sent or published, whether it is an extraction, a proposal section or an assessment.
6. **Never paste customer documents into outside AI tools.**
7. **Use two-factor sign-in.** Zone Leaders and Superadmins must sign in to the staff panel with an authenticator app, and the panel and every staff request are refused without the second step, with the message "Two-factor sign-in is required for this account." Agents and Operators are not required to today, but you should turn it on anyway, and every staff member must use multi-factor sign-in on each provider login they hold, such as the database, payments, hosting, email, code and meeting accounts.

**Setting up two-factor sign-in** takes about a minute.

1. Open Settings, then Security, then Two-Factor Authentication, and press Set up.
2. In an authenticator app such as Google Authenticator, 1Password or Authy, scan the code or type the key shown.
3. Enter the current 6-digit code and press Turn on two-factor.

After that, each sign-in asks for the current code after the password, and a wrong code is refused. Keep a second way in by setting up the authenticator on two devices or by saving the setup key somewhere safe. If you lose your phone, tell your Zone Leader or the Business Owner (Joseph) straight away, because the authenticator has to be removed before you can set it up again and you cannot do that yourself.

**Other rules that follow from these.**
- **Keys and secrets.** Intake-extension keys are shown once and only a fingerprint is stored, so never paste a key into chat, email or a document; a lost key cannot be recovered, only replaced.
- **Breaches.** Anything a customer says about a security breach goes straight to the Business Owner (Joseph), without you investigating or replying on the matter.
- **Roles.** Ask for the role you need and no higher.
- **Leaving.** When someone leaves or an account is taken over, access ends immediately and their logged actions are reviewed.

Resona may ask you to confirm in writing that you have read and understood these rules, and you should review them whenever they change.

> **Retrieval practice:** Close the lesson and write the seven rules from memory in one sentence each, then check the ones you missed.

> **Takeaway:** Every staff member opens customer accounts only for a customer's benefit, logs opt-outs the same day, contacts prospects by call and email only, never claims certifications Procurely does not hold, and uses second-factor sign-in wherever it is required.

> **When you're working in the panel:** If you are unsure whether opening an account is justified, ask yourself what you would tell the customer the reason was, because the log will record the access and a Zone Leader may ask.

---

## A1.4 Support tickets

> **Objective:** Work a ticket from open to resolved and state what must never be promised.

Customers file tickets from Get Support or from a chat, and staff work them under Support, on the Tickets tab, which every staff role can open.

**Reading the queue.** The columns are priority, status, assignee, created and actions. Filters cover status (Open, In Progress, Resolved), priority (High, Medium, Low), source (the Support button, the Assistant, the Help chat, and staff-created) and assignee (all, mine, unassigned). Customers cannot set priority, and a ticket from the Assistant about a bid that closes within 7 days is marked High automatically.

**Working a ticket.**
1. **Assign** the ticket to yourself, which stops two people answering the same customer.
2. **Read the description** and, where it helps, the conversation or the customer's page, remembering that opening a customer account is logged.
3. **Reply to user.** The reply is emailed to the customer and also appears in their Get Support window, and sending it moves the ticket to In Progress.
4. **Resolve** it when the customer's issue is done. Customers see a badge on Get Support for unread replies.

Staff can also create an internal ticket on a customer's behalf, where priority, due date and source can be set, which is useful when a customer raises an issue on a call.

**What customers are told.** The product tells customers that the team replies to a ticket "in under 48 hours of receiving it." That is wording the customer sees, not a promise you make or a deadline you set, so work the queue steadily and send anything that needs a decision to a Zone Leader.

**What you must never do.**
- **Never give a customer an email address or phone number** as the way to reach support. The route is a ticket.
- **Never promise a refund or an outcome.** Refunds, cancellations, billing disputes and account access always need a person, so where money is involved, hand the ticket to the Business Owner (Joseph) with the facts.
- **Never invent a price or special term,** because published plans are fixed.
- **Read AI-assisted drafts yourself,** since a person reviews anything an AI wrote before it goes to a customer.

**When a customer says they never got your reply,** the reply was emailed and also shown in Get Support, so check the address on the ticket before anything else.

> **Retrieval practice:** A customer writes in asking for a refund and also asks for a direct phone number. Write the two-sentence reply you would send and say who the ticket goes to.

> **Takeaway:** A ticket moves from Open to In Progress when you reply and to Resolved when you close it, and the answer to any request for money, an outcome or a back channel is a person, not a promise.

> **When you're working in the panel:** Assign the ticket before you start reading. A claimed ticket prevents duplicate replies, and the assignee column shows colleagues that it is handled.

---

## Glossary

| Term | Definition |
|---|---|
| Staff panel | The Resona-only side of Procurely at /admin |
| Command Center | The staff home page with the Overview and other tabs |
| Operator, Agent, Zone Leader, Superadmin | The four staff roles as shown on screen |
| Rep | What Resona's other courses call the Agent role |
| Zone | A territory of counties with staff assigned to it |
| Impersonation | Acting inside a customer account to help; logged and limited to 8 hours |
| Action Feed | The log of every staff action |
| Two-factor sign-in | A second code from an authenticator app after the password |
| Authenticator app | An app that produces a current 6-digit code |
| Support ticket | A customer request worked under Support |
| Source | Where a ticket came from: Support button, Assistant, Help chat or staff |
| Internal ticket | A ticket a staff member creates on a customer's behalf |

---

## Mastery check

Eight questions; a suggested pass mark is 80 percent.

**1.** Which staff role has no Sales and no Lead Pool in the menu?
A. Agent
B. Zone Leader
C. Superadmin
D. Operator

**2.** What is logged when you open a customer's account?
A. Who opened it and when
B. Nothing, unless you edit something
C. Only impersonation sessions
D. Only accounts outside your zone

**3.** How long can an impersonation session last?
A. 1 hour
B. 24 hours
C. 8 hours
D. As long as the customer is signed in

**4.** What does "Agent" mean on screen in the staff panel?
A. The $149 customer plan
B. The sales role that Resona's other courses call a Rep
C. A Zone Leader's assistant
D. A customer's team member

**5.** Which statement about contacting prospects is correct?
A. Call and email only, with no texting or autodialing
B. Text messages are fine if the prospect replied first
C. Autodialing is fine in the afternoon
D. Texting is allowed with a manager's approval

**6.** A customer opts out by phone. What do you do?
A. Wait for the customer to confirm in writing
B. Pass it to a Zone Leader at the end of the week
C. Mention it in your next report
D. Enter it that same day with Do not contact on the prospect

**7.** A customer asks for a support email address. What do you say?
A. Give them the team's address
B. Direct them to file a ticket through Get Support
C. Give them your own phone number
D. Tell them support cannot be reached

**8.** What marks a ticket from the Assistant as High priority?
A. The customer is on the Team plan
B. The customer asked for a refund
C. The customer was looking at a bid that closes within 7 days
D. The ticket was filed after hours

> **AUTHOR'S NOTE (remove before publishing):** Answer key: 1 D, 2 A, 3 C, 4 B, 5 A, 6 D, 7 B, 8 C. Positions are spread across A to D. The CLI sets the pass mark.

---

## Sources

- Procurely Manual: 00-foundations (sections 2 and 6); staff/S01-staff-panel-and-command-center; staff/S10-support-broadcast-settings-admin (written 2026-11-30 from the code; the manual's rule is that the code wins when they disagree).

---

> **AUTHOR'S NOTE (remove before publishing): items for the CLI pass and the Business Owner**
>
> 1. **Draft rules acknowledgment (for your decision).** Suggested text for a short signed form, based on the seven rules in A1.3: "I have completed the Staff Foundations module. I understand that I must (1) not describe Procurely as certified, audited or penetration tested; (2) open a customer account only to support the customer or run a service they asked for, knowing that access is logged; (3) contact prospects by call and email only, without texting or autodialing; (4) enter outside opt-outs the same day; (5) have a person review anything AI-written before it is sent or published; (6) never paste customer documents into outside AI tools; and (7) use two-factor sign-in on the staff panel where required and multi-factor sign-in on every provider login I hold. I understand these rules may change and I will review them when asked." Open items: who stores signed copies; whether contractors sign the same form (the manual says the access policy asks for it from every staff member, and Resona's people are independent contractors); counsel review of the wording.
> 2. **Manual wording changes:** "every employee" in the manual's rules section became "every staff member." The manual's references to compliance files (CA2, CA3, C4, C9) and to the access policy are kept out of the lesson.
> 3. **[confirm in the app] items kept neutral:** the full list of staff notification types, and the exact scope and role limits of global search (lesson tells staff not to assume a record does not exist).
> 4. **Dates:** two-factor enforcement began on 7 December 2026 (a grace period with a yellow bar ran until then). The lesson is written as a current requirement. If the enforcement date or the Agent and Operator exemption changes, refresh A1.3 and the mastery check.
> 5. **Content gate:** MRR, Analytics, AI Activity, Errors, broadcasts, promo codes, API key creation and revocation, lost-authenticator recovery steps, the environment settings for the two-factor dates and the emergency off switch, the quarterly access review, person data requests, and incident steps (ban the user, end sessions, rotate secrets) belong in the platform administration course.
> 6. **Staff panel "Back to App" and Admin Panel link** are superadmin-only and mentioned only in passing.
> 7. **Provider list:** the manual lists Supabase, Stripe, Railway, Vercel, Resend, GitHub and Zoom for provider multi-factor sign-in. The lesson says "each provider login they hold" without naming them. Decide whether to name them for trainees who hold access.
> 8. **Stale-prone facts:** the 8-hour impersonation limit, the 48-hour reply promise, the 7-day High-priority rule, the two-factor exemption for Agents and Operators.
> 9. **Practice tasks assume labelled test accounts with cleanup:** sign in as each test role and list the menu items; file a test ticket as a test customer, assign it, reply, and resolve it. Test staff accounts in each role must be created by a superadmin and deactivated or deleted after each cohort, and opening test customer accounts is still logged. The extension-key exercise in the manual is superadmin-only and is left to the platform administration course. Training-account setup is still an open item.
> 10. **Manual practice and quiz seeds not used:** "Who sees MRR?" is a content-gate item and is replaced with role-menu questions.
