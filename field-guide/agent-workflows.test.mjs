import { test } from 'node:test';
import assert from 'node:assert/strict';
import { render } from './pages.mjs';
import { routes } from './content.mjs';

test('the agent example offers one optional reference without replacing the next guide step', () => {
  const page = render(routes.agents);
  const link = 'href="https://southflai.com/agent-team-builder"';
  assert.equal(page.split(link).length - 1, 1);
  assert.ok(page.includes('rel="canonical" href="https://aisidehustle.cc/field-guide/agent-workflows"'));
  const player = page.indexOf('data-flow-switch');
  const recipe = page.indexOf('class="paper robot"');
  const continuation = page.indexOf('<section class="next">');
  assert.ok(player >= 0 && player < recipe && recipe < page.indexOf(link) && page.indexOf(link) < continuation);
  assert.ok(page.slice(continuation).includes('href="' + routes.sell + '">Test the offer'));
  for (const other of Object.values(routes).filter(path => path !== routes.agents)) {
    assert.equal(render(other).includes(link), false, other);
  }
});
