import { escapeHtml as e } from './shared.mjs';
import { WORK_STYLES, DIP_SIGNALS, DIP_CHOICES, METRICS } from '../assets/personal-dashboard.js';

const options = (items, placeholder) => `<option value="">${e(placeholder)}</option>` + Object.entries(items).map(([value, label]) => `<option value="${value}">${e(Array.isArray(label) ? label[0] : label)}</option>`).join('');

function experimentWorksheet() {
  return `<form class="personal-form" id="personal-dashboard-form" aria-describedby="personal-dashboard-storage">
    <fieldset><legend>1. Choose a direction that fits you</legend><p>Use your own Builder DNA takeaway, or choose a working preference for this experiment. This worksheet does not assign an archetype.</p>
    <div class="personal-fields">
      <label class="personal-full">What do you want this to make possible? <small>Optional annual direction or personal priority.</small><input name="direction" maxlength="300" placeholder="Make room for a small, repeatable income stream"></label>
      <label>The product or service to test<input name="idea" maxlength="200" placeholder="A weekly client-update template"></label>
      <label>One specific buyer<input name="buyer" maxlength="160" placeholder="Independent tutors who write parent updates"></label>
      <label>How I want to work<select name="workStyle">${options(WORK_STYLES, 'Choose a preference, or leave blank')}</select></label>
      <label>My Builder DNA takeaway <small>Optional: bring a useful strength, working preference or support need from your existing profile.</small><input name="dnaNote" maxlength="300" placeholder="What I want this plan to respect"></label>
    </div></fieldset>
    <fieldset><legend>2. Adopt a routine you can repeat</legend><p>Make the time commitment small enough for the week you actually have.</p>
    <div class="personal-fields">
      <label>My starting cue<input name="cue" maxlength="200" placeholder="After Tuesday’s first coffee, open my sample"></label>
      <label>Minutes per session<input name="minutes" type="number" min="5" max="120" step="1" inputmode="numeric" placeholder="For example, 15"></label>
      <label>Sessions this week<input name="sessions" type="number" min="1" max="7" step="1" inputmode="numeric" placeholder="For example, 2"></label>
      <label>My next move<input name="nextMove" maxlength="300" placeholder="Draft one update using fictional lesson notes"></label>
    </div></fieldset>
    <fieldset><legend>3. Run one experiment and keep the evidence</legend><p>Count what a buyer actually did. An unanswered result stays “not measured”; a real zero stays zero.</p>
    <div class="personal-fields">
      <label>One result to measure<select name="metric">${options(METRICS, 'Choose a result')}</select></label>
      <label>Target for this experiment<input name="target" type="number" min="1" max="100" step="1" inputmode="numeric" placeholder="For example, 3"></label>
      <label>Observed so far <small>Optional. Leave blank until measured.</small><input name="observed" type="number" min="0" max="100" step="1" inputmode="numeric"></label>
      <label>Experiment review date<input name="reviewDate" type="date" min="2000-01-01" max="2099-12-31"></label>
      <label class="personal-full">What happened? <small>Record the date, buyer role and observable response. Keep names and private client details out.</small><textarea name="evidence" maxlength="1500" rows="3" placeholder="Two tutors tried the sample. One asked for a shorter version. No paid orders yet."></textarea></label>
    </div></fieldset>
    <fieldset><legend>4. Choose what helps when momentum dips</legend><p>A dip is a moment to adjust. Choose your own response; this worksheet does not predict why you feel stuck.</p>
    <div class="personal-fields">
      <label>What I noticed<select name="dipSignal">${options(DIP_SIGNALS, 'No obstacle recorded')}</select></label>
      <label>How I want to respond<select name="dipChoice">${options(DIP_CHOICES, 'No response selected')}</select></label>
      <label class="personal-full">My smaller move, learning question or request for help <small>Optional. If you choose “Rest and return”, the plan pauses until the review date.</small><input name="recoveryMove" maxlength="300" placeholder="Rewrite just the opening sentence, then stop"></label>
    </div></fieldset>
    <details class="personal-annual"><summary>Optional: connect this experiment to your year</summary>
      <p>Keep this week’s test small. These optional targets and choices give it direction; they are not earnings forecasts. Leave an unknown goal blank. Enter zero only when zero is your chosen target.</p>
      <div class="personal-fields">
        <label>Annual revenue/sales goal (USD)<small>Before expenses. Revenue is not profit or personal wealth.</small><input name="annualRevenueGoal" type="number" min="0" max="1000000000" step="0.01" inputmode="decimal"></label>
        <label>Annual profit goal (USD)<small>After business expenses, before personal taxes. A negative goal represents a planned loss.</small><input name="annualProfitGoal" type="number" min="-1000000000" max="1000000000" step="0.01" inputmode="decimal"></label>
        <label class="personal-full">Annual offer direction<small>What original offer do you want to develop, for whom, and with what scope?</small><input name="annualOffer" maxlength="300" placeholder="A reusable parent-update toolkit for independent tutors"></label>
        <label>One marketing channel to focus on<input name="marketingChannel" maxlength="160" placeholder="For example, referrals from local tutoring groups"></label>
        <label>90-day review date<small>Separate from the experiment review above. Use it to re-score your six areas and review your wider direction.</small><input name="ninetyDayReviewDate" type="date" min="2000-01-01" max="2099-12-31"></label>
        <label class="personal-full">My marketing plan<small>Name the audience, what you will share or ask, a realistic cadence and the evidence you will review.</small><textarea name="marketingPlan" maxlength="800" rows="3" placeholder="Show one sample to a tutoring group this month, invite two people to test it, then review their feedback and any paid decisions."></textarea></label>
      </div>
    </details>
    <p id="personal-dashboard-storage" class="personal-storage">Your answers stay in this page unless you choose a device checkpoint, copy or download. Device checkpoints are unencrypted and readable by anyone using this browser. Keep account numbers, health details and private client information out. This worksheet does not sync to Waymaker; open your existing tools to make changes there.</p>
    <div class="personal-actions"><button class="ed-button solid" type="submit">Preview my experiment</button><button class="ed-button outline" type="button" data-personal-action="checkpoint">Checkpoint on this device</button><button class="ed-button outline" type="button" data-personal-action="restore">Restore checkpoint</button><button class="ed-button outline" type="button" data-personal-action="clear">Clear worksheet</button></div>
    <p role="status" aria-live="polite" class="personal-status" id="personal-dashboard-status"></p>
    <section class="personal-result" id="personal-dashboard-result" hidden aria-labelledby="personal-dashboard-result-title">
      <h3 id="personal-dashboard-result-title">Your experiment and next move</h3>
      <label for="personal-dashboard-preview">Plan to keep or share</label><textarea id="personal-dashboard-preview" readonly rows="12"></textarea>
      <div class="personal-actions"><button class="ed-button outline" type="button" data-personal-action="download">Download text plan</button><button class="ed-button outline" type="button" data-personal-action="copy-plan">Copy plan</button></div>
      <details><summary>Build an original planner with AI</summary><p>Review the prompt and remove anything you do not want to share before pasting it into an AI tool.</p><label for="personal-dashboard-prompt">Build prompt with my answers</label><textarea id="personal-dashboard-prompt" readonly rows="10"></textarea><div class="personal-actions"><button class="ed-button outline" type="button" data-personal-action="copy-prompt">Copy build prompt</button></div></details>
    </section>
    <noscript><p>The worksheet needs JavaScript to generate, checkpoint and download your plan. You can still read the prompts, write your answers in your own notes, and use the dashboard exercise below.</p></noscript>
  </form>`;
}

export function personalDashboardLab() {
  return `<link rel="stylesheet" href="/studio-assets/personal-dashboard.css"><section id="personal-ai-dashboard" class="personal-lab" aria-labelledby="personal-ai-dashboard-title">
    <p class="overline">Personal AI dashboard · free product lab</p>
    <h2 id="personal-ai-dashboard-title">Build a plan that fits how you build.</h2>
    <p>Your strengths, routines and response to a dip belong in the plan. Start with one buyer experiment you can finish, then use what you learn to build an original Pocket Product.</p>
    <div class="personal-map">
      <article><h3>Builder DNA</h3><p>Bring a takeaway from your existing profile. Choose how it should change this week’s work.</p><a href="https://go.waymaker.cx/builder-dna">Open my Builder DNA →</a></article>
      <article><h3>Routines</h3><p>Choose a starting cue and a realistic amount of time. Use your existing Waymaker routine when it fits.</p><a href="https://go.waymaker.cx/routines">Open my routines →</a></article>
      <article><h3>Dip tracking</h3><p>Notice the obstacle, choose support, and review the result. Resting and reassessing are valid choices.</p><a href="https://go.waymaker.cx/home?scope=you">Open my Waymaker workspace →</a></article>
    </div>
    ${experimentWorksheet()}
    <details class="personal-build"><summary>Build the full personal dashboard and test it as a product</summary><div>
      <p>The worksheet above plans a buyer experiment. Use this build brief to create a fuller personal dashboard with fictional data before testing it with real users.</p>
      <h3>Six modules you can build</h3>
      <ol>
        <li><strong>North Star and future identity:</strong> one annual direction, values, your existing Builder DNA takeaway and a 90-day outcome. Add an annual offer direction and a chosen marketing channel and plan.</li>
        <li><strong>Daily actions and routines:</strong> connect an existing routine, a realistic next move and a weekly experiment review to the chosen outcome. Keep the next test small enough for your available time.</li>
        <li><strong>Money:</strong> separate annual revenue/sales goals before expenses from profit goals after business expenses and before personal taxes. Keep personal income, expenses, cash, investments, other assets and liabilities separate from the business. Calculate personal cash flow or net worth only when the required totals are complete.</li>
        <li><strong>Wellbeing:</strong> let the person choose annual health milestones, units and target dates. A private dashboard can record optional sleep, movement or energy observations with consistent units. Use fictional data in public demos and do not prescribe targets or infer diagnoses.</li>
        <li><strong>Patterns and dips:</strong> record what happened, the chosen recovery response and the result. Reuse Builder DNA, routines and existing dip records when building inside Waymaker. Keep a pause available and avoid claiming that one observation caused another.</li>
        <li><strong>Six-area reflection:</strong> ask for both a current and a desired rating from 1 to 5 for purpose, money, wellbeing, work, support and time. Leave unanswered ratings blank. Schedule an explicit re-score at the chosen 90-day review; preserve the original baseline and desired scores so progress is visible.</li>
      </ol>
      <h3>Connect an annual offer to a weekly test</h3>
      <p>Write the buyer, promised result and scope of the offer you want to develop. Choose one marketing channel and a realistic plan: who will see it, what you will share or ask, how often and what evidence you will record. At each experiment review, inspect the actual response. At the separate 90-day review, re-score the six areas and decide whether the annual offer, targets or routine need to change.</p>
      <h3>An invested-assets scenario to build</h3>
      <p>Let the person enter annual spending and an annual withdrawal-rate assumption of their own. The illustrative calculation is <strong>annual spending ÷ (withdrawal rate percent ÷ 100)</strong>. Use one currency for spending and the resulting asset amount. Leave the rate blank initially; do not suggest a percentage.</p>
      <p>Require complete, finite inputs, nonnegative annual spending, a rate greater than zero and no more than 100%, and a finite result. A blank amount is unknown; an entered zero is zero. Explain that this scenario does not model taxes, inflation, investment returns or longevity and does not guarantee lifetime income. This is a proposed feature for your dashboard, not an account connection or investment recommendation.</p>
      <h3>Try a fictional calculation example</h3>
      <p>A freelance designer wants to make time for a new product. Example monthly personal income: $4,000; expenses: $3,100; cash: $5,000; investments: $3,000; other assets: $2,000; liabilities: $4,000. Expected cash flow: $900; expected net worth: $6,000. If any required value is blank, show unknown, not zero. Her next action is a 30-minute buyer interview; she records sleep and energy separately, without claiming one caused the other.</p>
      <h3>Copy this full-dashboard build prompt</h3>
      <blockquote>Build a responsive, accessible dashboard for a fictional freelancer. Include annual vision, a Builder DNA takeaway, an annual offer and chosen marketing channel/plan, annual revenue/sales and profit goals with their definitions, and one 90-day outcome. For purpose, money, wellbeing, work, support and time, store current and desired 1–5 scores with unanswered values blank. Keep an experiment review date separate from a 90-day re-score date; preserve baseline scores and dated re-scores. Connect dated next moves, existing routines and the five user-chosen dip responses. Let users define their own annual health milestones, units and dates without suggesting health targets. Include manual personal money totals in one currency; calculate cash flow and net worth only from complete inputs. An optional invested-assets scenario divides annual spending by a user-entered annual withdrawal rate divided by 100: no suggested rate, no zero/invalid denominator, no infinite result and no lifetime-income guarantee. Explain that taxes, inflation, returns and longevity are not modeled. Add editable dated history, export, validated import that preserves older checkpoints, and a clear control. Use fictional data in the public prototype. Do not collect health records or account numbers there, infer diagnoses, recommend investments or send automatic messages. Test blanks versus zero, monetary precision, invalid dates/rates, liabilities exceeding assets, re-scoring history, mobile keyboard access, account isolation and export/import.</blockquote>
      <h3>Turn the idea into a small paid offer</h3><div class="personal-offers"><div><h3>Independent creators</h3><p>Weekly income and action planner; test a $9–$19 editable template.</p></div><div><h3>Coaches and consultants</h3><p>Client-directed goal and reflection worksheet; test a $19–$39 original toolkit, without collecting health data.</p></div><div><h3>Busy small-business owners</h3><p>Personal/business money separation and weekly focus dashboard; test a $49–$99 guided setup, not accounting or investment advice.</p></div></div><p>Prices are illustrative hypotheses, not established demand or earnings. Interview three potential buyers, show one sample, ask for a specific paid commitment and measure real payments, fees, refunds and support time before expanding. Never resell another creator’s course or private app.</p><h3>Your seven-day test</h3><ol><li>Day 1: select one buyer and recurring decision.</li><li>Day 2: record three conversations and the current workaround.</li><li>Day 3: build one small module with fictional data.</li><li>Day 4: test calculations, blanks, mobile access and deletion.</li><li>Day 5: watch two people use it without coaching.</li><li>Day 6: write a clear offer, price hypothesis and privacy boundaries.</li><li>Day 7: ask for a paid test and record the result.</li></ol><p>Try the free <a href="https://waymaker.cx/workshop/build-your-idea?utm_source=aisidehustle&amp;utm_medium=referral&amp;utm_campaign=personal_dashboard">Waymaker December 12 workshop</a> to learn AI building. Use the <a href="https://aisidehustle.cc/digital-products?placement=personal_dashboard#course">Digital Product Launch Lab ($97)</a> to turn a validated idea into a product and find buyers, or the <a href="/assessment/side-hustle">free side hustle assessment</a> to compare alternatives.</p>
    </div></details>
    <details class="personal-card" id="grok-buyer-test">
      <summary>Plan a buyer test with Grok</summary>
      <p>Copy the starter prompt, open Grok, and add only the business details you want to share.</p>
      <blockquote>Help me design a seven-day buyer test. I will share one offer, one buyer group, my preferred work routine, and an obstacle if relevant. Ask for missing context. Suggest one sample, one buyer ask, one success signal, and a smaller fallback if I get stuck. Treat demand and pricing as hypotheses.</blockquote>
      <p><a href="https://grok.com/" target="_blank" rel="noopener noreferrer">Open Grok</a></p>
      <h3>Make an NFC experiment card</h3>
      <p>Write the <a href="https://aisidehustle.cc/guides#personal-ai-dashboard">experiment planner link</a> as a URL record on a blank NFC tag. Put it on a sample or desk card and add a QR code for the same link. A tap opens the planner in that phone’s browser.</p>
    </details>
  </section><script type="module" src="/studio-assets/personal-dashboard.js"></script>`;
}
