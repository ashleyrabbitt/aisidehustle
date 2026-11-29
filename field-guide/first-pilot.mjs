const sample = '/studio-assets/workshop-listing-practice.pdf';

export const pilotPath = '/field-guide/first-paid-pilot';
export const lessonPath = '/field-guide/workshop-listing-practice';
export const pilotMeta = [
  [pilotPath, 'First Paid Pilot Kit', 'Practice selling one small AI-assisted service, agreeing on its scope and getting a buyer’s decision on the finished work.'],
  [lessonPath, 'Would you send this workshop listing?', 'Check two fictional sources, correct the room and decide what to ask the organizer before handing over the listing.']
];

export function pilotPage() {
  return `<div class="guide-intro"><div class="wrap"><a class="back" href="/field-guide/test-your-offer">← Test your offer</a>
  <h1>Run your first paid pilot</h1><p>Pick one piece of work you can already judge. Agree on what “finished” looks like before you promise it to a buyer.</p></div></div>
  <div class="wrap reading"><h2>Start with a small service</h2>
  <p>A local organizer has the facts for a workshop but needs a listing. A shop owner has approved policies but needs five FAQ answers. An instructor has a lesson outline but needs a recap and practice questions. Pick the example where you could catch a plausible mistake yourself.</p>
  <h2>Try the organizer’s brief</h2><p>A correction arrives after the event brief. The organizer wants a publishable listing, but one essential detail is missing. Write three sentences and decide whether the listing is ready to hand over.</p>
  <p><a class="button dark" href="${lessonPath}">Work through the example →</a></p>
  <p><a href="${sample}" data-action="sample_download">Get the one-page practice sheet (PDF)</a>. The site asks for email access.</p>
  <h2>Inside the First Paid Pilot Kit</h2><ul>
  <li><strong>First-Paid-Pilot-Guide.pdf</strong> — five printable pages covering the quick start, three service boundaries, a sample, buyer conversation and delivery decision.</li>
  <li><strong>First-Paid-Pilot-Guide.docx</strong> — the same guide in editable Word format.</li>
  <li><strong>Pilot-brief-and-acceptance.docx</strong> — one reusable page for inputs, review authority, price, revisions, delivery, acceptance and payment.</li></ul>
  <p>The full edition is packaged as a ZIP. Open the documents in Word or LibreOffice Writer and the print guide in a PDF reader. The free exercise is available above. Paid ordering is pending.</p>
  <h2>Bring an offer you already have</h2><p>Use the <a href="/tools/first-offer">free first-offer builder</a> if you need to put the idea into words. If you worked through the <a href="https://startupcoach.cc/coaching.html">StartupCoach First Offer Sprint</a>, bring the scoped offer you developed there. Begin the pilot by naming the person who can approve the finished work.</p></div>`;
}

export function pilotLesson() {
  return `<div class="guide-intro"><div class="wrap"><a class="back" href="${pilotPath}">← First Paid Pilot Kit</a><h1>Would you send this workshop listing?</h1><p>A source-checking exercise for a freelancer preparing an organizer’s first draft. All people, details and messages in this exercise are fictional.</p></div></div>
  <article class="wrap reading"><h2>Read the two messages</h2>
  <p><strong>Organizer’s brief, version 1.</strong> Paper Lantern Studio will teach participants to make a paper lantern. June 12, 6–7 p.m., Room B, Cedar Hall. Admission is $18 per person including materials. Reserve by emailing the studio.</p>
  <p><strong>Organizer’s correction.</strong> “Please change Room B to Room C. All other confirmed details stand.” A volunteer also calls the venue wheelchair accessible. The organizer has yet to verify that detail.</p>
  <h2>Make the handoff decision</h2>
  <p>Draft the listing in three sentences. Underline each fact you can trace to the brief. Circle anything that depends on a correction or needs a reply. Could a reader use your copy to reserve a place right now?</p>
  <details><summary>Compare your draft with a worked answer</summary><p>“Make a paper lantern on June 12, 6–7 p.m., in Room C at Cedar Hall. The workshop is $18 per person, including materials. To reserve, email the studio at [organizer to confirm address].”</p>
  <p>The organizer’s correction controls the room. The original brief supports the time, venue, price and materials. Both sources leave the address blank. Return the draft for that one input and keep the placeholder out of public copy. Ask for verified accessibility wording if the organizer wants it included.</p></details>
  <h2>Write the message that moves the job forward</h2><p>“I’ve changed the room to C in version 1. Which public email address should readers use to reserve? Once you confirm it, I’ll send version 2 for your approval.”</p>
  <p>When the organizer approves a specific version, record the date and their exact decision. Record payment separately when you have evidence it arrived. A request for social captions or ticket setup needs its own scope.</p>
  <p><a class="button dark" href="${sample}" data-action="sample_download">Get the practice PDF →</a></p><p><a href="${pilotPath}">See the editable brief and full kit contents</a></p></article>`;
}
