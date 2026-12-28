import test from 'node:test';
import assert from 'node:assert/strict';
import { homePage } from './editorial/magazine.mjs';
import { launchLabNextStep, matcherBody } from './decision/sidehustleJourney.js';

const catalog = JSON.parse(matcherBody({}).match(/id="match-data">([^<]+)</)[1]);
const matches = (...ids) => ids.map(id => ({ item: catalog.find(row => row.id === id) }));
const input = { skills: 'printables private@example.test', budget: '100' };

test('a visitor can choose the free path or the clearly priced course before scrolling past the cover', () => {
  const home = homePage();
  const hero = home.split('</section>')[0];
  assert.ok(hero.includes('href="/assessment/side-hustle"'));
  assert.ok(hero.includes('href="https://aisidehustle.cc/digital-products?placement=live_homepage_launch_lab"'));
  assert.match(hero, /Sell a template or guide · \$97 Launch Lab/);
  assert.ok(home.includes('utm_campaign=two_mondays_jan2027'));
  assert.ok(home.includes('href="/side-hustles"'));
});

test('only the first relevant item gets a buyer test and fixed public links, without reordering matches', () => {
  const options = matches('virtual-assistant', 'etsy-digital-downloads', 'digital-products-empire');
  const before = structuredClone(options);
  const step = launchLabNextStep(options, input);
  assert.equal(step.id, 'etsy-digital-downloads');
  assert.match(step.sample, /print your chart/);
  assert.equal(step.lesson, 'https://aisidehustle.cc/digital-products/lesson-one?placement=live_matcher_lesson');
  assert.equal(step.course, 'https://aisidehustle.cc/digital-products?placement=live_matcher_launch_lab');
  assert.deepEqual(options, before);
  assert.ok(matcherBody({}).includes(launchLabNextStep.toString()));
});

test('the free lesson stands on its own for a zero budget and unrelated skills get no course suggestion', () => {
  const results = matches('rainy-day-activity-packs');
  assert.equal(launchLabNextStep(results, { ...input, budget: '0' }).course, null);
  assert.ok(launchLabNextStep(results, { ...input, budget: '0' }).lesson);
  assert.equal(launchLabNextStep(results, { skills: 'contracts', budget: '1000' }), null);
  assert.equal(launchLabNextStep(results, { skills: 'spreadsheets', budget: '1000' }), null);
  assert.equal(launchLabNextStep(matches('virtual-assistant'), input), null);
});
