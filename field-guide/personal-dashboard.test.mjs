import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  FIELD_NAMES, ANNUAL_FIELDS, DIP_CHOICES, validatePlan, validDate, planSummary,
  formatPlan, formatBuildPrompt, readCheckpoint, mountPersonalDashboard, STORAGE_KEY,
} from './assets/personal-dashboard.js';

const blank = () => Object.fromEntries(FIELD_NAMES.map(key => [key, '']));
const example = () => ({
  ...blank(), idea: 'A tutor update template', buyer: 'Independent tutors',
  nextMove: 'Draft one update with fictional notes', metric: 'tests', target: '2',
  reviewDate: '2026-12-09',
});

test('a new draft keeps every optional observation and personality choice unanswered', () => {
  const draft = validatePlan(blank());
  assert.equal(draft.observed, '');
  assert.equal(draft.workStyle, '');
  assert.equal(draft.dipChoice, '');
  assert.match(planSummary(draft).capacity, /not set/);
  assert.throws(() => formatPlan(draft), /idea, a buyer and your next move/);
});

test('unmeasured evidence stays unknown while a real zero survives preview and restore', () => {
  const p = example();
  assert.match(formatPlan(p), /Observed so far: Not measured/);
  p.observed = '0';
  const saved = readCheckpoint(JSON.stringify({version: 1, plan: p}));
  assert.equal(saved.observed, '0');
  assert.match(formatPlan(saved), /Observed so far: 0/);
});

test('weekly capacity requires two valid inputs and uses exact whole-minute arithmetic', () => {
  assert.match(planSummary({...example(), minutes: '15'}).capacity, /not set/);
  assert.equal(planSummary({...example(), minutes: '15', sessions: '2'}).capacity, '2 sessions × 15 minutes = 30 minutes this week.');
  for (const minutes of ['0', '-1', '2e2', 'Infinity', '121', '5.5']) {
    assert.throws(() => validatePlan({...example(), minutes}));
  }
  assert.throws(() => validatePlan({...example(), sessions: '8'}));
  assert.throws(() => validatePlan({...example(), target: '0'}));
  assert.throws(() => validatePlan({...example(), observed: '-1'}));
});

test('each dip response is chosen explicitly and a pause suppresses required work', () => {
  assert.throws(() => validatePlan({...example(), dipSignal: 'time'}, true), /Choose how/);
  for (const dipChoice of Object.keys(DIP_CHOICES)) {
    const p = {...example(), dipSignal: 'time', dipChoice, recoveryMove: 'Write the opening sentence'};
    const next = planSummary(p).nextMove;
    if (dipChoice === 'pause') {
      assert.match(next, /Paused until the 2026-12-09 review/);
      assert.match(next, /No work session is required/);
      assert.doesNotMatch(next, /opening sentence/);
    } else assert.equal(next, 'Write the opening sentence');
    assert.match(formatPlan(p), new RegExp(DIP_CHOICES[dipChoice][0]));
  }
});

test('a valid calendar date is required and leap-day checks work', () => {
  assert.equal(validDate('2028-02-29'), true);
  for (const date of ['2026-02-29', '2026-04-31', '2026-00-01', '2100-01-01', '2026-12-9']) {
    assert.equal(validDate(date), false);
    assert.throws(() => validatePlan({...example(), reviewDate: date}));
  }
});

test('corrupt, oversized, unsupported and untrusted checkpoints are rejected', () => {
  assert.throws(() => readCheckpoint('{oops'));
  assert.throws(() => readCheckpoint(' '.repeat(32001)));
  assert.throws(() => readCheckpoint(JSON.stringify({version: 3, plan: example()})));
  assert.throws(() => readCheckpoint(JSON.stringify({version: 1, plan: {}})));
  assert.throws(() => validatePlan({...example(), workStyle: '__proto__'}));
  assert.throws(() => validatePlan({...example(), dipChoice: 'diagnose'}));
  assert.throws(() => validatePlan({...example(), evidence: 'x'.repeat(1501)}));
  assert.throws(() => validatePlan({...example(), observed: 0}));
  const original = {...example(), direction: '<img src=x onerror=alert(1)>'};
  assert.equal(readCheckpoint(JSON.stringify({version: 1, plan: original})).direction, original.direction);
});

test('a draft may be incomplete, while a usable experiment needs a measurement and review', () => {
  assert.doesNotThrow(() => validatePlan({...blank(), idea: 'A partial idea'}));
  assert.throws(() => validatePlan({...example(), metric: ''}, true), /result to measure/);
  assert.throws(() => validatePlan({...example(), target: ''}, true), /result to measure/);
  assert.throws(() => validatePlan({...example(), reviewDate: ''}, true), /review/);
});

test('the build prompt preserves explicit preferences and requests existing Waymaker records', () => {
  const p = {...example(), workStyle: 'visual', dnaNote: 'I need to see a first draft'};
  const prompt = formatBuildPrompt(p);
  assert.match(prompt, /https:\/\/go.waymaker.cx\/builder-dna/);
  assert.match(prompt, /Reuse existing routine, goal and dip records/);
  assert.match(prompt, /do not invent a score, archetype/);
  assert.match(prompt, /A pause must not generate work/);
  assert.match(prompt, /"workStyle": "visual"/);
  assert.match(prompt, /I need to see a first draft/);
  assert.match(formatPlan(p), /Sketch one screen or sample/);
});

test('annual revenue and profit goals are optional, with blank distinct from zero and loss', () => {
  assert.doesNotMatch(formatPlan(example()), /OPTIONAL ANNUAL DIRECTION/);
  const draft = {...example(), annualOffer: 'A reusable tutor update toolkit'};
  assert.match(formatPlan(draft), /Annual revenue\/sales goal \(USD, before expenses\): Not set/);
  assert.match(formatPlan(draft), /Annual profit goal \(USD, after business expenses, before personal taxes\): Not set/);
  const zero = formatPlan({...draft, annualRevenueGoal: '0', annualProfitGoal: '-0'});
  assert.equal((zero.match(/\$0\.00/g) || []).length, 2);
  assert.doesNotMatch(zero, /-\$0/);
  const targets = formatPlan({...draft, annualRevenueGoal: '1200.25', annualProfitGoal: '-150.50'});
  assert.match(targets, /\$1,200\.25/);
  assert.match(targets, /-\$150\.50/);
  assert.match(targets, /self-chosen targets, not forecasts/);
});

test('annual goals reject nonfinite, exponential, excessive and overprecise amounts', () => {
  for (const annualRevenueGoal of ['-1', 'Infinity', 'NaN', '1e5', '1000000001', '12.345', '0x10']) {
    assert.throws(() => validatePlan({...example(), annualRevenueGoal}));
  }
  for (const annualProfitGoal of ['-1000000001', 'Infinity', '-1e2', '3.14159']) {
    assert.throws(() => validatePlan({...example(), annualProfitGoal}));
  }
  assert.equal(validatePlan({...example(), annualRevenueGoal: '1000000000'}).annualRevenueGoal, '1000000000');
});

test('the experiment and 90-day review dates remain independent in export and recovery', () => {
  const p = {...example(), ninetyDayReviewDate: '2027-03-02', dipChoice: 'pause'};
  const text = formatPlan(p);
  assert.match(text, /Experiment review date: 2026-12-09/);
  assert.match(text, /90-day review date: 2027-03-02/);
  assert.match(planSummary(p).nextMove, /Paused until the 2026-12-09 review/);
  assert.throws(() => validatePlan({...p, ninetyDayReviewDate: '2027-02-29'}));
  assert.doesNotThrow(() => validatePlan({...p, ninetyDayReviewDate: '2028-02-29'}));
  assert.throws(() => validatePlan({...p, reviewDate: ''}, true), /Choose when/);
});

test('version 1 checkpoints gain blank annual fields and version 2 preserves them', () => {
  const legacy = {...example(), observed: '0'};
  for (const key of ANNUAL_FIELDS) delete legacy[key];
  const restored = readCheckpoint(JSON.stringify({version: 1, plan: legacy}));
  assert.equal(restored.observed, '0');
  for (const key of ANNUAL_FIELDS) assert.equal(restored[key], '');
  const updated = {...restored, annualRevenueGoal: '0', annualProfitGoal: '0', annualOffer: 'Tutor toolkit', marketingChannel: 'Referrals', marketingPlan: 'Show one sample and review buyer decisions', ninetyDayReviewDate: '2027-03-02'};
  assert.deepEqual(readCheckpoint(JSON.stringify({version: 2, plan: updated})), updated);
  const missingCore = {...legacy}; delete missingCore.idea;
  assert.throws(() => readCheckpoint(JSON.stringify({version: 1, plan: missingCore})));
});

test('the expanded build prompt teaches re-scoring, chosen health milestones and an illustrative asset scenario', () => {
  const prompt = formatBuildPrompt({...example(), annualOffer: 'Tutor toolkit', marketingChannel: 'Referrals'});
  assert.match(prompt, /current and desired ratings/);
  assert.match(prompt, /explicitly ask the user to re-score all six areas/);
  assert.match(prompt, /choose their own annual health milestones/);
  assert.match(prompt, /annual spending \/ \(user-entered annual withdrawal rate percent \/ 100\)/);
  assert.match(prompt, /Do not supply or recommend a rate/);
  assert.match(prompt, /does not guarantee lifetime income/);
  assert.match(prompt, /public experiment worksheet must not collect health records or account numbers/);
  assert.match(prompt, /"marketingChannel": "Referrals"/);
});

function deviceHarness() {
  const fields = Object.fromEntries(FIELD_NAMES.map(key => [key, {value: ''}]));
  const listeners = {};
  const nodes = {
    'personal-dashboard-form': {
      elements: {namedItem: key => fields[key]},
      addEventListener: (name, fn) => {listeners[name] = fn;},
      reset: () => {for (const field of Object.values(fields)) field.value = '';},
    },
    'personal-dashboard-status': {textContent: ''},
    'personal-dashboard-result': {hidden: true},
    'personal-dashboard-preview': {value:'',focus(){this.focused = true;},select(){this.selected = true;}},
    'personal-dashboard-prompt': {value:'',focus(){this.focused = true;},select(){this.selected = true;}},
  };
  const values = new Map();
  let confirm = true;
  let blocked = false;
  const downloads = [];
  const storage = {
    getItem(key) {if (blocked) throw new Error('Storage blocked');return values.get(key) || null;},
    setItem(key, value) {if (blocked) throw new Error('Storage blocked');values.set(key,value);},
    removeItem(key) {if (blocked) throw new Error('Storage blocked');values.delete(key);},
  };
  const browser = {localStorage: storage, confirm: () => confirm, Blob,
    navigator: {clipboard: {writeText: async () => {throw new Error('Copy blocked');}}},
    URL: {createObjectURL: blob => {downloads.push(blob);return 'blob:test';},revokeObjectURL: () => {}},
    setTimeout: fn => fn(),
  };
  const doc = {getElementById: id => nodes[id],body: {append(){}},
    createElement: () => ({click(){},remove(){}}),
  };
  mountPersonalDashboard(doc, browser);
  return {nodes,values,fields,downloads,
    fill(p) {for (const [key,value] of Object.entries(p)) fields[key].value = value;},
    submit: () => listeners.submit({preventDefault(){}}),
    input: () => listeners.input(),
    click: action => listeners.click({target:{closest: () => ({dataset:{personalAction:action}})}}),
    allowConfirm: value => {confirm = value;},
    blockStorage: value => {blocked = value;},
  };
}

test('the worksheet generates without storing, restores only by request, and protects unsaved edits', async () => {
  const h = deviceHarness();
  h.fill(example()); h.submit();
  assert.equal(h.values.size, 0);
  assert.equal(h.nodes['personal-dashboard-result'].hidden, false);
  await h.click('checkpoint');
  assert.equal(readCheckpoint(h.values.get(STORAGE_KEY)).idea, example().idea);
  h.fill({idea: 'An unsaved replacement'}); h.input();
  assert.equal(h.nodes['personal-dashboard-result'].hidden, true);
  assert.equal(h.nodes['personal-dashboard-preview'].value, '');
  h.allowConfirm(false); await h.click('restore');
  assert.equal(h.fields.idea.value, 'An unsaved replacement');
  h.allowConfirm(true); await h.click('restore');
  assert.equal(h.fields.idea.value, example().idea);
});

test('corrupt or blocked device storage never discards current answers and clear needs confirmation', async () => {
  const h = deviceHarness(); h.fill(example());
  h.values.set(STORAGE_KEY, '{bad'); await h.click('restore');
  assert.equal(h.fields.idea.value, example().idea);
  h.blockStorage(true); await h.click('checkpoint');
  assert.equal(h.fields.idea.value, example().idea);
  assert.match(h.nodes['personal-dashboard-status'].textContent, /current answers are still here/);
  h.blockStorage(false); h.allowConfirm(false); await h.click('clear');
  assert.equal(h.fields.idea.value, example().idea);
  h.allowConfirm(true); await h.click('clear');
  assert.equal(h.fields.idea.value, '');
  assert.equal(h.values.has(STORAGE_KEY), false);
});

test('download uses current answers and a blocked clipboard gives a selectable text fallback', async () => {
  const h = deviceHarness(); h.fill({...example(), observed: '0'});
  await h.click('copy-plan');
  assert.equal(h.nodes['personal-dashboard-preview'].selected, true);
  assert.match(h.nodes['personal-dashboard-status'].textContent, /text is selected/);
  h.fill({nextMove: 'A revised next move'});
  await h.click('download');
  assert.equal(h.downloads.length, 1);
  assert.match(await h.downloads[0].text(), /A revised next move/);
  assert.match(await h.downloads[0].text(), /Observed so far: 0/);
  assert.equal(h.values.size, 0);
});

test('annual choices survive a device checkpoint and export without changing the weekly review', async () => {
  const h = deviceHarness();
  h.fill({...example(), annualRevenueGoal: '0', annualProfitGoal: '0', annualOffer: 'Tutor toolkit', marketingChannel: 'Referrals', marketingPlan: 'Invite two tutors to a sample test', ninetyDayReviewDate: '2027-03-02'});
  await h.click('checkpoint');
  assert.equal(JSON.parse(h.values.get(STORAGE_KEY)).version, 2);
  h.fill({annualRevenueGoal: '200', ninetyDayReviewDate: '2027-04-01'});
  await h.click('restore');
  assert.equal(h.fields.annualRevenueGoal.value, '0');
  assert.equal(h.fields.ninetyDayReviewDate.value, '2027-03-02');
  assert.equal(h.fields.reviewDate.value, '2026-12-09');
  await h.click('download');
  const text = await h.downloads[0].text();
  assert.match(text, /Annual revenue\/sales goal \(USD, before expenses\): \$0\.00/);
  assert.match(text, /Chosen marketing channel: Referrals/);
  assert.match(text, /Marketing plan: Invite two tutors to a sample test/);
  assert.match(text, /90-day review date: 2027-03-02/);
  assert.match(text, /Experiment review date: 2026-12-09/);
});

test('the public worksheet has no fields for health records or an actual investment account', () => {
  assert.equal(FIELD_NAMES.some(key => /health|sleep|marker|account|withdrawal|spending|holding/i.test(key)), false);
});
