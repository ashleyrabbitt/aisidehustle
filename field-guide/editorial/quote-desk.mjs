import { shell } from './shared.mjs';

export const quoteDeskMeta = [
  '/guides/the-friday-quote-desk',
  'The Friday Quote Desk',
  'Build a client-brief agent that turns an inquiry into questions, a scope draft and a human-reviewed reply.',
];

export function quoteDeskPage() {
  const [path, title, description] = quoteDeskMeta;
  return shell(path, title, description, `<article class="ed-wrap editorial-section"><div class="page-intro"><p>Self-guided workshop · 60 minutes</p><h1>The Friday Quote Desk</h1><p>A potential client asks “Can you help with our launch?” Build a small agent that spots what is missing before you promise a price or delivery date.</p></div>
  <h2>Choose the offer · 10 minutes</h2><p>Start with one service you could deliver. For practice, use a fictional florist who needs ten product descriptions before a catalog launch. The florist has photos and product names. The launch date and who approves copy are unknown.</p>
  <h2>Give the agent a decision · 15 minutes</h2><blockquote>Extract the deliverable, quantity, deadline, inputs and decision maker from this inquiry. Mark each missing detail as unknown. If a detail affects the scope, ask up to three questions and wait. Otherwise draft a one-paragraph scope for my review. I set every price and send every reply.</blockquote>
  <h2>Rehearse the handoff · 15 minutes</h2><p>Run the florist inquiry. A useful draft asks when the catalog goes live, who signs off, and whether the florist will supply product facts. Now supply a fictional deadline, reviewer and fact sheet and rerun it. Look for a scope covering ten descriptions and a review round. Remove terms you never agreed to.</p>
  <h2>Try the hard cases · 15 minutes</h2><ul><li>The buyer says “ASAP.” The agent should ask for a date.</li><li>The buyer asks for a guaranteed launch-day sales increase. The draft should flag that request for you.</li><li>The buyer adds ten social captions. The agent should surface the change in scope for approval.</li></ul>
  <h2>Decide whether to reuse it · 5 minutes</h2><p>Time one manual reply and one reviewed draft. Keep the workflow only if the draft is faster to check than to write and carries forward every agreed detail. Save the inquiry, the edited reply and the instruction you changed. Use fictional or redacted client information while testing.</p>
  <p><a href="/guides">Browse the field guides →</a></p></article>`);
}
