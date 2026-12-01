import { escapeHtml as e } from '../editorial/shared.mjs';

export const relatedTemplates = {
  'vendor-run-sheet': 'virtual-assistant',
  'family-story-editor': 'ai-voice-service',
  'rainy-day-activity-packs': 'etsy-digital-downloads',
  'shop-catalog-cleanup': 'productized-service-builder',
};

export function cameronPanel(book, catalog) {
  const template = relatedTemplates[book.id];
  const fields = [
    ['customer', 'Who will buy?', 'text'],
    ['problem', 'What problem will you solve?', 'text'],
    ['deliverable', 'What will you deliver?', 'text'],
    ['price', 'Test price per pilot or unit', 'number'],
    ['currency', 'Currency code', 'text'],
    ['audienceAccess', 'How can you reach a buyer?', 'text'],
    ['nextMove', 'What will you try first?', 'text'],
  ];
  const inputs = fields
    .map(([name, label, type]) => {
      const control =
        name === 'currency'
          ? '<input required name="currency" maxlength="3" pattern="[A-Z]{3}" value="USD">'
          : type === 'number'
            ? '<input name="price" required type="number" min="0" max="1000000" step="0.01" placeholder="Enter a price, or 0 for a free trial">'
            : '<textarea required name="' + name + '" maxlength="1500" rows="2"></textarea>';
      return '<label>' + label + control + '</label>';
    })
    .join('');
  return `<details id="cameron" class="backup-row"><summary><strong>Launch this offer with Cameron</strong></summary>
    <p>Review the details below to open a private first-offer project in Waymaker. After sign-in, you can create a customer test, three first-week actions, draft outreach and an offer page for review.</p>
    ${template ? '<p>Your project keeps the name ' + e(book.title) + '. Its starting template in Waymaker is ' + e(catalog.find((t) => t.id === template)?.title) + '.</p>' : ''}
    <form id="cameron-form" method="post" action="https://go.waymaker.cx/side-hustle-import" class="plan-fields">
      <input type="hidden" name="hustle" value="${e(book.id)}">${inputs}
      <p>Only the fields shown here and the playbook choice will go to Waymaker. Your prospect list and private notes stay in your plan.</p>
      <button class="btn" type="submit">Review my offer in Waymaker →</button>
    </form></details>`;
}
