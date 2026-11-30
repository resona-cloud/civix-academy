-- Resona Foundations, Module 3 (Ownership & Autonomy, Communication Norms):
-- raise the register from casual to professional. Text-only: no ids, option ids or
-- correct answers change, so existing activity attempts stay valid.

update content_blocks set content = jsonb_set(content, '{body}', to_jsonb(array[
  'Resona is a founder-led organization with a fluid structure, so ownership is not assigned by title. The working assumption is that if a piece of work is yours, you run it. Owning work means seeing it through to completion, not only starting it. Ownership is recorded in Monday, where work is assigned, tracked and moved forward.',
  'Ownership comes with the responsibilities of your role. Every contribution matters to Resona''s success, and you are accountable for the work you own.'
])) where id = 'de181554-cd1e-43c1-b13d-28fbb0a75fde';

update content_blocks set content = jsonb_set(content, '{body}', to_jsonb('Ownership means more than waiting for direction. You are responsible for the work you hold, and for keeping its status visible to everyone else in Monday.'::text))
 where id = '29ff9d09-81e9-4848-8853-47e83d5796e7';

update content_blocks set content = jsonb_set(jsonb_set(content,
  '{question,prompt}', to_jsonb('How does ownership stay visible across Resona''s small, fluid team?'::text)),
  '{question,options,2,label}', to_jsonb('It is not tracked, because everyone is expected to know'::text))
 where id = 'bcdea9f9-29b9-4bfc-8248-669413464bca';

update content_blocks set content = jsonb_set(content, '{body}', to_jsonb('Ownership means running the work that is yours and keeping its status current in Monday. Do not wait to be told what to do, and do not let your work go quiet.'::text))
 where id = '06158351-4c80-41ae-a635-b5b0138ab71e';

update content_blocks set content = jsonb_set(jsonb_set(content,
  '{question,prompt}', to_jsonb('Where is ownership of work tracked at Resona?'::text)),
  '{question,options,3,label}', to_jsonb('It is informal and not tracked'::text))
 where id = '8de9a10a-e093-48c0-8b9b-62e618398f5d';

update content_blocks set content = jsonb_set(content, '{body}', to_jsonb(array[
  'Communication at Resona is direct. Give feedback and raise disagreement plainly, and do not soften it into vague suggestions. Direct does not mean careless. Slack is where most day-to-day communication happens. It is a working channel for ideas and execution, not for layered approval chains.',
  'Be clear and honest, and keep the tone professional and respectful. A relaxed setting is not a reason to be imprecise, dismissive or flippant. You can disagree openly with a colleague and keep the exchange constructive.'
])) where id = '82f01368-9818-4292-a682-b6af208268fc';

update content_blocks set content = jsonb_set(content, '{body}', to_jsonb('Directness is about clarity, not tone. A casual channel does not lower the standard. What you write should still be clear, accurate and respectful.'::text))
 where id = '3c8c8621-1685-4d26-ada1-51185fbb9037';

update content_blocks set content = jsonb_set(jsonb_set(content,
  '{question,options,2,label}', to_jsonb('Direct in content, professional in tone'::text)),
  '{question,explanation}', to_jsonb('Resona''s style is direct in content and professional in tone, including in channels like Slack.'::text))
 where id = 'd2b801a5-4b11-4a19-b585-e5878572f882';

update content_blocks set content = jsonb_set(content, '{body}', to_jsonb('Say what you think plainly and professionally. Being direct and being professional work together.'::text))
 where id = '91a105e5-7594-4157-aded-0c84ccc59065';

update content_blocks set content = jsonb_set(jsonb_set(content,
  '{question,options,2,label}', to_jsonb('Say it directly and professionally'::text)),
  '{question,explanation}', to_jsonb('The expected response is to say it directly and professionally.'::text))
 where id = '11969d8b-a3ec-468c-802b-86c30f84c94e';

-- Module 3 check
update content_blocks set content = jsonb_set(jsonb_set(jsonb_set(content,
  '{question,prompt}', to_jsonb('How is Slack used at Resona?'::text)),
  '{question,options,3,label}', to_jsonb('As a working channel for ideas and execution, not rigid approval chains'::text)),
  '{question,explanation}', to_jsonb('Slack is a working channel focused on ideas and execution, not rigid approval chains. Professional standards still apply.'::text))
 where id = 'd6812858-1a50-49e6-be7f-1b0767e13a07';

-- Exam / quick review questions
update assessment_questions set
  data = jsonb_set(data, '{options,1,label}', to_jsonb('Direct in content, professional in tone'::text)),
  explanation = 'Direct in content, professional in tone.'
 where id = '8ebcacf3-f7be-4230-9872-6c5b48fd4a6f';

update assessment_questions set
  data = jsonb_set(data, '{options,1,label}', to_jsonb('It is informal and not tracked'::text))
 where id = '64ea0574-881c-40a1-ac02-fb35e0df2457';

-- Glossary
update glossary_terms set definition = 'A style of speaking that is clear and honest in content and professional in tone. Directness does not require formality, and it does not excuse carelessness.'
 where id = '201165ee-21f3-4886-b45b-90809cfba9af';
update glossary_terms set definition = 'Running the work that is yours to completion and keeping its status current in Monday, without waiting to be told.'
 where id = '9fefa4c4-4e4c-4612-8c6e-b97a335ca88a';
