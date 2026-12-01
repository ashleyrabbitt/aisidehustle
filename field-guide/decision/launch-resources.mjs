import { readFileSync } from 'node:fs';
import { escapeHtml as e } from '../editorial/shared.mjs';
import { priceModels } from './price-models.mjs';
import { buyerTests } from './buyer-tests.mjs';

const stories = JSON.parse(readFileSync(new URL('./launch-stories.json', import.meta.url), 'utf8'));

function formatResult([revenue, costs, hours]) {
  const money = (n) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  const net = revenue - costs;
  const hourly = hours
    ? money(net / hours) + ' per hour before tax.'
    : 'Enter hours to see your hourly return.';
  return (
    'Revenue ' +
    money(revenue) +
    ' · Costs ' +
    money(costs) +
    ' · After costs ' +
    money(net) +
    '. ' +
    hourly
  );
}

function runCalculator(calculate, format) {
  const form = document.querySelector('#pilot-price-form');
  const output = form.querySelector('output');
  const update = () => {
    if (!form.checkValidity()) {
      output.textContent = 'Enter a valid value in every field.';
      return;
    }
    const result = calculate(
      [...form.querySelectorAll('input')].map((input) => input.valueAsNumber)
    );
    output.textContent = result.every(Number.isFinite)
      ? format(result)
      : 'Use smaller values to calculate the result.';
  };
  form.addEventListener('input', update);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    update();
  });
}

function pricing(id) {
  const model = priceModels[id];
  if (!model) return '';
  const fields = model.fields
    .map(
      (f) =>
        `<label>${e(f.label)}<input type="number" min="0" ${f.max ? 'max="' + f.max + '"' : ''} step="${f.step}" value="${f.value}" required></label>`
    )
    .join('');
  return `<section id="price-test" class="calc"><h2>What would you keep from this offer?</h2><p>Try one month in US dollars. Replace the example numbers with your own prices, costs and time. Count sales, revisions and support. Enter zero sales to see the cost of an unsuccessful test.</p>
    <form id="pilot-price-form"><div class="calc-grid">${fields}</div><button type="submit" class="ed-button solid">Calculate my scenario</button> <output aria-live="polite">${e(formatResult(model.calculate(model.fields.map((f) => f.value))))}</output></form>
    ${id === 'etsy-digital-downloads' ? '<p>Fee inputs are examples. Check your country’s processing charges, shop currency, listing renewals and any advertising charges in your own shop. <a href="https://www.etsy.com/legal/fees/">Etsy’s fee policy ↗</a></p>' : ''}
    <script>(${runCalculator.toString()})(${model.calculate.toString()},${formatResult.toString()});</script></section>`;
}

export function launchLinks(id) {
  const links = [
    [priceModels[id], 'price-test', 'Try the pricing calculator'],
    [buyerTests[id], 'buyer-test', 'Test demand with a buyer'],
    [stories[id], 'founder-example', 'Read the founder example'],
  ].filter(([available]) => available);
  return links.length
    ? '<nav aria-label="In this playbook"><ul>' +
        links
          .map(([, anchor, label]) => '<li><a href="#' + anchor + '">' + label + '</a></li>')
          .join('') +
        '</ul></nav>'
    : '';
}

export function launchResources(book) {
  const id = book.id,
    test = buyerTests[id],
    story = stories[id];
  const buyer = test
    ? `<section id="buyer-test"><h2>Will a buyer actually use it?</h2><dl>${test.map((item, i) => `<dt><strong>${['Ask about the last time', 'Show one sample', 'Ask for a decision'][i]}</strong></dt><dd>${e(item)}</dd>`).join('')}</dl><p><a href="/start/${id}#prospects">Record the buyer’s response in my plan →</a></p></section>`
    : '';
  const founder = story
    ? `<section id="founder-example" class="note-box"><span class="overline">From the field</span><h2>${e(story.name)}</h2><p>${e(story.summary)}</p><p><strong>Try this yourself.</strong> ${e(story.experiment)}</p><a href="${e(story.url)}">Read the source ↗</a></section>`
    : '';
  return pricing(id) + buyer + founder;
}
