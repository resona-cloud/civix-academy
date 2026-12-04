begin;

-- First Fieldbook articles, condensed from the revised Procurement Foundations
-- and Sales Essentials modules. Seeded as DRAFT: only admins can see them until
-- each is reviewed and published from the Fieldbook. Safe to re-run.

with article as (
  insert into public.fieldbook_articles (slug, title, summary, category, tags, status)
  values ('procurement-cycle', 'The procurement cycle at a glance', 'The five universal stages, the seven public-sector stages, and what to listen for in each phase.', 'Procurement', array['procurement', 'lifecycle', 'public sector'], 'draft')
  on conflict (slug) do nothing
  returning id
)
insert into public.content_blocks (fieldbook_article_id, block_type, position, content)
select article.id, b.block_type::public.content_block_type, b.position, b.content::jsonb
from article, (values
    (1, 'rich_text', '{"heading": "Five universal stages", "body": ["1. Identify the need: someone defines what is needed, how much, by when, and roughly what it should cost. Weak definitions here cause most of the problems that appear later.", "2. Source and compare: the buyer finds possible suppliers and gathers prices or proposals, from a quick phone call to a formal competition.", "3. Award and contract: the buyer selects a supplier and formalizes the deal through a purchase order, a contract, or both.", "4. Deliver and receive: the supplier provides the goods or services, and the buyer checks that they match what was agreed.", "5. Pay and close out: the supplier invoices, the buyer pays, records are kept, and leftover issues are settled."]}'),
    (2, 'rich_text', '{"heading": "Seven public-sector stages", "body": ["Public buyers split the same journey into requirement, planning and budget, solicitation, evaluation, award, contract administration, and closeout, because each step needs its own documentation and approval.", "Pre-solicitation (requirement, planning and budget): the buyer decides what it needs and whether it can pay for it. Most of a procurement''s success is decided here, usually before suppliers see anything.", "Solicitation to award: suppliers are invited and compared against the published criteria, and one is selected. The buyer cannot change the standard after responses arrive.", "Post-award: delivery, oversight, formal changes, invoices, closeout, and record retention. How a supplier performs here shapes future purchases."]}'),
    (3, 'callout', '{"title": "When you''re talking to a buyer", "body": "\"Where are you in the process?\" is a natural opening question. During an open solicitation, follow the buyer''s communication rules strictly, because contact outside the designated channel can disqualify a supplier or taint the process.", "tone": "success"}'),
    (4, 'callout', '{"title": "Varies by jurisdiction", "body": "Names and number of stages, approval steps, and rules for communication, debriefs, and protests differ by entity. Check the buyer''s own rules.", "tone": "warning"}')
) as b(position, block_type, content);

with article as (
  insert into public.fieldbook_articles (slug, title, summary, category, tags, status)
  values ('solicitation-types', 'Solicitation types and award methods', 'What RFI, RFQ, IFB/ITB, and RFP usually mean, and how price-based and value-based awards differ.', 'Procurement', array['solicitation', 'rfp', 'rfq', 'bids'], 'draft')
  on conflict (slug) do nothing
  returning id
)
insert into public.content_blocks (fieldbook_article_id, block_type, position, content)
select article.id, b.block_type::public.content_block_type, b.position, b.content::jsonb
from article, (values
    (1, 'rich_text', '{"heading": "The common documents", "body": ["RFI (Request for Information): gathers information about the market or options. It does not buy anything.", "RFQ (Request for Quotation): clearly defined needs where price is the main difference; often faster and lighter.", "IFB / ITB (Invitation for Bid / to Bid): tightly defined specifications; award typically goes to the lowest responsive and responsible bidder.", "RFP (Request for Proposal): needs where experience, approach, or service levels matter alongside cost."]}'),
    (2, 'rich_text', '{"heading": "Responsive and responsible", "body": ["A bid is responsive when it followed the instructions and met the requirements. A bidder is responsible when it is capable of performing the work. A low bid that fails either test can be rejected."]}'),
    (3, 'rich_text', '{"heading": "Price-based or value-based", "body": ["Price-based methods (IFB/ITB, RFQ) fit precise specifications, and award goes to the lowest price among those who qualify. Value-based methods (RFP) fit complex needs, and award follows published criteria that weigh price with other factors.", "The choice usually depends on complexity and how much quality matters, not simply on dollar size. Dollar thresholds decide how formal the process must be, which is a separate question."]}'),
    (4, 'callout', '{"title": "Check the document, not the title", "body": "RFQ can also mean Request for Qualifications, a practice drawn here from one state (North Carolina). Which type a buyer may use is usually set by state law or local policy, and grant funding adds its own requirements.", "tone": "warning"}')
) as b(position, block_type, content);

with article as (
  insert into public.fieldbook_articles (slug, title, summary, category, tags, status)
  values ('contract-types', 'Contract types and purchasing vehicles', 'Who carries cost risk under each pricing structure, and how agreements competed once are used many times.', 'Procurement', array['contracts', 'pricing risk', 'idiq', 'cooperative'], 'draft')
  on conflict (slug) do nothing
  returning id
)
insert into public.content_blocks (fieldbook_article_id, block_type, position, content)
select article.id, b.block_type::public.content_block_type, b.position, b.content::jsonb
from article, (values
    (1, 'rich_text', '{"heading": "Who carries cost risk", "body": ["Fixed price: one agreed price for defined work. The supplier carries the risk.", "Fixed price with incentives: a target price with adjustments, often with a ceiling. The risk is shared.", "Time and materials: set hourly rates plus materials, usually up to a limit. Mostly the buyer''s risk.", "Cost-reimbursement: allowed costs plus a fee, usually up to an estimate. Mostly the buyer''s risk; more common in federal and specialized work.", "Unit price: a set price per unit, with the total depending on quantity ordered."]}'),
    (2, 'rich_text', '{"heading": "Purchasing vehicles", "body": ["A purchasing vehicle lets a buyer make repeated purchases without a full competition each time: master or price agreements, on-call contracts, indefinite-quantity contracts, blanket purchase agreements, and cooperative contracts competed by another entity.", "In the federal model, an indefinite-quantity contract covers goods or services within stated limits over a fixed period, with a minimum guarantee and orders placed as needs arise. It may be a single award or a multiple award where holders compete for each order.", "Winning a vehicle often means getting on a list, not receiving guaranteed work."]}'),
    (3, 'callout', '{"title": "Verify before relying", "body": "The time-and-materials, unit-price, and blanket purchase agreement descriptions are standard definitions that have not been checked against a primary source. Some entities restrict certain contract types.", "tone": "warning"}')
) as b(position, block_type, content);

with article as (
  insert into public.fieldbook_articles (slug, title, summary, category, tags, status)
  values ('opening-and-signals', 'Opening a conversation and reading signals', 'A short opener that asks permission, and how to respond to interest, hesitation, and a soft no.', 'Sales conversations', array['opening', 'rapport', 'signals'], 'draft')
  on conflict (slug) do nothing
  returning id
)
insert into public.content_blocks (fieldbook_article_id, block_type, position, content)
select article.id, b.block_type::public.content_block_type, b.position, b.content::jsonb
from article, (values
    (1, 'rich_text', '{"heading": "The opener", "body": ["Name: \"Hi, I''m Jordan with Resona.\" Reason: one sentence on why you are reaching out. Why them (optional): one fact from your preparation. Permission and time: \"Do you have two minutes, or is there a better time?\"", "Say it aloud and time it. If it takes more than about twenty seconds, cut it. (Jordan is a fictional example.)", "If the answer is \"not now\", offer a better time or a short note, then do exactly what you offered."]}'),
    (2, 'rich_text', '{"heading": "Signals are clues", "body": ["Questions about details usually show interest: answer simply, then ask what matters most to them.", "Short answers and checking the time may mean they are rushed: offer to come back or give the one-minute version.", "Silence may mean they are thinking or lost: wait a few seconds, then ask what is on their mind.", "\"Send me some information\" or \"let me think about it\" with nothing more often means no. Ask once, kindly, and respect the answer."]}'),
    (3, 'callout', '{"title": "Check in out loud", "body": "\"Is this useful so far?\" or \"Would it help to pick this up another time?\" works better than guessing from body language.", "tone": "info"}')
) as b(position, block_type, content);

with article as (
  insert into public.fieldbook_articles (slug, title, summary, category, tags, status)
  values ('running-discovery', 'Running a discovery conversation', 'What to learn, how to ask, how to confirm you understood, and when to stop.', 'Sales conversations', array['discovery', 'questions', 'listening', 'fit'], 'draft')
  on conflict (slug) do nothing
  returning id
)
insert into public.content_blocks (fieldbook_article_id, block_type, position, content)
select article.id, b.block_type::public.content_block_type, b.position, b.content::jsonb
from article, (values
    (1, 'rich_text', '{"heading": "Six things to learn", "body": ["Situation: \"Walk me through how a typical week goes.\" Problem: \"What''s the most frustrating part of that?\" Impact: \"What does that cost you when it happens?\"", "Goal: \"If that were fixed, what would be different?\" Constraints: \"Is there anything that would make a change hard right now?\" Decision: \"Who else would weigh in?\""]}'),
    (2, 'rich_text', '{"heading": "How to ask", "body": ["Start open, probe to understand, then close to confirm. Ask one question at a time, and avoid leading or loaded questions.", "SPIN (situation, problem, implication, need-payoff) is a useful way to organize questions, not proven science. Its best-known source is the framework''s own training company and concerns high-value sales."]}'),
    (3, 'rich_text', '{"heading": "Confirm and decide", "body": ["Say it back: \"Let me make sure I have this right.\" Then give their situation, problem, and goal, and ask whether you got it right.", "Stop asking once you understand the problem they care about, what they want to change, whether this could fit, and who decides.", "If it is not a fit, say so kindly and clearly. If it fits but the timing is wrong, agree on a next step with a date."]}'),
    (4, 'callout', '{"title": "Keep it honest", "body": "Ask because you want to know. Implication questions must never exaggerate a problem to build pressure. Price is fixed, so it is not negotiated.", "tone": "warning"}')
) as b(position, block_type, content);

with article as (
  insert into public.fieldbook_articles (slug, title, summary, category, tags, status)
  values ('boundaries-and-records', 'Boundaries, escalation and customer records', 'The firm rules for customer conversations, when to escalate, and what to write down.', 'Resona rules', array['pricing', 'escalation', 'records', 'data'], 'draft')
  on conflict (slug) do nothing
  returning id
)
insert into public.content_blocks (fieldbook_article_id, block_type, position, content)
select article.id, b.block_type::public.content_block_type, b.position, b.content::jsonb
from article, (values
    (1, 'rich_text', '{"heading": "What you never do", "body": ["Do not overstate results, features, or savings that are not true and provable. Do not hide costs, terms, limits, or conditions. Do not pressure. Do not promise outcomes.", "Do not give legal, tax, financial, or accounting advice. Do not misuse what a customer tells you about their business.", "Do not negotiate, invent, or promise a different price. Offer the published subscription plans and any official promotions, and nothing else. Custom terms and any request outside the published plans go to the right person at Resona."]}'),
    (2, 'rich_text', '{"heading": "When to escalate", "body": ["Escalate when a customer asks for something outside what you can offer, when you cannot verify a claim, when a customer seems confused, upset, or vulnerable, when there is a legal, billing, or safety concern, or when you think you made a mistake.", "\"That''s a good question. Let me check and get back to you by Thursday.\" Then do exactly that."]}'),
    (3, 'rich_text', '{"heading": "Customer records", "body": ["Record who and when, what they care about, what you promised, the next step and date, contact permissions, and objections.", "Resona keeps customer information in the company database, non-sensitive only, and purges it after 365 days of no subscription.", "Do not record anything sensitive, such as financial account details, health information, or personal opinions about the person. Do not keep personal copies beyond what the company allows. If you are unsure, ask your leader."]}'),
    (4, 'callout', '{"title": "A good test", "body": "Write notes as if the customer might read them.", "tone": "info"}')
) as b(position, block_type, content);

commit;
