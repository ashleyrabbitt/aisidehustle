import { button, shell } from './shared.mjs';

export const startMeta = ['/start-here', 'Start a side hustle this week', 'Choose a reachable buyer, make one sample with AI and ask someone to try it.'];
export const storiesMeta = ['/guides/beyond-the-nine-to-five', 'How four side hustles got their start', 'Four founder accounts, the first useful thing each person made and a small experiment you can try.'];

export function startPage() {
  const body = `<div class="ed-wrap editorial-section">
    <div class="page-intro"><span class="overline">Start here</span><h1>What can you test after work this week?</h1>
    <p>By the end of tonight, aim to have one buyer in mind, one sample you could show them, and a question worth asking.</p></div>
    <div class="pick-grid">
      <article class="note-box"><h2>I need an idea</h2><p>Start with a skill you already use and someone you could actually reach this week. Compare three ideas that fit.</p>${button('/shortlist','Find my shortlist','outline')}</article>
      <article class="note-box"><h2>I want to make a product</h2><p>Try a baker’s pickup planner. Work through the numbers, inspect the file and borrow the steps for your own product.</p>${button('/field-guide/pocket-product-workshop','Try the worked example','outline')}</article>
      <article class="note-box"><h2>I have an idea</h2><p>Write a one-sentence offer. Name what the buyer gets, how soon you can deliver it, and what you would charge for a trial.</p>${button('/tools/first-offer','Draft my first offer','outline')}</article>
    </div>
    <div class="read-grid"><nav class="read-side" aria-label="First week"><b>Your first week</b><a href="#tonight">Tonight</a><a href="#agents">Tomorrow</a><a href="#weekend">This weekend</a><a href="#pick">Four ideas to try</a><a href="/my-side-hustles">Reopen a saved plan →</a></nav>
    <article class="read-body"><section id="tonight"><h2>Tonight · Find a task worth repeating</h2><p>Give yourself 20 minutes. Think of the last time someone asked you for help. What did they hand you? What did you give back? Could you tell if another person had done it well?</p>
    <p>For example, a market organizer has eleven vendor emails and an empty setup schedule. She needs each vendor’s arrival time, booth number and unresolved questions on one printable page.</p>
    <p>Ask one organizer, “Can you walk me through how you made the schedule for your last market? Which part did you have to redo?” Write down the actual workaround. If you cannot reach that buyer, pick someone you can.</p></section>
    <section id="agents"><h2>Tomorrow · Give an agent one job you can check</h2><p>Use one AI chat for the draft and a fresh conversation for review. Anonymize the inputs first. You can try the whole handoff with these fictional notes before choosing any tools.</p>
    <div class="note-box"><h3>Source notes</h3><p>Willow Soap confirmed booth B4 and an 8:15 arrival. Pine Prints requested B5. The organizer assigned Pine to B7. Pine has yet to confirm an arrival time.</p></div>
    <h3>1. Draft from the notes</h3><p>Paste the notes and this instruction into your drafting chat.</p><div class="prompt"><blockquote data-prompt>Make a setup sheet with one row per vendor. Include assigned booth, confirmed arrival and a question for the organizer. Mark missing facts “unconfirmed.” Include the phrase in the notes supporting each field.</blockquote><button type="button" data-copy>Copy drafting prompt</button> <span role="status" class="copy-status"></span></div>
    <h3>2. Check the draft against the original</h3><p>Give a second chat the original notes and the draft. Ask it to list every unsupported value, show the source wording, and leave a blank wherever the source is silent.</p>
    <h3>3. Compare with the answer</h3><p>Willow gets B4 at 8:15. Pine gets B7 and an unconfirmed arrival. B5 was a request. If either agent assigned it or invented a time, correct the sheet before sharing. You decide which version the organizer receives.</p>
    <p>Time one comparable schedule by hand and one with AI. Include setup, review and corrections. Count wrong or missing fields in both finished versions. Keep the workflow only if the result meets the same standard and saves enough time to justify the cost. <a href="/guides/measure-ai-time-savings">Run the hourly earnings comparison →</a></p></section>
    <section id="weekend"><h2>This weekend · Watch a buyer try it</h2><p>Send a personal invitation to someone who agreed to see a sample. Try “I made a one-page setup sheet. Could you use it to find two vendors’ arrival times while I watch? Where would you still need to look?”</p>
    <p>Record the first place they hesitate. Fix that point and offer one bounded paid trial for the next event. Log the price offered, their decision, minutes spent, and any support they needed. If they pass, ask what they already use and what makes it good enough.</p>
    <p>Someone pays and uses it again? Try a second buyer. Someone likes it but never uses it? Observe the task again. Nobody has the problem? Pick another task before building a larger product.</p></section>
    <section><h2>Try a service or a digital download</h2><p>For a service, price an <a href="/side-hustles/automation-consultant#price-test">automation pilot</a>, then ask a business owner to walk through the task with you. For a product, try the <a href="/side-hustles/etsy-digital-downloads#price-test">Etsy download calculator</a>, then watch someone open and use your sample.</p><p>Open the starter plan to save your offer. Choose <strong>Launch this offer with Cameron</strong> when you are ready to take your reviewed details into Waymaker.</p></section>
    <section id="pick"><h2>Four small offers you can try</h2><ul>
    <li><a href="/side-hustles/vendor-run-sheet">Market vendor setup sheets</a> for someone who likes untangling logistics.</li>
    <li><a href="/side-hustles/family-story-editor">Family audio keepsakes</a> for a patient listener who enjoys editing.</li>
    <li><a href="/side-hustles/rainy-day-activity-packs">Printable rainy-day activity packs</a> for a teacher, parent or illustrator.</li>
    <li><a href="/side-hustles/shop-catalog-cleanup">Shop catalog cleanups</a> for someone who spots inconsistencies in a spreadsheet.</li></ul>
    <p>Open a playbook and select <strong>Start my plan</strong> to keep your buyer, sample and next action together.</p></section>
    <section><h2>See how someone else began</h2><p>A first customer once bought a budgeting spreadsheet and immediately needed a refund. That business grew into YNAB. The detail worth borrowing is the compatibility test.</p>${button(storiesMeta[0],'Read the founder stories','outline')}</section></article></div></div>`;
  return shell(...startMeta, body);
}

const stories = [
  {
    id: 'pretty-arrow', name: 'Emily McDermott · Pretty Arrow', title: 'A long printable gave way to a small spreadsheet',
    opening: 'After leaving her job, McDermott planned to build a budgeting blog. She tried selling a printable with more than 50 pages. A few people bought it. Looking at what shoppers searched for on Etsy gave her a reason to try a different format.',
    result: 'She spent evenings learning the Google Sheets features her buyer would use. In her Starter Story interview she recalls selling the first monthly budget sheet the day she listed it. That was her experience with one listing.',
    experiment: 'Give one person a paper version of a task and a one-tab sheet. Watch which one they choose the following week. Use their explanation to decide what to build.',
    sources: [['Read McDermott’s interview', 'https://www.starterstory.com/stories/pretty-arrow']],
    next: ['/field-guide/pocket-product-workshop', 'Try a one-tab product']
  },
  {
    id: 'ynab', name: 'Jesse and Julie Mecham · YNAB', title: 'Their first buyer needed a refund',
    opening: 'The Mechams built a household budgeting spreadsheet while they were students. Rent gave the idea a modest target. Could selling a tool they already used bring in an extra $350 a month?',
    result: 'In 2004 Jesse offered the Excel file online. The very first customer used a Mac, and the Windows-only spreadsheet failed them. YNAB’s company timeline records the refund and the later transition from a file to budgeting software.',
    experiment: 'Hand your finished download to somebody who uses a different device. Have them open it from the delivery message and complete the core task. Put the supported format beside your price.',
    sources: [['Read the YNAB timeline', 'https://www.ynab.com/about/timeline']],
    next: ['/field-guide/pocket-product-workshop#first-sale', 'Walk through a delivery test']
  },
  {
    id: 'budget-bytes', name: 'Beth Moncel · Budget Bytes', title: 'A grocery constraint became an editorial idea',
    opening: 'Moncel started documenting affordable meals in 2009 while managing her own budget. A cost attached to a recipe gave readers a practical way to decide what to cook. The idea drew on something she was already doing in her kitchen.',
    result: 'Her work grew into a recipe publication and a cookbook. Her author biography describes fifteen years of sharing recipes, photography and budgeting knowledge. The visible outcome here is a body of published work and a book.',
    experiment: 'Pick a constraint your reader recognizes. Test three recipes, craft projects or outings against it. Publish one with your own receipts or timing notes and ask whether a reader actually tried it.',
    sources: [['Read Moncel’s author biography', 'https://www.budgetbytes.com/author/beth/']],
    next: ['/side-hustles/rainy-day-activity-packs', 'Build a small activity pack']
  },
  {
    id: 'balsamiq', name: 'Peldi Guilizzoni · Balsamiq', title: 'A kitchen table was enough to build the first version',
    opening: 'While working at Adobe and caring for a new baby, Guilizzoni used evenings to build a tool for sketching software screens. An upcoming project deadline gave him a date to aim for and a specific version he wanted ready.',
    result: 'He left Adobe and launched Balsamiq in June 2008. In October he wrote that he had sold a license to his 500th customer. He also described giving licenses to reviewers. Distribution was part of the work.',
    experiment: 'Choose one awkward step in software you know. Sketch an improvement and put it in front of three people who regularly do the task. Ask each to show you their current workaround.',
    sources: [['Read his launch story', 'https://balsamiq.com/blog/personal-whats-your-story-why-start-balsamiq/'], ['Read his 500-customer update', 'https://balsamiq.com/blog/500-customers/']],
    next: ['/side-hustles/validate-in-a-weekend', 'Test a weekend software idea']
  }
];

export function founderStoriesPage() {
  const body = `<div class="ed-wrap editorial-section"><a class="crumb" href="/guides">← All guides</a>
    <div class="page-intro"><span class="overline">Beyond the nine-to-five</span><h1>How four side hustles got their start</h1>
    <p>A printable that barely sold. A refund on day one. An evening at a kitchen table. Here’s what these founders tried first, what happened next, and a small piece you can borrow.</p></div>
    <div class="read-grid"><nav class="read-side" aria-label="Founder stories"><b>Choose a story</b>${stories.map(s => `<a href="#${s.id}">${s.name}</a>`).join('')}</nav>
    <article class="read-body">${stories.map(s => `<section id="${s.id}"><span class="overline">${s.name}</span><h2>${s.title}</h2><p>${s.opening}</p><p>${s.result}</p><p>${s.sources.map(([label, url]) => `<a href="${url}">${label} ↗</a>`).join(' · ')}</p><aside class="note-box"><h3>Your evening experiment</h3><p>${s.experiment}</p><a href="${s.next[0]}">${s.next[1]} →</a></aside></section>`).join('')}
    <section><h2>Which task already shows up in your week?</h2><p>Start there. You can use AI to draft a sample and check it against the original inputs before showing a buyer.</p>${button(startMeta[0],'Plan my first week')}</section></article></div></div>`;
  return shell(...storiesMeta, body);
}
