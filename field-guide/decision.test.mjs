import { test } from 'node:test';
import assert from 'node:assert/strict';
import { playbooks, SIDEHUSTLE_CATALOG } from './decision/catalog.mjs';
import { decisionPage } from './decision/playbook.mjs';
import { rankHustles } from './decision/sidehustleJourney.js';

test('all source templates provide readable local guides, editable starters and the original browser storage key',()=>{
  assert.equal(new Set(playbooks.map(t=>t.id)).size,81);
  let tasks=0, scenarios=0;
  for(const t of playbooks){
    const page=decisionPage('/side-hustles/'+t.id,new URLSearchParams());
    assert.ok(page.includes('/start/'+t.id));
    assert.doesNotMatch(page,/\[object Object\]|href="https:\/\/go\.waymaker\.cx/);
    const start=decisionPage('/start/'+t.id,new URLSearchParams());
    assert.match(start,/aisidehustle-workspace-v1/);
    assert.match(start,/noindex, follow/);
    assert.doesNotMatch(start,/src="\/studio-assets\/studio.js"/);
    tasks+=t.phases.reduce((n,p)=>n+p.tasks.length,0);
    scenarios+=(t.resources.decisionTrees||[]).length;
  }
  assert.equal(tasks,1192);assert.equal(scenarios,97);
});
test('fit reasons exclude filler words and shortest paths do not imply verified income',()=>{
  const ranked=rankHustles(SIDEHUSTLE_CATALOG,{skills:'writing and editing',budget:100,hours:5,experience:'beginner'});
  assert.equal(ranked.length,3);
  assert.ok(ranked.every(row=>row.reasons.every(r=>!r.includes(', and'))));
  assert.match(decisionPage('/shortlist',new URLSearchParams('startingSkill=design&customerAccess=creators')),/Your shortlist/);
  assert.match(decisionPage('/tools/first-offer',new URLSearchParams('hustle=indie-game-dev')),/id="offer-hustle"/);
});

test('launch resources cover their source playbooks and link to real templates', async () => {
  const { priceModels } = await import('./decision/price-models.mjs');
  const { buyerTests } = await import('./decision/buyer-tests.mjs');
  const { relatedTemplates } = await import('./decision/cameron.mjs');
  const ids = new Set(playbooks.map(b => b.id));
  let examples = 0;
  for (const book of playbooks) {
    const page = decisionPage('/side-hustles/'+book.id, new URLSearchParams());
    const plan = decisionPage('/start/'+book.id, new URLSearchParams());
    assert.ok(ids.has(relatedTemplates[book.id] || book.id));
    assert.ok(plan.includes('action="https://go.waymaker.cx/side-hustle-import"'));
    assert.ok(plan.includes('id="cameron-form"'));
    assert.equal(page.includes('id="price-test"'), Boolean(priceModels[book.id]));
    assert.equal(page.includes('id="buyer-test"'), Boolean(buyerTests[book.id]));
    if (page.includes('id="founder-example"')) {
      examples++;
      assert.match(page, /href="https:\/\/[^"]+">Read the source/);
    }
  }
  assert.equal(Object.keys(priceModels).length,35);
  assert.equal(Object.keys(buyerTests).length,22);
  assert.equal(examples,51);
  assert.deepEqual(priceModels['automation-consultant'].calculate([1,150,3,1,2,15]),[150,15,6]);
  assert.deepEqual(priceModels['etsy-digital-downloads'].calculate([5,12,1,10,0.25,5,4]),[60,13.25,4]);
  for (const model of Object.values(priceModels)) {
    assert.deepEqual(model.calculate(model.fields.map(()=>0)),[0,0,0]);
  }
});
