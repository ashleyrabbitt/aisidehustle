import { escapeHtml as e, shell } from './shared.mjs';

const directoryStyle = `
.directory-head {padding-block:clamp(2.5rem,6vw,5rem) 1.5rem}
.directory-head h1 {max-width:19ch;margin:.3em 0;font-size:clamp(2.5rem,6vw,5rem);line-height:1.02;letter-spacing:-.05em}
.directory-head p,.directory-section>p {max-width:65ch;line-height:1.6}
.directory-head nav {display:flex;flex-wrap:wrap;gap:.6rem 1.4rem;margin-top:1.25rem}
.directory-section {padding-block:1.25rem 2.75rem;scroll-margin-top:5rem}
.directory-section h2 {font-size:clamp(1.6rem,3vw,2.4rem);line-height:1.1}
.directory-cards {list-style:none;padding:0;display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr))}
.directory-cards li {border:1px solid #b5c8ba;border-radius:14px;padding:1.3rem;background:white;color:#163a2e;overflow-wrap:anywhere}
.directory-cards h3 {font-size:1.32rem;line-height:1.2;margin:.5rem 0}
.directory-cards p {margin:.6rem 0;line-height:1.5}
.directory-meta {font-size:.93rem;font-weight:700;color:#365c48}
.directory-section a,.directory-head nav a {color:#075437;font-weight:700;text-decoration:underline;text-underline-offset:.16em}
`;

export const directoryMeta = [
  ['/remote-work','Remote work opportunities','Explore remote freelance and part-time projects, with hiring locations, requirements and employer application links.'],
  ['/pocket-products','Pocket Products','Compare paid digital kits, free previews and editable examples by task, format and price.']
];

function cards(items) {
  return '<ul class="directory-cards">' + items.map(({label,title,summary,detail,url,action}) =>
    `<li><article><p class="directory-meta">${e(label)}</p><h3>${e(title)}</h3><p>${e(summary)}</p>
    ${detail ? '<p>'+e(detail)+'</p>' : ''}<a href="${e(url)}">${e(action)}</a></article></li>`
  ).join('') + '</ul>';
}

const paid = [
  ['Client Meeting Follow-Up Kit','$19','For consultants and small agencies turning call notes into a recap a client can approve.','Use the six-page guide, editable Word template and practice lab to check decisions, owners and next steps. The kit includes a printable example and fillable PDF.','https://wealthexperiment.live/pocket-products/client-meeting-follow-up/'],
  ['First Traffic Baseline Kit','$19','For site owners deciding which source of traffic is worth another week of work.','The Excel workbook compares two reporting periods, builds tagged links and records which enquiries you verified. Use the decision log to choose your next test.','https://websitetraffic.live/guides/search-console-setup.html'],
  ['PPC Campaign Decision Kit','$29','For marketers deciding whether a paid campaign has earned more budget.','Work through a campaign in a four-sheet Excel workbook. A six-page guide, editable Word file, printable example and fillable practice lab help you document the decision.','https://outcomedriven.xyz/ppc-campaign-decision-kit/'],
  ['AI-Assisted UX Review Kit','$39','For designers and product teams reviewing one customer journey.','Use the six-page guide and editable Word file to turn observations into findings and prioritize changes. Compare your work with the printable example and fillable practice lab.','https://uxdesigncoach.cc/resources/ai-assisted-ux-review-kit/'],
  ['Estimate Comparison Swipe File','$12','For contractors and office managers responding to a homeowner who received a lower quote.','Compare the scopes in an offline HTML worksheet, then adapt one of 12 text messages. A six-page PDF walks through a fence estimate with different removal terms.','https://marketingcoach.cc/resources/estimate-comparison-swipe-file'],
  ['Potluck Group Chat Kit','$7','For hosts coordinating RSVPs, dishes and kitchen time in a group chat.','Adapt 15 messages, track replies in an offline host board and send one confirmed plan. The seven-page guide includes a worked six-person gathering.','https://secretlydomestic.com/shop/potluck-group-chat-kit/']
];
const previews = [
  ['Content-to-Client Kit','For consultants and educators connecting their published advice to an offer.','Try the three-page PDF sample. The preview introduces a 30-day experiment with content briefs, a clear next step for readers and a way to review replies.','https://wealthexperiment.live/pocket-products/content-to-client-kit/'],
  ['Pocket Product Launch Kit','For creators who keep answering the same customer question.','Request the three-page PDF sample by email. See how the kit moves from a buyer question to a product brief, a worked example and a seven-day buyer test.','https://wealthexperiment.live/pocket-products/pocket-product-launch-kit/']
];
const samples = [
  ['Bakery pickup planner','Excel workbook','For home bakers planning one pickup window. Enter orders, ready stock and loaves per batch to calculate how many batches to bake. Includes instructions, a worked pickup and a reusable sheet.','/field-guide/pocket-product-workshop'],
  ['Florist quote brief','Editable CSV','For wedding florists preparing a first estimate. Record venue access, arrangements, budget, the approver and missing details before sending your quote.','/field-guide/make-a-digital-product?example=florist'],
  ['Pet sitter handoff','Editable CSV','For a sitter handing a first visit to a backup. Record the visit window, check-in method, approved routine and supply locations in one place.','/field-guide/make-a-digital-product?example=sitter'],
  ['Market restock sheet','Editable CSV','For makers planning their next market. Compare units packed with units sold, then set the next event’s stock target using the worked inventory row.','/field-guide/make-a-digital-product?example=market']
];
export function pocketProductsPage() {
  const [path,title,description] = directoryMeta[1];
  const body = `<header class="ed-wrap directory-head"><h1>Pocket Products</h1>
    <p>Pick a task you need to finish. Compare what you get, who it’s for and which file you’ll use first.</p>
    <nav aria-label="Pocket Product categories"><a href="#kits">Paid kits</a><a href="#previews">Free previews</a><a href="#examples">Free worked examples</a></nav></header>
    <section class="ed-wrap directory-section" id="kits"><h2>Paid kits</h2><p>One-time prices in U.S. dollars. Each product page has the full contents and purchase details.</p>
    ${cards(paid.map(([title,price,summary,detail,url])=>({title,label:price+' USD',summary,detail,url,action:'View '+title})))}</section>
    <section class="ed-wrap directory-section" id="previews"><h2>Free kit previews</h2><p>Try a sample from each planned kit. The full editions are not yet on sale.</p>
    ${cards(previews.map(([title,summary,detail,url])=>({title,label:'Free PDF preview',summary,detail,url,action:'Preview '+title})))}</section>
    <section class="ed-wrap directory-section" id="examples"><h2>Free worked examples</h2><p>Explore the example and open the editable file from its workshop.</p>
    ${cards(samples.map(([title,format,summary,url])=>({title,label:format,summary,url,action:'Open '+title.toLowerCase()})))}</section>`;
  return shell(path,title,description,body,'bakery-preorders',{style:directoryStyle});
}

const winterProjects = [
  {
    "title": "AI Data Quality Rater – United States",
    "label": "RWS TrainAI · Remote · Miami listed among eligible locations, state restrictions apply",
    "summary": "Evaluate search results and media for relevance. No prior experience required. Expect a training assessment and a commitment of 10–20 hours weekly. Practice by comparing two results for a local search and explaining which one best matches the request.",
    "detail": "Starting at $15.75 per hour. Estimate whether you can fit at least ten hours into your week before taking the assessment.",
    "url": "https://jobs.lever.co/rws/b9b1b466-3df3-4ed8-9c6c-9fd894ce2369",
    "action": "Check the RWS TrainAI posting"
  },
  {
    "title": "English (United States) Quality Control Specialist – Project Lyra",
    "label": "Welo Data · Remote · US East or West Coast",
    "summary": "Compare AI replies and edit them for accuracy, grammar and cultural fit. This project calls for a linguistics background and language review experience, with roughly 20 hours a week. Bring a short writing sample showing how a change in phrasing changes meaning.",
    "detail": "The listing quotes $48.40 per hour. Try revising a confusing sentence two ways and explain which version better fits the reader.",
    "url": "https://jobs.lever.co/weloglobal/a515846c-c24e-47c6-8bca-af5001d99457",
    "action": "Check the Welo Data posting"
  },
  {
    "title": "Maps Visual Design Relevance Rater – English (US)",
    "label": "Welo Data · Remote · United States, single project round",
    "summary": "Review mobile map legibility, framing and location suggestions. Requires professional design experience, an iPhone, a computer and an active Gmail account with Google Maps history. Read the activity-sharing consent terms before deciding whether to participate.",
    "detail": "$29 per hour listed for this project. Try marking three readability problems on a fictional map. Explain what each one would cost a person trying to navigate.",
    "url": "https://jobs.lever.co/weloglobal/be05020e-7877-40a0-82ae-49df79a3ac0a",
    "action": "Check the Welo Data posting"
  }
];

const featured = [
  {label:'TELUS Digital · United States · Independent contractor',title:'Content Reviewer',summary:'Check whether search results and AI-generated answers are relevant and supported by reliable sources.',detail:'Professional English, a computer and smartphone, and three consecutive years of U.S. residency are required. Pay is task-based and volume varies.',url:'https://jobs.telusdigital.com/jobs/18017466',action:'View the content reviewer opening'},
  {label:'Welo Data · United States · Freelance',title:'Crux — Video and Audio Raters',summary:'Review short-form media, label search queries and evaluate whether audio and video match the viewer’s intent.',detail:'The project is for English-language evaluators familiar with short-form video and digital media trends.',url:'https://jobs.lever.co/weloglobal/d78f3ff9-8d1d-452b-9981-2a6302c46b3b',action:'View the video and audio project'},
  {label:'TELUS Digital · United States · Flexible project',title:'Media Search Analyst',summary:'Evaluate search results for music, streaming content and apps against what someone in your market is trying to find.',detail:'Applicants need an Apple device and account, professional English, and at least one consecutive year of U.S. residency.',url:'https://jobs.telusdigital.com/jobs/18119785-media-search-analyst-english-united-states',action:'View the media analyst opening'}
];

export function remoteWorkPage(openings = []) {
  const [path,title,description] = directoryMeta[0];
  const otherOpenings = openings.filter(item => !winterProjects.some(project => project.url === item.url));
  const body = `<header class="ed-wrap directory-head"><h1>Find remote work</h1><p>Explore paid projects in search evaluation, media and language work. Check the hiring location, equipment and schedule before applying directly with the employer.</p></header>
  <section class="ed-wrap directory-section"><h2>Three AI projects to try</h2><p>Employer applications checked <time datetime="2026-12-26">December 26, 2026</time>. Try the practice task on each card to see which role fits.</p>${cards(winterProjects)}</section>
  ${otherOpenings.length ? '<section class="ed-wrap directory-section"><h2>Current freelance openings at Welo Data and Welo Global</h2>'+cards(otherOpenings)+'</section>' : ''}
  <section class="ed-wrap directory-section"><h2>Earlier project examples</h2><p>Employer listings checked <time datetime="2026-11-23">November 23, 2026</time>. Some roles may have closed. Check the employer’s application page for current terms.</p>${cards(featured)}</section>
  <section class="ed-wrap directory-section"><h2>Keep looking</h2><p><a href="https://jobs.lever.co/weloglobal">Browse Welo Global’s job board</a> or <a href="https://jobs.telusdigital.com/pages/ai-community">explore the TELUS Digital AI Community</a>. For a broader mix of roles, <a href="https://jobcoach.cc/jobs-and-opportunities/">visit JobCoach’s jobs and opportunities category</a>.</p></section>`;
  return shell(path,title,description,body,'studio',{style:directoryStyle});
}
