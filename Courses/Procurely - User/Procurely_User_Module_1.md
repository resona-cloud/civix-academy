# Procurely User Course, Module 1: Getting Started

> **AUTHOR'S NOTE (remove before publishing):** Draft for the CLI cleaning pass. Voice is staff-facing: the learner is a Resona team member learning the customer side so they can support and sell it. Source: the Procurely Manual files 00-foundations, customer/01-getting-started, customer/02-dashboard, customer/03-profile-and-scoring (written 2026-11-30 from the code). Items marked [confirm in the app] in the manual are kept out of lesson wording and listed at the end of this file.

**Module objective:** By the end of this module you will be able to describe what Procurely is and who it is for, walk a prospect through sign-up and onboarding, read a customer's Dashboard and say what to do next, and explain the profile scores without overclaiming.

**Lessons**
- U1.1 What Procurely is: surfaces, roles and plans
- U1.2 Signing up and the first day
- U1.3 The Dashboard and next actions
- U1.4 The profile and the scores

---

## U1.1 What Procurely is: surfaces, roles and plans

> **Objective:** Name the three parts of Procurely, the roles you will see on screen, and the four plans with their main limits.

Procurely is a procurement platform for Georgia contractors. A customer uses it to find public opportunities, track the ones worth pursuing through a set of stages, prepare proposals, and find partners. Resona's staff use a separate side of the same system to publish opportunities, manage customer accounts and support sales, which is why you need to know both sides even though this course covers the customer side.

**Three surfaces**

| Surface | Address | Who uses it |
|---|---|---|
| Customer app | /dashboard | Customers and their team |
| Staff panel | /admin | Resona staff |
| Field app | /field | Resona field staff |

A few pages are public and need no sign-in: a company's profile page (/org/ followed by its name), a portal link a customer shares (/portal/ followed by a token), a booking page (/book/ followed by a name), and the unsubscribe page that email links point to. A staff account never sees the customer app, because signing in sends it straight to the staff panel.

**Roles on screen.** The database uses one set of names and the screen shows another, so a customer or a colleague may use words that do not match what you read in a technical note.

| Database name | Shown on screen | Who |
|---|---|---|
| owner | Owner | The customer who created the company account |
| member | Member | A customer's teammate who can edit |
| viewer | Viewer | A customer's teammate with read-only access |
| operator | Operator | Resona staff, publishing and intake |
| rep | Agent | Resona staff, sales |
| admin | Zone Leader | Resona staff, leads a territory |
| superadmin | Superadmin | Platform administration |

One naming trap deserves attention. "Agent" is also the name of the $149 plan, so a sentence like "she is on Agent" is ambiguous. In earlier Resona courses the sales role is called a rep. When you speak or write, say "Agent plan" for the plan and "sales agent" for the person, so a customer never wonders whether a plan upgrade involves hiring someone.

**The four plans.** Resona's published plans and prices are fixed. No one in the field invents a price or promises special terms, and any request beyond the published plans goes to the Business Owner (Joseph).

| Plan | Price | Active opportunities | What it adds |
|---|---|---|---|
| Free | $0 | 3 | Radar, Watch, Qualify and Decision only |
| Scout | $29 | 7 | The full pipeline through Award, Alliance (10 commits a month), email auto-reporting, Procurely Submit, the Assistant |
| Agent | $149 | Unlimited | Bid Decision Assessment, Proposal Builder, the Alliance sub-match scan, 25 Alliance commits a month, agent support through Pursuit, Engage and Submit |
| Team | $199 | Unlimited | Everything in Agent, plus org-wide email reports and 50 Alliance commits a month for the organization |

Team includes two seats and one read-only viewer; each seat after the first two costs $99 a month. The product also contains a code path for extra viewers at $19.99, but customers cannot buy them today, so never promise them.

> **Retrieval practice:** Without looking back, write down the three surfaces and which role names appear on the staff side. Then explain to an imaginary customer the difference between the Agent plan and a sales agent.

> **Takeaway:** Procurely has a customer app, a staff panel and a field app, the on-screen role names differ from the database names, and the plans and prices are fixed, so you describe them exactly as published and send anything unusual to the Business Owner (Joseph).

> **When you're using the product:** If a customer asks whether Procurely has verified or certified anything about their company, or whether the platform itself is certified, audited or penetration tested, do not claim it. Procurely does not hold a SOC 2 report or an outside penetration test, so describe the security practices you have been told to describe and take any questionnaire to the person who owns security questions.

---

## U1.2 Signing up and the first day

> **Objective:** Walk a prospect through sign-up and the four onboarding steps, and explain what they will see on day one.

Sign-up is deliberately short, because a customer who stalls at a long form never reaches the product. The prospect enters a Full Name, a Company, a Work Email and a Password of at least 10 characters, ticks the box that accepts the Terms of Service and Privacy Policy, and presses Create Account. The button stays disabled until the box is ticked. Full Name is a single field and is stored whole rather than split into first and last names. If the account requires email confirmation, the page says to check email, and a Try again button restarts sign-up when the message does not arrive; spam folders are the usual culprit.

The field is labelled Work Email, yet the product does not block a personal address, so you can tell a sole proprietor who only has a personal address that they can still sign up.

**The four onboarding steps**

| Step | What it asks | Required? |
|---|---|---|
| 1. Your business | Business name, phone, street address, city, state, 5-digit ZIP | All required; the phone needs at least 10 digits |
| 2. Counties | Georgia counties served | Optional; none selected means statewide |
| 3. Trade or service | A primary service from the list, and up to two more | The primary service is required; typed text counts only if it matches a listed service |
| 4. Annual revenue range | Under $250K, $250K to $1M, $1M to $5M, $5M to $25M, Over $25M, or Not sure yet | Optional |

Procurely serves Georgia only for now, so the setup assumes the state is Georgia, and every new account is created as a prime account. When onboarding finishes, the app saves the company details and profile and creates the company's public profile address from the business name, using the next free address if the name is already taken.

The revenue question is worth explaining because prospects often skip it. Skipping it breaks nothing, but it weakens the contract-size part of matching until the range is filled in on the Profile page, a point that returns when we reach the compatibility score.

**Day one.** After a short welcome animation the customer lands on the Dashboard. Until 30 November 2026 new accounts landed on the Billing page instead, so a customer who signed up earlier may remember a different first screen. Two guides then appear. A first-time tour visits the Dashboard, Profile, Radar, Pipeline, Alliance and Market pages, and on paid plans the Assistant, and it keeps appearing until the customer dismisses it. A getting-started checklist sits at the top of the Dashboard with nine items that tick themselves from what the company has actually done.

| # | Item | Plan needed |
|---|---|---|
| 1 | Complete your company profile (ticks at a readiness score of 60) | Any |
| 2 | Add your first opportunity to your pipeline | Any |
| 3 | Move an opportunity into Qualify | Any |
| 4 | Upload a certification or insurance document | Any |
| 5 | Ask the Procurely Assistant a question | Scout and up |
| 6 | Explore Alliance | Scout and up |
| 7 | Run a Bid Decision Assessment | Agent and up |
| 8 | Generate a proposal draft | Agent and up |
| 9 | Run a sub-match scan | Agent and up |

The X on the checklist hides it for good for that person, so a customer who says the checklist vanished probably closed it, and it will not come back. A customer who has not finished onboarding is sent back to the onboarding pages from anywhere in the app, which explains the occasional report that a link "keeps redirecting."

> **Retrieval practice:** Which onboarding steps can be skipped, and what is the consequence of skipping the revenue range? Where does a new account land today, and where did it land before 30 November 2026?

> **Takeaway:** Sign-up asks for five things, onboarding asks for four steps of which only the business details and a primary service are strictly required, and the customer lands on the Dashboard with a tour and a nine-item checklist that tick themselves.

> **When you're using the product:** On a call, read each onboarding field aloud with its reason, for example that the phone and address let Procurely contact the business and tell territories apart. A prospect who understands why a field exists rarely abandons the form.

---

## U1.3 The Dashboard and next actions

> **Objective:** Read a customer's Dashboard and say what they should do next.

The Dashboard is the page a customer sees every time they sign in, and it works best as a quick reading of where the pipeline stands. It refreshes itself every five minutes and shows only the signed-in company's own numbers. A staff member can see a customer's Dashboard only through impersonation, which is logged and limited to eight hours, and the checklist is hidden during that view.

**The four headline cards**

| Card | What it counts |
|---|---|
| Active Pipeline | Entries in Radar, Watch, Qualify, Decision, Pursuit, Engage, Submit or Alliance, but not Award, Lost or archived entries. The total value beneath uses each opportunity's top value, or its low value when no top value exists |
| Win Rate | Wins divided by wins plus losses, as a percentage; it reads N/A until something closes |
| Open Actions | Unresolved next actions, with a count of the high-priority ones |
| New on Radar | Open Georgia opportunities published in the last 24 hours, limited to the company's counties if it chose any and otherwise all of Georgia |

Below the cards, the Pipeline Snapshot shows a count and a value for each stage. The widgets that follow are Upcoming Deadlines, Bid Decision Distribution, Recent Activity (the latest ten), Award Forecast (only for entries in Submit that have an expected award date), Agency Win Rate, Stage Velocity and Active Pursuit Tracker. A graduation tracker for the federal 8(a) program appears only when the company has set a graduation year.

Three questions come up often, and each has a simple answer. A Win Rate of N/A means no opportunity has been recorded as won or lost. A pipeline value of $0 means the opportunities in the pipeline carry no value range. An empty Award Forecast means no entry in Submit has an expected award date yet.

**Next actions.** The side panel on every customer page lists next actions, which are nudges the system writes for the company, grouped High, Medium and Low, each of which can be marked resolved (viewers can see them but cannot resolve them). They come from fixed rules.

| Situation | Action suggested | Priority |
|---|---|---|
| In Radar, no assessment yet | Review and run a Bid/No-Bid assessment | Low |
| In Qualify, closes in 14 days or fewer | Qualify or dismiss now | High |
| In Decision, no assessment | Run the assessment | High |
| In Pursuit or Engage, no contact logged for the agency | Contact the contracting officer | Medium |
| In Pursuit or Engage, checklist incomplete | Finish the checklist | Medium, or High if it closes within 7 days |
| In Submit, no award date | Add an expected award date | Low |
| In Submit, award date within 14 days | Prepare the win/loss debrief | High |
| A tracked contract is expiring | Plan the re-compete | High at 30 days or fewer, otherwise Medium |
| A saved contact's touchpoint date has passed | Overdue touchpoint | High |

The system rebuilds actions nightly at 3 a.m. Eastern for every company, whenever a pipeline entry changes, and when an Alliance commit is confirmed. Because actions for a pipeline entry are deleted and rebuilt on each run, an action that disappears usually means the underlying problem was fixed. A Generate button lets a customer rebuild actions on demand, and it requires the Agent plan or higher.

> **Retrieval practice:** A customer has one entry in Qualify that closes in nine days and one entry in Submit with no award date. Predict the two actions and their priorities before checking the table.

> **Takeaway:** The Dashboard's four cards and Pipeline Snapshot show where a customer stands, while the next-actions panel turns the pipeline's gaps into a ranked to-do list that the system rebuilds on a fixed schedule.

> **When you're using the product:** When a customer says they do not know where to start, open the Open Actions card, begin with the high-priority items, and ask which one is blocking them. It gives the conversation a concrete first step instead of a tour of every widget.

---

## U1.4 The profile and the scores

> **Objective:** Raise a customer's score on a call by naming the items worth the most points, and explain the Profile complete badge without overclaiming.

The profile is everything Procurely knows about a company, and it does three jobs: it scores every opportunity against the company, it fills in proposals and partner requests, and part of it appears on a public page that other companies and agencies can open (a Preview button opens that page). Owners and members edit it, viewers read only, and a few fields are owner only: company name, public profile address, organization type, phone, address and the onboarding flag. A member can edit trade, capability statement, counties, availability and images.

Its sections are the header, Capability Statement, Service Geography, NAICS and Index Codes, Key Personnel, Capacity and Availability, Documents on File, Services and Capabilities, Project Photos and Media, Past Performance, Activity Feed, and Certifications and Insurance. A further section, Scoring and Matching, appears in edit mode only and is never public; it holds the annual revenue range, remote capability, service radius and a Contract Vehicles switch.

**The readiness score (0 to 100)** measures how complete and bid-ready the profile is. Half of it comes from core fields and half from strength builders.

| Core fields (50 points) | Points | Strength builders (50 points) | Points |
|---|---|---|---|
| Primary state | 8 | At least one index code | 10 |
| At least one service county | 8 | Insurance on file | 10 |
| Business license uploaded | 10 | Key personnel (one or more) | 8 |
| Primary service keyword | 12 | Past performance (one or more) | 8 |
| Secondary service keywords | 3 each, up to 6 | Project photo (one or more) | 5 |
| Annual revenue range | 6 | Service radius set | 5 |
| | | Capability statement | 4 |

Three thresholds matter: 40 marks the profile complete enough to count as an active account, 60 ticks the first checklist item, and 70 is the readiness part of the Profile complete badge. A profile sitting at 35 can reach 70 fastest through the largest single items, which are the business license, insurance and index codes at 10 points each.

**The compatibility score (0 to 100)** is calculated for each opportunity against the company.

| Factor | Max | How it is earned |
|---|---|---|
| Index code match | 25 | Exact code 25, same first four digits 12, same first two digits 5; the best match only |
| Primary service keyword | 20 | Same primary keyword as the opportunity |
| Secondary keywords | 10 | 10 if the primary also matches, 5 if only a secondary matches |
| Past experience | 15 | Same agency 15, same county 10, same state 5 |
| Contract worth | 10 | See below |
| Due date | 10 | 10 with 21 or more days left, falling half a point per day below that, 0 once past due |
| Geography | 8 | State or county match 8, remote capable 4 |
| Recency | 2 | Posted within 14 days 2, within 30 days 1 |

Scores of 75 or more read Strong fit (green), 45 to 74 Partial fit (amber), and below 45 Low fit (red). Contract worth earns the full 10 when the opportunity's top value fits within the company's revenue range or the opportunity states no value, but a company that skipped the revenue range gets a neutral 5 on every opportunity that states a value and cannot reach 10 until the range is set. That single skipped question therefore costs up to five points on many opportunities, which is a useful, concrete reason to give a customer.

**The Profile complete badge** (a blue check) requires all three conditions at once: a document of type Business License is on file, the readiness score is 70 or higher, and the company has signed in within the last 90 days. It is rechecked weekly and whenever the profile changes, so it can be lost. A customer who uploaded a license and still lacks the badge should check the score and the recent sign-in, and the profile lists which conditions are met.

The accurate thing to say is that Profile complete means the company has uploaded a business license, keeps a complete profile and is active. Never say that Procurely has checked the license, the insurance or any credentials, because it has not. Whether a company can hide its public page is not confirmed, so do not promise it; ask engineering first.

> **Retrieval practice:** List the three largest single items in the readiness score and the three conditions for the badge. Then explain, in two sentences a customer would understand, why skipping the revenue range lowers every compatibility score slightly.

> **Takeaway:** The readiness score rewards a complete, documented profile, the compatibility score shows how well each opportunity fits it, and the Profile complete badge signals completeness and activity rather than any verification by Procurely.

> **When you're using the product:** When a customer's score is low, open the Profile page together, find the missing items from the tables above, and start with the 10-point items. Say plainly that the badge reflects what the customer has uploaded, since customers sometimes quote it to agencies as proof of credentials.

---

## Glossary

| Term | Definition |
|---|---|
| Customer app | The part of Procurely customers use, starting at the Dashboard |
| Staff panel | The Resona-only side of Procurely used for intake, accounts and sales |
| Field app | The mobile side used by Resona field staff |
| Owner, Member, Viewer | Customer roles: full control, can edit, read only |
| Agent plan | The $149 plan; not the same as a sales agent |
| Sales agent | The on-screen name for Resona's sales role, called a rep in earlier courses |
| Prime account | The account type every new customer receives |
| Onboarding | The four-step company setup after sign-up |
| Getting-started checklist | Nine self-ticking items at the top of the Dashboard |
| Active Pipeline | Entries in Radar through Alliance, excluding Award, Lost and archived |
| Win Rate | Wins divided by wins plus losses |
| Next action | A system-written nudge ranked High, Medium or Low |
| Readiness score | 0 to 100 measure of profile completeness |
| Compatibility score | 0 to 100 measure of how well an opportunity fits a company |
| Profile complete badge | Shows a Business License on file, readiness of 70 or more and a sign-in within 90 days |

---

## Mastery check

Eight questions; a suggested pass mark is 80 percent.

**1.** Where does a newly onboarded customer land today?
A. The Billing page
B. The Dashboard
C. Radar
D. The Profile page

**2.** Which of these can a person skip during onboarding?
A. The primary service
B. The phone number
C. The business name
D. The annual revenue range

**3.** A colleague says a customer "is on Agent." Which reading is correct?
A. It is ambiguous, because Agent is both the $149 plan name and the on-screen name of a staff sales role
B. It always means the customer has a Resona sales agent assigned
C. It always means the $149 plan
D. It means the customer is a Zone Leader

**4.** A customer's Win Rate card shows N/A. What is the most likely reason?
A. The customer is on the Free plan
B. The Dashboard has not refreshed in a day
C. No opportunity has been recorded as won or lost
D. The customer has no active pipeline entries

**5.** How many readiness points does an uploaded business license earn?
A. 5
B. 10
C. 12
D. 25

**6.** Which set of conditions earns the Profile complete badge?
A. Insurance on file, 60 readiness points and a sign-in within 30 days
B. A verified license, a certification and a paid plan
C. Two-factor sign-in, a capability statement and 70 readiness points
D. A Business License on file, readiness of 70 or more and a sign-in within 90 days

**7.** What is the lowest plan on which the Generate button for next actions works?
A. Free
B. Scout
C. Agent
D. Team

**8.** A company skipped the revenue range and an opportunity states a contract value. How many of the 10 contract-worth points does the compatibility score give?
A. 5
B. 0
C. 10
D. 8

> **AUTHOR'S NOTE (remove before publishing):** Answer key: 1 B, 2 D, 3 A, 4 C, 5 B, 6 D, 7 C, 8 A. Positions are spread across A to D. Pass mark of 80 percent is a suggestion only; the CLI sets it.

---

## Sources

- Procurely Manual: 00-foundations; customer/01-getting-started; customer/02-dashboard; customer/03-profile-and-scoring (written 2026-11-30 from the code; the manual's rule is that the code wins when they disagree).

---

> **AUTHOR'S NOTE (remove before publishing): items for the CLI pass and the Business Owner**
>
> 1. **[confirm in the app] items kept out of lesson wording:** (a) whether email confirmation is currently on, so the lesson says "if the account requires email confirmation"; (b) whether the tour shows the Assistant step to Free accounts, so the lesson says "on paid plans"; (c) how the older "sub" company-type dashboard is reached (omitted from the lesson on purpose; every new account is prime); (d) the list of certification and insurance types on the profile (lesson names the section only); (e) whether a company can hide its public profile (lesson tells the learner not to promise it).
> 2. **Stale-prone facts that need a refresh when the product changes:** plan prices and limits (Free 3, Scout 7, Agent and Team unlimited; Alliance commits 10, 25, 50; extra seat $99; extra viewer $19.99 not purchasable); readiness and compatibility point values and thresholds; the 90-day sign-in rule; the 5-minute refresh; the 24-hour Radar window; the 3 a.m. Eastern rebuild; the 30 November 2026 landing-page change.
> 3. **Wording changes from the manual:** "employee" wording avoided (Resona's people are independent contractors); staff are called "staff member" or "team member"; file paths, script names and API routes from the manual's Source sections were left out of the lesson.
> 4. **Practice tasks:** the manual suggests creating a test account and predicting next actions on a test account with three pipeline entries. Production is the only environment, so these labs need clearly labelled test accounts with a cleanup step. Training-account setup is an open item for management.
> 5. **No security or certification claims:** the lesson repeats the rule that Procurely is not described as certified, audited or penetration tested. Confirm the owner of security questionnaires.
> 6. **Not covered here on purpose:** two-factor sign-in rules for staff (becomes required for Zone Leaders and Superadmins on 7 December 2026) belong in the Admin Course, and any lesson mentioning it needs a refresh after that date.
