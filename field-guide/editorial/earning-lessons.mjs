function checklist(items) {
  return `<h2>Before you hand it over</h2><p>Use this checklist during the job. The ticks clear when you reload.</p>${items.map(x=>`<label><input type="checkbox">${x}</label>`).join('')}`;
}
export function lesson(i, prompt) {
  return `<div class="earn-lesson">${i===1?film(prompt):write(prompt)}</div>`;
}
function film(prompt) {
  return `<p>For a first sample, use a mug and a brewer you own. The picture above illustrates the setup. Film the actual product for the client so the clearance, color and shape are accurate.</p>
  <h2>1. Agree on one question</h2>
  <p>Ask a seller for one question that’s hard to answer with a still photo. Get the exact product variant and the claims they can verify. Agree on a vertical 20-second file, one caption file and one round of corrections. Confirm who supplies the item, who pays for shipping and whether they want paid advertising rights.</p>
  <h2>2. Shoot three clips in window light</h2>
  <p>Turn the phone upright. Brace it on a stand, clean the lens and mark the mug’s position with tape out of frame. Keep the machine off for this fit test. Record each angle for a few seconds longer than the planned cut.</p>
  <table class="earn-shots"><thead><tr><th scope="col">Time</th><th scope="col">Picture</th><th scope="col">Silent caption</th></tr></thead>
  <tbody><tr><th scope="row">0–3 s</th><td>Slide the mug onto the tray.</td><td>Will this mug fit?</td></tr>
  <tr><th scope="row">3–12 s</th><td>Show the rim and the spout together from the side.</td><td>Here’s the gap on my brewer.</td></tr>
  <tr><th scope="row">12–20 s</th><td>Show a ruler from the base to the rim, then measure the opening.</td><td>Check your tray-to-spout height.</td></tr></tbody></table>
  <h2>3. Ask AI to draft the captions</h2>${prompt}
  <p>Check the draft against the footage. Replace “Fits all espresso machines” with “Fits the brewer shown.” Fill in the real measurement and units after you check the ruler. If the markings are unreadable, reshoot.</p>
  <h2>4. Make a file the shop can use</h2>
  <p>Trim the clips to the times above in your phone or desktop editor. Keep captions away from the edges and the product. Export an MP4 in the buyer’s requested size. For a vertical 9:16 file, try 1080 × 1920. Save captions as a separate SRT file if the buyer needs them. Test both on a second device.</p>
  <h2>5. Quote the work and the usage</h2>
  <blockquote>For $75 I’ll deliver one 20-second product-page video, a caption file and one text revision. Please supply the mug and approved dimensions. We’ll agree on shipping, reshoots and any advertising use before filming.</blockquote>
  <p>That’s a sample quote. On a completed $75 order, <a href="https://help.fiverr.com/hc/en-us/articles/9234443621137-Your-earnings-page">Fiverr’s 80% seller share</a> leaves $60. Subtract $5 of costs and divide by 2½ hours for $22 an hour before taxes. Another 90 minutes of unpaid edits brings that down to $13.75. Try your costs below.</p>
  ${checklist(['The exact product and its measurements match the footage.','A viewer can follow all three shots on mute.','The buyer approved usage, caption wording and any soundtrack rights.','The file plays and the agreed revision is complete.'])}
  <p>Publishing a sponsored recommendation on your own account? Follow the <a href="https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers">FTC’s guidance on disclosure</a>. If you’d prefer to edit existing footage, <a href="/guides/get-paid-for-clipping">compare a fixed editing fee with payment for views</a>.</p>`;
}
function write(prompt) {
  return `<p>A good first assignment is one conversation, two posts and a written sign-off. A solo writer can sell that service from home. A team can use the same exercise to show how an interview passes from a writer to an editor without losing the speaker’s voice.</p>
  <h2>What does the buyer actually need?</h2>
  <table class="earn-compare"><thead><tr><th scope="col">Ask about</th><th scope="col">Solo writer</th><th scope="col">Agency</th></tr></thead><tbody>
  <tr><th scope="row">Access</th><td>Will I speak directly to the person writing?</td><td>Who interviews me and who writes the post?</td></tr>
  <tr><th scope="row">Consistency</th><td>How will you keep track of my phrases?</td><td>Can I see the voice notes passed between writers?</td></tr>
  <tr><th scope="row">Coverage</th><td>What happens if a deadline moves?</td><td>Who covers an absence or a second executive?</td></tr>
  <tr><th scope="row">Price</th><td>Does the fee include interviewing and edits?</td><td>Which editing, design and reporting hours are included?</td></tr></tbody></table>
  <h2>1. Interview for one decision</h2>
  <p>Ask “What did a customer request, and what did you need to know first?” Agree on the use of AI and recordings before the call. Keep client names and private details out of your practice notes.</p>
  <p>In this fictional example the florist chooses the vase after checking whether seated guests will be able to see each other. The flower variety, venue, price and customer reaction are unknown.</p>
  <h2>2. Create two openings from the same fact</h2>${prompt}
  <h3>Lead with a decision</h3><blockquote>I pick the vase after I’ve checked the view across the dinner table.</blockquote>
  <h3>Lead with a customer question</h3><blockquote>Will your guests have to lean around the flowers to talk?</blockquote>
  <p>Read both aloud to the speaker. Ask which line sounds like something they would say and save the correction. Don’t present proposed copy as a verbatim quote.</p>
  <h2>3. Show the finished draft and the evidence</h2>
  <blockquote>Will your guests have to lean around the flowers to talk?<br><br>Before I pick a vase, I check the view from a guest’s seat. I want to see the person across the table, too.<br><br>When you talk to your florist, ask to see the arrangement from chair height.</blockquote>
  <p><strong>Editor’s note.</strong> The sightline check came from the interview. The last line is a proposed tip for the owner to approve. A claim like “our brides spend 30% less” has no support here. Remove it.</p>
  <h2>4. Scope a paid test</h2>
  <p>Offer one 20-minute conversation, two drafts, a fact sheet and one review round. The owner approves and posts from their own account. Keep design, posting and replies outside the scope unless agreed. For a second post, ask the florist to demonstrate a different decision, such as choosing a stem length.</p>
  <p>At an illustrative $120, four hours leaves $30 an hour before fees and expenses. If you bring in an editor for $40 and still spend four hours yourself, your hourly return falls to $20. Enter that cost below. A second set of eyes is valuable when the scope pays for it.</p>
  ${checklist(['The speaker authorized any recording and AI use.','Each factual claim has a note the owner can check.','The owner approved both drafts and any direct quotations.','We agreed who will publish and when to delete the notes.'])}
  <p>Want to expand a successful trial? <a href="/blog/monthly-ai-service-package">Price a recurring service</a> or <a href="/guides/sell-a-content-package">turn one interview into a larger package</a>.</p>`;
}
