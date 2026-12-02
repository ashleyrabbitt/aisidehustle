import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  FIELD_NAMES, DIP_CHOICES, validatePlan, validDate, planSummary,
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
  assert.throws(() => readCheckpoint(JSON.stringify({version: 2, plan: example()})));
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
