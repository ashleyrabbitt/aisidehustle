// A scenario describes one month in USD. All defaults are editable practice inputs.
const quantity = (label, value = 1) => ({ label, value, step: 1 });
const amount = (label, value) => ({ label, value, step: 'any' });
const pct = (label, value) => ({ label, value, max: 100, step: 'any' });
const cost = amount('Other monthly costs ($)', 10);
const time = amount('Total hours this month, including sales and support', 8);
const model = (fields, calculate) => ({ fields, calculate });
const sale = (unit, count, rate, perUnitCost) =>
  model(
    [
      quantity(unit + ' per month', count),
      amount('Payment per unit ($)', rate),
      amount('Direct cost per unit ($)', perUnitCost),
      cost,
      time,
    ],
    ([n, r, c, f, h]) => [n * r, n * c + f, h]
  );
const service = (unit, price, hours) =>
  model(
    [
      quantity(unit + ' this month'),
      amount('Price per engagement ($)', price),
      amount('Delivery hours per engagement', hours),
      amount('Revision hours per engagement', 1),
      amount('Sales and admin hours this month', 2),
      amount('Monthly tools and subcontractors ($)', 15),
    ],
    ([n, r, h, v, a, c]) => [n * r, c, n * (h + v) + a]
  );
const mixed = (job, ongoing) =>
  model(
    [
      quantity(job + ' this month'),
      amount('Price per one-time job ($)', 150),
      quantity(ongoing + ' this month', 0),
      amount('Fee per ongoing customer ($)', 50),
      cost,
      time,
    ],
    ([n, r, k, p, c, h]) => [n * r + k * p, c, h]
  );
const hourly = (unit = 'Billable hours this month') =>
  model(
    [
      amount(unit, 6),
      amount('Billed per hour ($)', 35),
      amount('Unbilled hours this month', 2),
      cost,
    ],
    ([h, r, u, c]) => [h * r, c, h + u]
  );
const video = model(
  [
    quantity('Monetized views this month', 1000),
    amount('Creator payout per 1,000 views ($)', 2),
    amount('Sponsorship and affiliate income this month ($)', 0),
    amount('Production and tool costs ($)', 15),
    time,
  ],
  ([v, r, a, c, h]) => [(v * r) / 1000 + a, c, h]
);
export const priceModels = {
  'ai-app-builder': mixed('App builds', 'Maintenance clients'),
  'ai-coaching': mixed('Workshops', 'Coaching clients'),
  'ai-sales-outreach': service('Outreach clients', 200, 5),
  'ai-seo-agency': service('Search clients', 200, 6),
  'ai-video-production': sale('Videos delivered', 2, 75, 12),
  'ai-voice-service': sale('Voice projects', 2, 60, 8),
  'app-development': service('Development projects', 300, 9),
  'automation-consultant': service('Automation pilots', 150, 3),
  'chatbot-builder': mixed('Bot setups', 'Maintenance clients'),
  'freelance-writing': service('Writing clients', 125, 4),
  'graphic-design': service('Design projects', 100, 3),
  'newsletter-automation': model(
    [
      quantity('Paid subscribers', 5),
      amount('Monthly price per subscriber ($)', 5),
      quantity('Sponsor placements sold', 1),
      amount('Fee per placement ($)', 20),
      cost,
      time,
    ],
    ([n, p, s, r, c, h]) => [n * p + s * r, c, h]
  ),
  photography: model(
    [
      quantity('Licensed downloads this month', 8),
      amount('Royalty received per download ($)', 2),
      amount('Shoot, equipment and editing costs ($)', 15),
      time,
    ],
    ([n, p, c, h]) => [n * p, c, h]
  ),
  podcast: model(
    [
      quantity('Sponsored episodes this month', 1),
      amount('Sponsor fee per episode ($)', 50),
      amount('Affiliate income this month ($)', 0),
      cost,
      time,
    ],
    ([n, r, a, c, h]) => [n * r + a, c, h]
  ),
  'product-manager-consultant': service('Fractional clients', 300, 8),
  'prompt-marketplace': model(
    [
      quantity('Packs sold', 4),
      amount('Price per pack ($)', 10),
      pct('Marketplace and payment fees (%)', 10),
      cost,
      time,
    ],
    ([n, p, f, c, h]) => [n * p, (n * p * f) / 100 + c, h]
  ),
  'social-media-manager': service('Social media clients', 175, 6),
  'ux-product-designer': hourly(),
  'virtual-assistant': hourly(),
  'web-development': service('Website projects', 250, 7),
  'youtube-automation': video,
  'ai-reseller-operator': model(
    [
      quantity('Items sold', 4),
      amount('Sale price per item ($)', 30),
      amount('Sourcing cost per item ($)', 8),
      pct('Marketplace fees (%)', 10),
      amount('Shipping and supplies per item ($)', 6),
      cost,
      time,
    ],
    ([n, p, b, f, s, c, h]) => [n * p, n * (b + (p * f) / 100 + s) + c, h]
  ),
  'amazon-fba-operator': model(
    [
      quantity('Units sold', 10),
      amount('Sale price ($)', 20),
      amount('Landed cost per unit ($)', 6),
      pct('Referral fee (%)', 15),
      amount('Fulfillment and storage per unit ($)', 4),
      amount('Ads and return allowance per unit ($)', 2),
      cost,
      time,
    ],
    ([n, p, b, f, s, a, c, h]) => [n * p, n * (b + (p * f) / 100 + s + a) + c, h]
  ),
  'etsy-digital-downloads': model(
    [
      quantity('Downloads sold', 5),
      amount('Price per download ($)', 12),
      amount('Listing charges this month ($)', 1),
      pct('Transaction and payment fees combined (%)', 10),
      amount('Fixed payment fee per order ($)', 0.25),
      amount('Ads and tools this month ($)', 5),
      amount('Creation and support hours this month', 4),
    ],
    ([n, p, l, f, v, c, h]) => [n * p, l + n * ((p * f) / 100 + v) + c, h]
  ),
  'daily-cashflow-stack': model(
    [
      amount('Paid task hours completed', 3),
      amount('Actual payout per paid hour ($)', 6),
      amount('Other cash rewards received ($)', 0),
      amount('Required purchases and fees ($)', 2),
      amount('Unpaid search or screening hours', 1),
    ],
    ([h, r, a, c, u]) => [h * r + a, c, h + u]
  ),
  'amazon-kdp-low-content': model(
    [
      quantity('Books sold', 5),
      amount('Retail price per book ($)', 9),
      pct('Applicable royalty rate (%)', 50),
      amount('Print cost per book ($)', 2),
      cost,
      time,
    ],
    ([n, p, f, b, c, h]) => [(n * p * f) / 100, n * b + c, h]
  ),
  'fiverr-ai-pro-stack': model(
    [
      quantity('Orders delivered', 3),
      amount('Average order ($)', 50),
      pct('Seller fees (%)', 20),
      amount('Tools and subcontractors ($)', 10),
      time,
    ],
    ([n, p, f, c, h]) => [n * p, (n * p * f) / 100 + c, h]
  ),
  'tiktok-shop-seller': model(
    [
      quantity('Credited product sales', 5),
      amount('Commission per sale ($)', 3),
      amount('Other live-session payouts ($)', 0),
      amount('Samples and production expenses ($)', 10),
      time,
    ],
    ([n, r, a, c, h]) => [n * r + a, c, h]
  ),
  'faceless-youtube-channel': video,
  'high-ticket-affiliate': model(
    [
      quantity('Approved referrals', 1),
      amount('Commission per referral ($)', 60),
      amount('Recurring commissions this month ($)', 0),
      cost,
      time,
    ],
    ([n, p, r, c, h]) => [n * p + r, c, h]
  ),
  'ai-wrapper-saas': model(
    [
      quantity('Paying users', 5),
      amount('Average subscription ($)', 12),
      amount('API and support cost per user ($)', 3),
      amount('Shared infrastructure and tools ($)', 20),
      time,
    ],
    ([n, p, v, c, h]) => [n * p, n * v + c, h]
  ),
  'ai-content-agency': service('Content clients', 200, 6),
  dropshipping: model(
    [
      quantity('Fulfilled orders', 10),
      amount('Average order ($)', 25),
      amount('Landed product and shipping per order ($)', 12),
      pct('Payment fees (%)', 4),
      amount('Acquisition and returns per order ($)', 5),
      cost,
      time,
    ],
    ([n, p, v, f, a, c, h]) => [n * p, n * (v + (p * f) / 100 + a) + c, h]
  ),
  'online-courses': model(
    [
      quantity('Paid enrollments this month', 4),
      amount('Price per enrollment ($)', 30),
      pct('Platform fees (%)', 8),
      amount('Promotion and hosting ($)', 15),
      time,
    ],
    ([n, p, f, c, h]) => [n * p, (n * p * f) / 100 + c, h]
  ),
  'affiliate-marketing': model(
    [
      quantity('Qualified page visits', 200),
      pct('Merchant click-through (%)', 10),
      pct('Credited purchase rate per click (%)', 5),
      amount('Average approved commission ($)', 8),
      cost,
      time,
    ],
    ([v, k, b, p, c, h]) => [(v * k * b * p) / 10000, c, h]
  ),
};
