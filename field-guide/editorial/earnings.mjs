import { button, escapeHtml as e, shell } from './shared.mjs';
import { examples } from './earning-examples.mjs';
import { lesson } from './earning-lessons.mjs';

const hub = '/guides/make-money-with-ai';
export const earningMeta = [
  [hub, 'How to make money with AI · 6 side hustles to try from home',
    'Try a real task before you spend money. Compare six AI side hustles with example deliverables, prompts, buyer pitches and an editable hourly earnings calculator.'],
  ['/guides/ai-product-video', 'How to make an AI-assisted product video for a client',
    'Film a 20-second product demo with your phone. Use the three-shot plan, write accurate captions with AI and price one edit after fees and revisions.'],
  ['/guides/linkedin-ghostwriter-vs-agency', 'LinkedIn ghostwriter vs. agency · how to choose and price a trial',
    'Compare a solo LinkedIn ghostwriter with an agency. See a florist interview become a post, check the facts and scope a two-post test with one approval round.']
];
const images = ['mug-demo','mug-demo','florist-interview'];
const stamp = '2026-12-27';
const alt = name => examples.find(x=>x.image===name).alt;
const photo = (name,priority=false) => `<img src="/studio-assets/${name}.webp" width="1080" height="720" alt="${e(alt(name))}" ${priority?'fetchpriority="high"':'loading="lazy"'}>`;
const sources = `<section class="earn-sources"><h2>Where the demand comes from</h2>
  <p><a href="https://www.upwork.com/research/upwork-monthly-hiring-insights-november-2026">Upwork’s November 2026 report</a> put AI video and AI automation among its three leading AI search terms. Hiring for AI-generated transcription increased for four months in a row.</p>
  <p><a href="https://www.fiverr.com/news/business-trends-index-ai-2026">Fiverr’s 2026 trends report</a> found global searches for short-form video editing rose 27% from May–October 2025 to November 2025–April 2026. These figures describe marketplace activity. They can’t predict your bookings or what a new seller will earn.</p>
  <p>Check <a href="https://help.fiverr.com/hc/en-us/articles/9234443621137-Your-earnings-page">Fiverr’s current seller share</a> before quoting. Read the <a href="https://consumer.ftc.gov/consumer-alerts/2026/02/how-avoid-side-hustle-scam">FTC’s tips for spotting side hustle scams</a> before sharing information with a recruiter.</p></section>`;

const headings = ['How to make money with AI from home','Film a product demo buyers can use','LinkedIn ghostwriter or agency?'];
const intro = [
  'Try a small task you can check yourself. Start with a buyer’s question, make a sample, then see if the fee covers your time. Here are six ways to do it.',
  'A shopper likes the glaze. What’s holding up the order? They don’t know if the mug will fit under their coffee machine. Answer that in 20 seconds with your phone.',
  'Choose a solo writer for one voice and a simple review. Consider an agency when several people need interviews, approvals and backup coverage. Try the same small assignment before signing a monthly contract.'
];
const caseNames = ['Quote follow-up','Product video','LinkedIn posts','Bakery printable','Caption cleanup','AI evaluation'];
function calculator(active) {
  const item=examples[active];
  const inputs = ['Total sales or pay ($)','Platform fee (%)','Other costs ($)','All hours worked'];
  return `<section class="earn-calc" id="rate"><div><h2>Would the job be worth your time?</h2>
    <p>Choose an example or enter your own numbers. Count time spent finding work, getting approval and making changes. Include software and any flat fees in other costs.</p>
    <p>These are fictional amounts in US dollars. You can earn less, lose money or make no sales.</p></div>
    <div class="earn-fields"><label>Try a different project<select id="earn-case">${caseNames.map((name,i)=>`<option value="${i}"${i===active?' selected':''}>${name}</option>`).join('')}</select></label>
    <div>${inputs.map((label,i)=>`<label>${label}<input type="number" inputmode="decimal" required min="${i===3?'0.01':'0'}" max="${i===1?100:10000000}" step="any" value="${item.model[i]}"></label>`).join('')}</div>
    <output aria-live="polite" id="earn-estimate">${e(item.math)}</output>
    <small>Before taxes · (sales − platform fee − other costs) ÷ hours</small>
    <noscript>For an editable estimate, enable JavaScript. You can also use the formula above.</noscript></div></section>
    <script>(${rateTool.toString()})(${JSON.stringify(examples.map(x=>x.model))},${netEstimate.toString()});</script>`;
}
export function netEstimate([total, fee, costs, hours]) {
  const net = total*(1-fee/100)-costs;
  return [net, net/hours];
}
function rateTool(models, estimate) {
  const select=document.getElementById('earn-case');
  const fields=[...document.querySelectorAll('.earn-fields input')];
  const out=document.getElementById('earn-estimate');
  const usd=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
  function update() {
    if(fields.some(x=>!x.validity.valid)) {
      out.textContent='Enter sales and costs of zero or more, a fee from 0 to 100% and at least 0.01 hours.';
      return;
    }
    const [net,rate]=estimate(fields.map(x=>x.valueAsNumber));
    out.textContent=usd.format(net)+' after costs · '+usd.format(rate)+' per hour';
  }
  for(const field of fields) field.addEventListener('input',update);
  select.addEventListener('change',()=>{
    fields.forEach((x,i)=>{x.value=models[Number(select.value)][i]});
    update();
  });
  update();
}
const prompt = (x) => `<div class="prompt"><strong>Try this prompt</strong><p data-prompt>${e(x.prompt)}</p><button type="button" data-copy data-copy-event="sample_prompt_copy" data-copy-item="${x.id}">Copy prompt</button> <span class="copy-status" role="status"></span></div>`;

function project(x,i) {
  return `<section class="earn-project" id="${x.id}">
    <div class="earn-art">${photo(x.image)}
      <div class="earn-proof"><h3>${e(x.sample[0])}</h3><p>${e(x.sample[1])}</p><h3>${e(x.sample[2])}</h3><p>${e(x.sample[3])}</p></div>
    </div>
    <div><small>${i+1} of ${examples.length} · ${e(x.label)}</small>
      <h2>${e(x.title)}</h2><p>${e(x.text)}</p>
      <ol>${x.steps.map(s=>`<li>${e(s)}</li>`).join('')}</ol>
      <p><strong>Example earnings.</strong> ${e(x.math)}</p>
      <details><summary>${x.plan?'See the AI prompt and sample pitch':'Try a practice prompt and application note'}</summary>${prompt(x)}
        <p>${e(x.pitch)}</p></details>
      <div class="earn-next"><a data-action="practice_guide" href="${x.next[0]}">${e(x.next[1])} →</a>
      ${x.plan?`<a href="/start/${x.plan}">Build my plan</a>`:'<a href="https://aisidehustle.cc/guides/paid-remote-ai-projects">Explore remote projects</a>'}</div>
    </div></section>`;
}
function guide() {
  return `<nav class="earn-jump" aria-label="Choose a skill">${examples.map(x=>`<a href="#${x.id}">${x.label}</a>`).join('')}<a href="#rate">Check my rate ↓</a></nav>
    <p class="earn-note">Start with what you own. All six samples use fictional or self-created material. Get permission and check privacy and usage terms before using client material. All prices below are illustrative.</p>
    ${examples.map(project).join('')}${calculator(0)}
    <section class="earn-sources"><h2>How do I find a first customer?</h2>
    <p>Pick one shop, creator or service provider you can reach. Ask what they repeat each week. Show them the smallest useful part of your sample and ask what they would change. If there’s interest, agree on the files, price, due date, permitted uses and one revision in writing before starting.</p>
    <p>Still choosing? <a href="/assessment/side-hustle">Match your skills to an idea</a> or <a href="/guides/get-paid-for-clipping">compare paid clips with view-based campaigns</a>. If you prefer a reusable product, <a href="https://aisidehustle.cc/digital-products/lesson-one">try the first Launch Lab lesson free</a>.</p></section>
    ${sources}`;
}
export function earningPage(i) {
  const [path,title,description]=earningMeta[i];
  const item=examples[i];
  const body=`<div class="earn ed-wrap">
    <a class="crumb" href="${i?hub:'/guides'}">← ${i?'Compare six side hustles':'All guides'}</a>
    <article><header class="earn-cover"><div><small>AI Side Hustle · <time datetime="${stamp}">December 27, 2026</time></small>
    <h1>${headings[i]}</h1><p>${intro[i]}</p></div>
    <figure>${photo(images[i],true)}<figcaption>${i===2?'From a short interview to a post the owner can review.':'One buyer question, three shots and a captioned clip.'} AI illustration.</figcaption></figure></header>
    ${i?lesson(i,prompt(item))+calculator(i):guide()}
    <div class="earn-end">${i?button('/start/'+item.plan,'Start my plan'):button('/side-hustles','Browse all side hustle ideas')}<a href="/guides">More step-by-step guides</a></div></article></div>`;
  return shell(path,title,description,body,images[i],{article:true,datePublished:stamp,dateModified:stamp,style});
}
export const earningPages=earningMeta.map(([path],i)=>[path,()=>earningPage(i)]);
export const earningCards = () => earningMeta.map(([path],i)=>`<article class="story-card"><a href="${path}" data-action="earn_guide_open"><div class="story-photo">${photo(i===0?'fence-quote':images[i])}</div><div class="story-copy"><span class="overline">${['Six ways to start','Product video','Freelance writing'][i]}</span><h3>${headings[i]}</h3><p>${['See six sample deliverables, copy the prompts and check your hourly rate after expenses.','Use a three-shot plan to answer one shopping question in 20 seconds.','Turn a florist’s interview into a post and compare two ways to deliver it.'][i]}</p></div></a></article>`).join('');
const style = `
.earn{padding-bottom:60px;overflow-wrap:anywhere}
.earn .crumb{margin-bottom:20px}
.earn-cover,.earn-project,.earn-calc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(28px,5vw,76px)}
.earn-cover{align-items:center;padding:15px 0 34px}
.earn h1,.earn h2{font:400 clamp(34px,3.2vw,48px)/1.06 var(--serif);letter-spacing:-.042em;color:var(--pine);margin:10px 0 18px}
.earn h1{font-size:clamp(44px,5.25vw,76px)}
.earn p,.earn li{line-height:1.65;font-size:1.06rem}
.earn-cover p{font-size:clamp(18px,1.55vw,22px)}
.earn img{width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:9px}
.earn figcaption{font-size:14px;color:var(--muted);padding:8px 0 0}
.earn small,.earn h3{font:700 15px/1.45 "DM Sans",sans-serif;letter-spacing:0;color:var(--money)}
.earn a:not(.ed-button){font-weight:700;color:var(--money)}
.earn-jump,.earn-next,.earn-end{display:flex;align-items:center;flex-wrap:wrap;gap:12px 24px}
.earn-jump{padding:18px 0;border-block:1px solid var(--line)}
.earn-jump a:last-child{margin-left:auto}
.earn .earn-note{font-size:16px;color:var(--muted);max-width:78ch;padding:24px 0}
.earn-project{align-items:start;border-top:1px solid var(--line);padding:clamp(32px,4vw,60px) 0}
.earn-art{position:sticky;top:18px}
.earn-proof{background:#eff5e9;padding:22px 25px;margin-top:14px;border-radius:9px}
.earn-proof p+h3{margin-top:14px}
.earn-proof p:first-of-type{font:400 clamp(22px,2.1vw,30px)/1.2 var(--serif);margin-top:4px}
.earn ol{padding-left:1.3em;margin:20px 0}
.earn li{padding-left:7px;margin-bottom:12px}
.earn li::marker{font-weight:800;color:var(--money)}
.earn details{border-block:1px solid var(--line);margin:20px 0;padding:14px 0}
.earn summary{color:var(--pine);font-weight:700}
.earn .prompt{margin:15px 0}
.earn [data-prompt]{white-space:pre-line}
.earn-calc{background:var(--pine);border-radius:10px;color:white;padding:clamp(22px,4vw,56px);margin:32px auto}
.earn-calc h2,.earn-calc small{color:white}
.earn-calc p+p,.earn-sources p+p{margin-top:14px}
.earn-fields>div{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:16px auto}
.earn-fields label{font-weight:650;font-size:15px;display:block;min-width:0}
.earn-fields input,.earn-fields select{display:block;width:100%;background:white;padding:11px;border:0;border-radius:5px;color:var(--ink);font:inherit;font-size:16px;margin-top:5px}
.earn-fields output{display:block;background:#DDF4AB;color:#123D2A;font-weight:750;font-size:19px;padding:14px;border-radius:5px;margin-bottom:12px;font-variant-numeric:tabular-nums}
.earn-calc small{font-size:14px;font-weight:400}
.earn-sources,.earn-lesson{max-width:710px;margin:50px auto}
.earn-end{justify-content:center}
.earn-lesson h2{margin-top:42px;font-size:clamp(29px,3.1vw,42px)}
.earn-lesson p+p{margin-top:15px}
.earn-lesson h3{margin:18px 0 5px}
.earn-lesson blockquote{font:400 clamp(21px,2.2vw,28px)/1.38 var(--serif);margin:22px 0;padding:18px 25px;background:#edf5e8;border-left:4px solid var(--money)}
.earn-lesson table{border-collapse:collapse;width:100%;text-align:left;font-variant-numeric:tabular-nums}
.earn-lesson td,.earn-lesson th{padding:12px 9px;vertical-align:top;border-bottom:1px solid var(--line)}
.earn-lesson th,.earn-lesson td{overflow-wrap:normal}.earn-shots th:first-child{white-space:nowrap}.earn-lesson thead{background:var(--pine);color:white}
.earn-lesson input[type=checkbox]{width:18px;height:18px;accent-color:var(--money);flex:none;margin-top:4px}
.earn-lesson label{display:flex;gap:9px;padding:9px 0}
@media(max-width:760px){.earn-cover,.earn-project,.earn-calc{grid-template-columns:minmax(0,1fr);gap:22px}.earn-art{position:static}.earn .earn-art img{aspect-ratio:2/1}.earn-project{display:flex;flex-direction:column}.earn-project>div{width:100%}.earn-project .earn-art{order:2}.earn-cover{padding-top:0}.earn-jump{gap:12px 19px}.earn-jump a:last-child{margin-left:0}.earn-lesson table{font-size:15px}.earn-lesson th,.earn-lesson td{padding:9px 6px}}
@media(max-width:560px){
 .earn-compare,.earn-compare tbody{display:block}
 .earn-compare thead{position:absolute;clip-path:inset(50%);height:1px;width:1px;overflow:hidden}
 .earn-compare tr{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}
 .earn-compare tbody th{grid-column:1/-1;background:var(--pine);color:white}
 .earn-compare td{padding:12px 0 17px}
 .earn-compare td:before{font-weight:700;display:block;color:var(--money);margin-bottom:4px}
 .earn-compare td:nth-child(2):before{content:"Solo writer"}
 .earn-compare td:nth-child(3):before{content:"Agency"}
 .earn-fields label{font-size:14px}
 .earn-fields>div{gap:10px}
}
@media(max-width:370px){.earn-fields>div{grid-template-columns:minmax(0,1fr)}.earn-shots td,.earn-shots th{font-size:14px;padding:9px 4px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
@media print{.earn-art{position:static}.earn img{max-height:200px;object-fit:contain}.earn .prompt button{display:none}}
`;
