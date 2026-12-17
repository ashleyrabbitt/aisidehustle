import { escapeHtml as e, shell, button } from './shared.mjs';

export const portfolioMeta = [
  '/guides/first-ai-portfolio-paid-pilot',
  'Your first AI portfolio: one useful sample, one clear paid pilot',
  'Build an honest proof-of-work portfolio in six illustrated steps. Use Waymaker’s Portfolio Builder and Builder DNA to explain your contribution, then test a tightly scoped offer.',
];

const asset = '/studio-assets/portfolio-proof/';
const steps = [
  {
    title: '1. Choose a buyer you can learn from',
    alt: 'Choose one reachable buyer, one recurring task and one sample they can evaluate.',
    caption: 'A reachable buyer and a real task give the sample a purpose.',
    paragraphs: [
      'Start with a person whose work you can understand: a florist answering event inquiries, a tutor preparing parent updates or a maker organizing preorders. Choose a task you can complete and check. Ask how they handle it now and which details cause another round of questions. Use that answer to define your sample.',
      'This guide uses a fictional independent florist. The sample is an inquiry kit: a short intake form, an example completed brief and a draft follow-up email. It is a self-initiated concept, with no client, deployment, sales or time-saving result claimed. That label makes the example usable without pretending you already have a track record.',
    ],
  },
  {
    title: '2. Make the smallest complete sample',
    alt: 'A complete sample includes the blank artifact, a fictional worked example and instructions for checking it.',
    caption: 'Give the reader something they can inspect and understand.',
    paragraphs: [
      'Build a sample that covers the task from input to output. For the florist, include an incomplete fictional inquiry, the questions needed for a first estimate and the resulting brief. Show how the kit handles an unknown venue access time. A missing answer should remain visibly unknown until the buyer supplies it.',
      'Ask AI to propose wording and identify ambiguous questions. Choose the final fields yourself, check that the example is internally consistent and remove anything the buyer would not need. Keep the original and one revision. Those two versions let you explain a decision instead of filling the page with generic promises.',
      'Package a blank version, a completed example and short instructions. You can begin with a document or spreadsheet. Spend your time making the sample clear before purchasing more tools or creating a large collection of untested products.',
      'The smallest sample a buyer can evaluate is one complete decision, not a miniature version of every service you might sell. For the florist, show one fictional inquiry, the two clarifying questions it triggers and the resulting reply brief. Ask the buyer to answer three things: Does this reflect a real inquiry? Which fact is still missing? Would this save enough back-and-forth to test on three new inquiries? Their explicit yes, no or not-yet decision is the result of this review. Keep inbox automation, customer sending and additional service types outside the sample.',
    ],
  },
  {
    title: '3. Explain the decisions that make it yours',
    alt: 'Record your decision, describe the assistance you used and connect one working preference to the finished example.',
    caption: 'Separate your judgment, the assistance and the evidence.',
    paragraphs: [
      'Write four plain sentences: who the sample helps, what you made, why you made one important choice and what you checked. “I added a separate access-time question because event start time does not tell a florist when setup can begin” is a useful decision. “I create innovative AI solutions” gives a buyer much less to judge.',
      'Be specific about assistance: “AI proposed question groups; I selected the fields, rewrote the instructions and tested the completed example.” Identify collaborators when relevant. Never manufacture testimonials, client names or results. If a number is a target, call it a target. If you have not measured the result, say so.',
      'Use Waymaker’s Builder DNA as a reflection prompt for how you work. A takeaway might encourage you to pair exploration with a short review checklist. Describe that habit beside a real decision. Builder DNA is not a diagnosis, credential or prediction of your earning potential; you choose what working-style information to share.',
    ],
    links: [['https://waymaker.cx/builder-dna', 'Explore Builder DNA'], ['https://waymaker.cx/quiz', 'Start the short Builder DNA quiz']],
  },
  {
    title: '4. Assemble the story in Portfolio Builder',
    alt: 'Draft the story, add permitted samples and captions, then review the preview before choosing to publish.',
    caption: 'Illustrative publishing workflow; these diagrams are not product screenshots.',
    paragraphs: [
      'Waymaker’s Portfolio Builder sits in the signed-in Profile Studio. Start with the interview and select the suggestions you want in “Review proposed changes.” Then use “Edit & review story” to check and refine the draft. Add your permitted samples and captions in “Images, video & details.” In “Preview & publish,” inspect the text a reader will see. Private drafts let you return to the work before publishing.',
      'Publish deliberately. The story flow asks you to confirm: “I reviewed this public text, have permission to share the material and checked any claims about results.” A suggested story is still a draft that needs your judgment. Put the concept-work label near the opening and explain the source of each result you include.',
      'Give the reader a compact route through the story: the buyer’s task, the initial constraint, your decision, the finished sample, the current evidence and one next step. A caption should explain what changed or what to inspect. You can explore ashleykays’ public portfolio for storytelling ideas; it is a separate showcase, not a guarantee that your first page will have the same scope.',
    ],
    links: [['https://go.waymaker.cx/builder-dna?tab=studio', 'Open Waymaker Portfolio Builder — sign-in required'], ['https://waymaker.cx/ashleyportfolio', 'Explore ashleykays’ portfolio']],
  },
  {
    title: '5. Ask a buyer to use it',
    alt: 'Give someone the sample, observe where they hesitate and record the actual feedback before changing the work.',
    caption: 'Useful feedback describes a behavior you can act on.',
    paragraphs: [
      'Ask permission to show the sample to someone who does the work. Try: “I made a small example for organizing event inquiries. Would you look at the brief and tell me which information you would still need?” Keep the invitation short and specific. A person can decline without needing to explain.',
      'Let them inspect it without narrating every choice. Note the field they skip, the instruction they reread and the question they ask. With permission, keep their exact feedback for your revision notes. A compliment is feedback. A request for a quote is a different signal. A paid order and a repeat order are different again.',
      'Also open the public portfolio on a phone while signed out. Check the sample links, image descriptions, text size and contact destination. Fix a broken path before sending another invitation. The page should make it easy for someone to understand the offer and decide whether to reply.',
    ],
  },
  {
    title: '6. Offer one bounded paid pilot',
    alt: 'Agree on a deliverable, inputs, review limit, price and handoff before starting a paid pilot.',
    caption: 'A small agreement makes the first delivery easier to evaluate.',
    paragraphs: [
      'If the sample fits, write a short scope for one buyer. For our fictional florist: adapt the inquiry kit to one service, use an approved fact sheet, include one consolidated revision and deliver the editable files plus a walkthrough. The buyer approves the content and sends customer replies. An automated inbox integration would be a separate scope.',
      'Estimate preparation, creation, checking, revisions and handoff time. Add direct tool costs and leave room for overhead when choosing a price. Agree on the price, payment terms, acceptance criteria and schedule before starting. The pilot is a way to test whether this buyer wants this work under these terms; it does not promise a steady income.',
      'After delivery, ask what they actually used and what remained confusing. Record hours spent, cash received, costs and any follow-up request separately. With permission, update the portfolio from “concept” to an accurately described client project. Expand the offer only when the evidence supports the next commitment.',
    ],
  },
];

const prompt = 'Use only the approved project notes below. Draft a portfolio story for [buyer]. Include the task, constraint, my contribution, one decision, the artifact and the observed result. Separate my work from AI and collaborator contributions. Label concept work clearly. Mark every unsupported detail [NEEDS VERIFICATION]. Never invent a customer, testimonial, metric or outcome. Suggest one caption for each supplied sample and a clear invitation to discuss a small paid pilot. Ask for missing facts instead of filling them in.';

const style = `.proof-cover{display:grid;grid-template-columns:1.05fr 1fr;gap:clamp(24px,4vw,56px);align-items:center;padding-block:32px 42px;border-bottom:1px solid var(--line)}.proof-cover h1{font:400 clamp(40px,5.1vw,70px)/1.04 var(--serif);letter-spacing:-.055em;color:var(--pine);margin:12px 0 20px}.proof-cover p{font-size:19px;line-height:1.6;max-width:630px}.proof-cover figure{margin:0}.proof-cover img{width:100%;height:auto;border-radius:10px}.proof-caption{font-size:13px!important;line-height:1.5!important;color:#4c6558;margin:9px 0 0}.proof-figure{margin:20px 0 23px}.proof-figure img{width:100%;height:auto;border:1px solid var(--line);border-radius:8px}.proof-prompt{white-space:pre-wrap;overflow-wrap:anywhere;padding:24px;border:1px solid var(--line);border-radius:8px;background:#f0f5ed;font:15px/1.7 'DM Sans',sans-serif}.proof-checklist{padding:24px;background:#f1f6ec;border-left:3px solid var(--money)}.proof-checklist li{margin:9px 0}.proof-byline{font-size:13px!important;color:#4c6558}.proof-note{font-size:14px!important}.proof-quick{padding:16px 20px;border:1px solid var(--line);border-radius:8px;margin-top:20px}@media(max-width:720px){.proof-cover{grid-template-columns:1fr}.proof-cover h1{font-size:clamp(39px,9vw,58px)}.proof-cover p{font-size:17px}.proof-cover figure{max-width:640px}.proof-prompt{padding:18px}.proof-checklist{padding:18px}}`;

export function portfolioPromo() {
  return `<div class="bulletin"><div><p class="overline">New illustrated field guide</p><h2>Give your first offer something to show.</h2><p>Build a portfolio around one useful sample, your decisions and a clear next step. Six illustrated steps connect Builder DNA, Portfolio Builder and a small paid pilot.</p></div>${button(portfolioMeta[0], 'Build my first proof page')}</div>`;
}

export function portfolioPage() {
  const [path, title, description] = portfolioMeta;
  const body = `<div class="ed-wrap"><a class="crumb" href="/guides">← All guides</a><header class="proof-cover"><div><p class="overline">Portfolio field guide · six illustrated steps</p><h1>${e(title)}</h1><p>A buyer needs enough evidence to decide whether your work fits their problem. Start with one sample they can inspect, explain the choices behind it, and make the next conversation easy.</p><p class="proof-byline">AI Side Hustle · Published <time datetime="2026-12-03">December 3, 2026</time> · Updated <time datetime="2026-12-17">December 17, 2026</time></p></div><figure><img src="${asset}hero.webp" alt="AI-generated editorial illustration of a hand selecting a work sample from a folder on a sunlit maker’s desk." width="1536" height="1024" fetchpriority="high"><figcaption class="proof-caption">AI-generated editorial illustration. The numbered graphics below are original teaching diagrams.</figcaption></figure></header><div class="read-grid"><aside class="read-side"><b>In this guide</b>${steps.map((s,i)=>`<a href="#step-${i+1}">${e(s.title)}</a>`).join('')}<a href="#draft-prompt">The drafting prompt</a><a href="#first-week">Your first-week checklist</a></aside><article class="read-body"><p>You can make a credible portfolio before you have a long client list. Show a useful self-initiated project, label it honestly and explain your contribution. AI can help draft and organize the page. Your choices, checking and evidence make the story worth reading.</p>${steps.map((s,i)=>`<section id="step-${i+1}"><h2>${e(s.title)}</h2><figure class="proof-figure"><img src="${asset}step-${String(i+1).padStart(2,'0')}.svg" alt="${e(s.alt)}" width="1200" height="760" loading="lazy"><figcaption class="proof-caption">${e(s.caption)}</figcaption></figure>${s.paragraphs.map(p=>`<p>${e(p)}</p>`).join('')}${s.links?'<ul>'+s.links.map(([u,l])=>`<li><a href="${e(u)}">${e(l)} →</a></li>`).join('')+'</ul>':''}</section>`).join('')}<section id="draft-prompt"><h2>Draft from evidence you already have</h2><p>Use this prompt with notes and images you are permitted to share. Check every sentence before publishing.</p><pre class="proof-prompt"><code>${e(prompt)}</code></pre></section><section id="first-week"><h2>Your first-week finish line</h2><ul class="proof-checklist"><li>Choose one buyer and one task you can complete.</li><li>Make a sample, a worked example and short instructions.</li><li>Write one decision and describe who did what.</li><li>Review the story, samples, claims and public preview.</li><li>Check the page on a phone and invite one relevant review.</li><li>Record the response and agree on a paid scope only if there is a fit.</li></ul><p>Adopt a small routine for the work: two short sessions and a review date may be more useful than a large launch plan. Bring a Builder DNA takeaway into the <a href="/guides#personal-ai-dashboard">personal experiment worksheet</a>. If momentum dips, shrink the next move to one caption or one checked claim. You can keep progressing without turning every revision into a full redesign.</p></section><section class="source-list"><h2>Product references and editorial note</h2><ul><li><a href="https://waymaker.cx/builder-dna">Waymaker Builder DNA: reflection and working preferences</a></li><li><a href="https://go.waymaker.cx/builder-dna?tab=studio">Waymaker Portfolio Builder in Profile Studio — sign-in required</a></li><li><a href="https://waymaker.cx/ashleyportfolio#builder-dna">ashleykays: public portfolio and Builder DNA section</a></li></ul><p class="proof-note">This original guide was prompted by André Augusto’s “Updating your portfolio in the AI era,” shared with us by a reader. Its sample, diagrams and practical sequence are original. Waymaker and AI Side Hustle are founder-affiliated projects. You can apply the method with another portfolio tool; using one does not guarantee a customer or earnings.</p></section><div class="read-next">${button('https://go.waymaker.cx/builder-dna?tab=studio', 'Open Portfolio Builder')}<p>Sign-in required. Still choosing a task? <a href="/side-hustles">Explore the side-hustle playbooks →</a></p></div></article></div></div>`;
  return shell(path, title, description, body, 'portfolio-proof/hero', { article:true, datePublished:'2026-12-03', dateModified:'2026-12-17', style });
}
