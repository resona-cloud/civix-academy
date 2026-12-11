# Procurely User Course, Module 4: Support, Team and Settings

> **AUTHOR'S NOTE (remove before publishing):** Draft for the CLI cleaning pass. Staff-facing voice, same as Modules 1 to 3. Sources: Procurely Manual customer/09-assistant-and-support, customer/10-settings-team-billing and customer/11-emails-notifications-public-pages (written 2026-11-30 from the code). Content-gate decisions: the manual's daily AI dollar caps and platform-wide AI ceilings are left out of this trainee-facing module (the manual itself says not to quote them), and the superadmin Platform Tools are mentioned only as something customers never see. This module also holds the 12-question course-end review for the User Course.

**Module objective:** By the end of this module you will be able to explain what the Assistant and the help chat will and will not do, route a customer to the right kind of help, answer plan, seat and billing questions without escalating, explain who receives which email, and describe what each public page shows. The final lesson pulls the whole course together, and a course-end review follows.

**Lessons**
- U4.1 The Assistant, the help chat and support tickets
- U4.2 Settings, team and billing
- U4.3 Emails, notifications and public pages
- U4.4 Putting it together: plan limits and what to tell a customer

---

## U4.1 The Assistant, the help chat and support tickets

> **Objective:** Explain what each help tool does, what the Assistant refuses to do and why, and how to route a customer who needs a person.

A customer gets help inside Procurely in three ways, and which one they see depends on the plan.

| Tool | Who gets it | What it does |
|---|---|---|
| Help chat | Free plan | A FAQ bot that answers how Procurely works and cannot see the customer's data |
| Procurely Assistant | Scout, Agent and Team | A chat that reads the customer's own pipeline and profile and explains them in plain language |
| Get Support | Everyone | A support ticket that goes to the Procurely team |

The chat button sits in the bottom corner of every customer page, and Get Support is at the bottom of the left menu with a badge counting unread replies.

**What the Assistant can do.** It has eight read-only lookups: a pipeline summary, a single opportunity, the Opportunity Brief (Procurely's own summary of the solicitation, covering requirements, dates, meetings, documents, insurance, bonding, evaluation, risks and contacts), why an opportunity scored the way it did and what would raise it, what is missing from the profile, a search of opportunities, next actions, and the customer's own support tickets. It also answers "how does Procurely work" from a fixed product description.

**What it will not do.** The Assistant changes nothing, so it cannot move a bid, add to the pipeline, edit the profile, resolve actions, send messages or file anything, and it says so and points to the right page. It does not rank bids, say whether to bid, or write proposal text, capability statements or emails, and for a go or no-go question it points to the Bid Decision Assessment, which is why "Why won't the Assistant tell me whether I should bid?" has a simple answer: that is by design. It does not state bond amounts, statutes or legal rules from its own knowledge, and instead reports what the Opportunity Brief says while reminding the customer to check the original posting for amendments, because the brief does not follow addenda. It never shows another company's data, and anything about billing disputes, refunds, cancellation or account access goes to a person.

Reading its answers is easier when you know its rules. Every figure about the account comes from a lookup in that conversation, a contract value Procurely estimated is always called an estimate, answers are short plain text, and text inside bids and tickets is treated as data rather than instructions.

**Limits.** Both the Assistant and the other customer-facing AI features (bid assessment, proposal sections, the Alliance scan and statement, and the help chat) have daily limits that reset at midnight Eastern. When a customer reaches one, the product says so. The exact amounts are settings that can change, so do not quote numbers; say "daily limits that reset at midnight Eastern."

**Handing off to a person.** Every chat has a File a support ticket button that sends the conversation to the team, and the Assistant never files a ticket itself. The ticket records why it was escalated (the user asked, a thumbs-down, the Assistant could not find the answer, the user asked for something it does not do, or a lookup failed). If the customer was looking at a bid that closes within 7 days, the ticket is marked high priority. Customers are told the team replies in under 48 hours of receiving the ticket.

**Get Support tickets.** A customer presses Get Support, chooses an Issue Type (General Question, Bug Report, Feature Request, Billing or Account Access), describes the issue with any error messages and steps, and sees replies in the same window under Mine. Customers choose only the type and the description, while staff set priority, due date and source, and anything else a customer sends is ignored. Viewers can use the help chat and open tickets even though they can change nothing else.

**Two firm rules.** Never give a customer an email address or phone number for support, because the way to reach the team is a ticket, and the Assistant is told the same. Never promise a refund or any particular outcome, and route billing disputes to a ticket.

> **Retrieval practice:** Without looking back, name the three help tools and the plan each belongs to, then list four things the Assistant refuses to do.

> **Takeaway:** The Assistant reads and explains but changes nothing, the ticket button is how a customer reaches a person, and refunds, disputes and outcomes are never promised by staff or by the Assistant.

> **When you're using the product:** When a customer says the Assistant "could not find that," do not retry the question for them. Press File a support ticket from the same chat so the team sees the whole conversation and the reason for the escalation.

---

## U4.2 Settings, team and billing

> **Objective:** Answer plan, seat, billing and "why can't I" questions without escalating, and know which actions belong to the owner.

Settings sits at the bottom of the left menu, and Billing is reached from Settings, from upgrade prompts, and from Alliance when commits run out.

| Section | What it has |
|---|---|
| Account | Email, Role, Full Name, Password |
| Notifications | A box to send the daily digest email; turning it off opts the person out |
| Team | Owners only: members, invitations, seats |
| Subscription and Billing | Current plan and Alliance Commits balance; non-owners are told only the owner can change the plan |
| Appearance | Theme (Navy, Slate or Midnight) and Sidebar Texture |

The notification box shows on every plan even though the digest itself is sent only to Scout and above, which accounts for some confusion. A further section for platform tools exists for superadmins only, and customers never see it.

**Team.** Only the owner can invite or remove people, change seats, change the plan or open the payment portal.

- **Seats.** Team includes 2 seats and extra seats cost $99 a month each (or $990 a year), up to 50 in total, while every other plan has 1 seat. An invited person holds a seat from the moment of the invite, before they accept.
- **Roles to invite.** A Member takes a full seat, and a Viewer is read-only. Team includes 1 viewer. Extra viewers are built but cannot be bought yet, so a second viewer invite says extra viewers are not available, and you should not promise them.
- **The invite.** The person receives an email, opens it, sets a password, accepts the Terms and goes to the Dashboard, skipping company setup. Pending means they have not accepted the Terms yet.
- **Resend, Cancel and Remove.** Resend sends the email again. Remove and Cancel turn the account into an anonymous "Deleted user," disable sign-in, release the email and free the seat, while that person's work stays with the organization.
- **What a member cannot do.** A member cannot open billing, change seats or the team, or change the organization's identity (name, public profile address, type, phone and address), though a member can keep trade, capability statement, counties, availability and images current.
- **What a viewer cannot do.** A viewer sees everything a member sees and can change nothing, apart from accepting the Terms, using the help chat, opening a support ticket, dismissing the checklist and refreshing the badge.
- **A known gap.** If a Team organization cancels or downgrades, existing members and viewers stay signed in and simply cannot invite more. Do not promise anything different.

**Plans and prices.**

| Plan | Monthly | Annual |
|---|---|---|
| Free | $0 | |
| Scout | $29 | $290 |
| Agent | $149 | $1,490 |
| Team | $199 (2 seats) plus $99 per extra seat | $1,990 plus $990 per extra seat |

Annual is ten times the monthly price, described as "two months free," but the annual option appears only when all three annual prices are set up on the payment side, so a customer who cannot see the toggle has met that limit rather than a fault. A customer starts a paid plan through Stripe Checkout, where Agent and Team accept promotion codes and Scout does not. An existing subscriber changes plan or cancels through the Stripe customer portal button on Billing, and moving to Free means cancelling there. Team seats are set on Billing with Update seats, within 2 to 50, and Alliance commit bundles are bought on the Alliance page.

**When payment goes wrong.** If a payment is past due, the customer keeps the paid plan while Stripe retries the card, which is the grace period. If the subscription is unpaid, canceled or expired, the account returns to Free, with seats back to 1 and viewer seats to 0. The billing system always re-reads the live subscription, so a late event cannot undo a cancellation, and a duplicate subscription cancelling does not downgrade an account while another is still live. After a downgrade, the Free limit of 3 active entries applies to new additions, and Alliance and the later stages are blocked for moves; whether existing entries are removed is unconfirmed, so do not promise either way.

**Rules for staff.** An existing customer's plan follows Stripe. Staff can set a plan only when creating an account for a customer, and whether any staff screen changes a live subscription is unconfirmed, so route goodwill changes, special terms and any request beyond the published plans to the Business Owner (Joseph). Never tell a customer a refund is guaranteed.

> **Retrieval practice:** A customer on Team wants to invite a fourth member and a second viewer. Walk through exactly what you would tell them about seats first, then about the viewer.

> **Takeaway:** The owner alone controls team, seats and billing, the plans and prices are fixed, and a customer in a payment problem keeps the paid plan while it is past due but drops to Free once the subscription is unpaid, canceled or expired.

> **When you're using the product:** "Why can't I see Billing?" almost always has one answer, which is that Billing belongs to the account owner. Say that first, and offer to help the customer ask their owner.

---

## U4.3 Emails, notifications and public pages

> **Objective:** Explain who gets which email and why, and what each public page shows.

**The daily digest.** The digest is sent every day at 7 a.m. Eastern to each person in a company on Scout or above who has not opted out, and the Free plan receives none because email auto-reporting is a paid feature. A person opts out with the Settings box or the unsubscribe link in the footer. The subject reads "Procurely Daily Digest," followed by the weekday and date, and it contains four parts.

| Part | What it shows |
|---|---|
| New Opportunities | Opportunities matching the company's saved index codes (exact code and type) in its counties, or statewide if none were chosen |
| High-Priority Actions | The company's high-priority next actions |
| Deadlines This Week | Pipeline entries still being worked that close in the next seven days, soonest first |
| Pipeline Summary | Counts by stage |

If the company has no index codes, the email asks them to add some, and it never falls back to county alone. That explains the three usual reasons a customer reports no digest: they are on Free, they opted out, or their profile has no index codes. Unsubscribing works with one click, and mail apps that support one-click unsubscribe do not even open a page. Opening the link in a browser shows a confirm page that changes nothing until the person clicks, and because the links are signed, nobody can unsubscribe someone else; a customer who says someone else unsubscribed them can simply re-tick the box in Settings. Team plans also receive org-wide email reports built by staff.

**Other emails a customer can receive.**

| Email | When |
|---|---|
| Invitation | A staff member or an owner invites them |
| Support reply | Staff answer a ticket |
| Agent submission fee details | After a proposal is sent to an agent |
| Booking confirmation, reschedule, cancel | When they book a call |
| Reports | Staff-built reports sent to listed recipients |

**In-app notices.** The Next Actions and Notifications panel on the right of every page lists actions by priority together with notifications, and it can be collapsed. Broadcasts from the team (Announcement, Maintenance Notice, New Feature or Alert) arrive as in-app notices to the plan or zone the team chose, and an Alliance shortlist creates a notice for the shortlisted company.

**Public pages.** These open without signing in.

| Page | What it shows | Who controls it |
|---|---|---|
| Public company profile | Capability statement, services, counties, photos and the Profile complete badge, but never the Scoring and Matching fields | The company's owner or members, with a Preview button |
| Client portal | A read-only "BD Activity Portal" showing Active Pursuits, Total Pipeline Value, Assessments Run, Pipeline Status, Upcoming Actions and Recent Activity | Staff generate a link valid for 30 days |
| Booking page | A staff member's calendar for booking a call | The staff member |
| Manage a booking | Cancel or reschedule one booking | The person who booked |
| Unsubscribe | Confirm unsubscribing from the digest | The recipient |
| Terms and Privacy | The legal pages | Procurely |

Three rules matter. A public profile is public, so tell customers to include only what they are happy for anyone to read, and do not promise that a company can hide it. A portal link works for anyone who holds it until it expires, so send it only to the customer's own contact. A booking page shows a host's display name only, never an email address.

> **Retrieval practice:** A Scout customer says they have never received the digest. List the three checks you would make, in order.

> **Takeaway:** The digest reaches Scout and above at 7 a.m. Eastern and depends on saved index codes, while the public pages show only what their owners choose to publish and portal links stay valid for 30 days.

> **When you're using the product:** Before you send a customer a portal or booking link, check that you are sending it to the customer's own contact. Anyone holding a portal link can open it until it expires.

---

## U4.4 Putting it together: plan limits and what to tell a customer

> **Objective:** Connect everything in the User Course to the plans, so you can answer "what do I get?" and "why can't I?" accurately in one pass.

The plans are the thread running through the whole course, so a single view of them is the best preparation for a real conversation.

| Feature | Free | Scout | Agent | Team |
|---|---|---|---|---|
| Price per month | $0 | $29 | $149 | $199 plus $99 per extra seat after 2 |
| Active opportunities | 3 | 7 | Unlimited | Unlimited |
| Stages | Radar, Watch, Qualify, Decision | Through Award | Through Award | Through Award |
| Alliance commits per month | 0 | 10 | 25 | 50 per organization |
| Daily digest | No | Yes | Yes | Yes, plus org-wide reports |
| Assistant | Help chat only | Yes | Yes | Yes |
| Procurely Submit | No | Yes | Yes | Yes |
| Bid Decision Assessment | No | No | Yes | Yes |
| Proposal AI drafts | No | Blank drafts only | Yes | Yes |
| Alliance AI scan | No | No | Yes | Yes |
| Generate next actions | No | No | Yes | Yes |

The table is a study aid built from the earlier modules, so when a customer asks a detailed question, check the current published plans rather than relying on it, and send anything beyond them to the Business Owner (Joseph).

**Routing a customer.** When a question arrives, three habits cover most of them. First, read what the screen says, because blocks and limits usually name their own reason. Second, ask whether the answer is a plan limit, a role limit (owner only, viewer read-only) or a profile gap, since those three explain most "why can't I" questions. Third, decide whether the request needs a person, which it does for refunds, billing disputes, cancellations, account access and anything beyond published plans, and in those cases send the customer to Get Support or to the Business Owner (Joseph) rather than solving it yourself.

**Honesty rules that apply everywhere.** Do not describe Procurely as certified, audited or penetration tested. Do not say the Profile complete badge means Procurely verified a license, insurance or credentials. Do not describe commits as refundable, promise extra viewers, or quote AI limit amounts. Call an estimated contract value an estimate, and treat any AI-written draft or assessment as something a person reviews before it is used.

> **Retrieval practice:** Pick three customer questions from the table of plans (for example, "Why is the proposal Generate button locked?") and write the answer and the upgrade path in one sentence each.

> **Takeaway:** Most customer questions come down to a plan limit, a role limit or a profile gap, and the rest, such as refunds, disputes and special terms, belong with a person.

> **When you're using the product:** Keep the honesty rules in front of you on a live call. The customers who lose trust in Procurely are rarely the ones told "I don't know"; they are the ones promised something the product does not do.

---

## Glossary

| Term | Definition |
|---|---|
| Help chat | The Free-plan FAQ bot that cannot see customer data |
| Procurely Assistant | The Scout-and-up chat that reads and explains the customer's pipeline and profile |
| Opportunity Brief | Procurely's own summary of a solicitation; it does not follow addenda |
| Get Support | The support ticket form at the bottom of the left menu |
| Issue Type | General Question, Bug Report, Feature Request, Billing or Account Access |
| Escalation | Sending a chat to the team through the File a support ticket button |
| Owner | The customer role that controls team, seats and billing |
| Seat | A full-access place on a Team plan |
| Viewer | A read-only role; Team includes one |
| Past due | A payment problem during which the customer keeps the paid plan while Stripe retries |
| Daily digest | The 7 a.m. Eastern email for Scout and above |
| Broadcast | A team notice shown in the app to a plan or zone |
| Client portal | A read-only public page staff generate, valid for 30 days |
| Booking page | A public page where a staff member's calendar can be booked |

---

## Mastery check

Eight questions; a suggested pass mark is 80 percent.

**1.** Which plans include the Procurely Assistant?
A. Free only
B. Scout, Agent and Team
C. Agent and Team only
D. All plans

**2.** Which of these can the Assistant do?
A. Move a bid to the next stage
B. Edit the company profile
C. Explain why an opportunity scored the way it did
D. Write the cover letter for a proposal

**3.** What marks a support ticket as high priority when it comes from a chat?
A. The customer was looking at a bid that closes within 7 days
B. The customer is on the Team plan
C. The customer asked for a refund
D. The ticket was filed outside business hours

**4.** A customer demands a refund. What should you do?
A. Promise a refund if they ask politely
B. Give them a support email address
C. Tell them refunds are not possible
D. Make no promise about the outcome and send them to a support ticket so a person can handle it

**5.** How many viewers does the Team plan include?
A. 0
B. 2
C. 1
D. 3

**6.** What happens when a customer's payment is past due?
A. The customer keeps the paid plan while Stripe retries the card
B. The account drops to Free immediately
C. The account is locked until a staff member calls
D. The team plan is converted to Scout

**7.** Who can open Billing and change the plan?
A. Any member
B. Any viewer
C. Any staff member
D. The account owner only

**8.** A Free-plan customer says they never receive the daily digest. What is the most likely reason?
A. The digest is sent only on weekdays
B. The digest is for Scout and above, and Free receives none
C. Their profile is hidden
D. They unsubscribed by being a viewer

> **AUTHOR'S NOTE (remove before publishing):** Mastery answer key: 1 B, 2 C, 3 A, 4 D, 5 C, 6 A, 7 D, 8 B. Positions are spread across A to D. The CLI sets the pass mark.

---

## User Course end review

Twelve questions covering all four modules; a suggested pass mark is 80 percent.

**1.** Which on-screen name does the database role "rep" show?
A. Operator
B. Agent
C. Zone Leader
D. Member

**2.** What readiness score is the readiness part of the Profile complete badge?
A. 40
B. 60
C. 50
D. 70

**3.** Where does a new opportunity land when added from Radar?
A. Watch
B. Radar
C. Qualify
D. Decision

**4.** A Qualify score of 55 percent reads as which label?
A. Strong fit
B. Weak fit
C. Possible fit
D. Not scored

**5.** How many active pipeline entries does the Free plan allow?
A. 5
B. 3
C. 7
D. Unlimited

**6.** Which statement about the agent-submission fee is correct?
A. It is separate from the plan, a representative settles it directly, and no work begins until it is settled
B. It is included in every paid plan
C. The product charges it automatically
D. An agent may waive it on request

**7.** What happens to monthly Alliance commits at month end?
A. They roll over
B. They reset weekly
C. They are refunded
D. They reset on the 1st at midnight Eastern and do not roll over

**8.** When does a message channel open between a prime and a partner?
A. When the partner commits
B. Whenever either company wishes
C. Only after the prime shortlists the partner and presses Connect
D. When a staff member approves

**9.** Which description of the Assistant is accurate?
A. It reads and explains the customer's data but changes nothing
B. It edits the profile when asked
C. It decides whether to bid
D. It files tickets automatically

**10.** A customer needs support help. What do you give them?
A. Your personal email
B. The Get Support ticket form, with no email address or phone number
C. A phone number for the Business Owner
D. A promise of a refund

**11.** What should you tell a customer about their public company profile?
A. It is hidden from everyone but agencies
B. It can be hidden whenever they like
C. It shows their scoring and matching fields
D. It is public, so include only what they are happy for anyone to read

**12.** How many seats does the Team plan include, and what does an extra seat cost?
A. 1 seat, $149
B. 3 seats, $199
C. 2 seats, $99 per month
D. 5 seats, $99 per month

> **AUTHOR'S NOTE (remove before publishing):** Course-end answer key: 1 B, 2 D, 3 A, 4 C, 5 B, 6 A, 7 D, 8 C, 9 A, 10 B, 11 D, 12 C. Three answers per letter. Q4 check: 55 falls in the 41 to 70 band, Possible fit.

---

## Sources

- Procurely Manual: customer/09-assistant-and-support; customer/10-settings-team-billing; customer/11-emails-notifications-public-pages (written 2026-11-30 from the code; the manual's rule is that the code wins when they disagree).
- Plan table in U4.4 is a summary of the earlier modules' sources (Procurely Manual 00-foundations, customer/01 to 08).

---

> **AUTHOR'S NOTE (remove before publishing): items for the CLI pass and the Business Owner**
>
> 1. **Manual inconsistency:** the proposals chapter quotes the fee email subject with an em dash and the emails chapter writes it with a comma. The lesson does not quote the subject. Confirm the real subject in the app if a quotation is wanted.
> 2. **[confirm in the app] items kept neutral:** whether existing pipeline entries are removed after a downgrade (lesson says do not promise either way); whether any staff screen changes a live subscription (lesson routes goodwill changes to the Business Owner); whether a company can hide its public profile (lesson says do not promise it).
> 3. **Content gate:** the manual's daily AI dollar caps, per-person hourly call limit and platform-wide ceiling are left out because the manual says not to quote them and they are leadership/operations detail. They belong in the platform administration course. The superadmin Platform Tools are mentioned only as hidden from customers.
> 4. **Stale-prone facts:** plan prices and annual prices ($290, $1,490, $1,990, $990); seat range 2 to 50; the 48-hour reply promise; the 7-day high-priority rule; the 7 a.m. Eastern digest time; the 30-day portal link; promotion-code rules (Agent and Team yes, Scout no); the Free limit of 3. The 48-hour promise and promo rules should be rechecked before publishing.
> 5. **Staff wording of the 48-hour promise:** the manual says customers are told the team replies "in under 48 hours of receiving it." The lesson repeats that as what customers are told rather than as a staff guarantee; the course should not turn it into a service commitment without management's decision.
> 6. **Plan table in U4.4:** it is a consolidation of facts from Modules 1 to 3 and is the most likely thing to go stale. Consider generating it from the plan data in the product rather than hard-coding it in the lesson.
> 7. **Customer-onboarding derivative:** this course is written for staff. A shorter customer-facing onboarding version would be a separate derivative, as agreed.
> 8. **Practice tasks assume labelled test accounts with cleanup:** asking the Assistant five questions on a test account, and inviting a member and a viewer to a test Team organization to try forbidden actions. The invite exercise sends real emails, so it needs test inboxes. Training-account setup is still open.
> 9. **Follow-up needed after 7 December 2026:** the staff two-factor requirement is not in this course, but the Admin Course lesson that mentions it needs a refresh after that date.
