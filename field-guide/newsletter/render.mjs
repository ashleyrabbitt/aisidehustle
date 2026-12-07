import { newsletter } from '../content.mjs';
import { escapeHtml as e, shell } from '../editorial/shared.mjs';
import { issues, newsletterMeta } from './issues.mjs';

const dateLabel = date => new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', {
  month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/New_York',
});
const issuePath = issue => '/newsletter/' + issue.issueDate;
const style = `
.nl-wrap{width:calc(100% - 40px);max-width:760px;margin:0 auto;padding:48px 0 64px}
.nl-wrap p{line-height:1.7}.nl-kicker{color:#356257;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
.nl-wrap h1{font-size:clamp(30px,6vw,46px);line-height:1.12;letter-spacing:-.025em;margin:12px 0 18px;max-width:700px}
.nl-date{color:#5b6862;font-size:14px}.nl-intro{font-size:18px;margin:24px 0 30px}
.nl-back{display:inline-block;margin-bottom:24px;font-size:14px;text-decoration:underline;text-underline-offset:4px}
.nl-items{list-style:none;padding:0;margin:32px 0}.nl-item{display:grid;grid-template-columns:76px minmax(0,1fr);gap:22px;padding:30px 0;border-top:1px solid #dce2da}
.nl-thumb{width:76px;height:76px;border-radius:9px;object-fit:cover}.nl-item h2{font-size:23px;line-height:1.2;margin:7px 0 10px;letter-spacing:-.015em}
.nl-item p{font-size:16px;margin:0 0 12px}.nl-item .nl-kicker{font-size:11px;line-height:1.5;margin:0}.nl-item a{font-weight:700;text-decoration:underline;text-underline-offset:4px}
.nl-item a,.nl-closing a,.nl-issue-card a{overflow-wrap:anywhere}.nl-closing{padding:25px 0;border-top:1px solid #dce2da;font-size:17px}
.nl-author{font-size:14px;color:#5b6862}.nl-subscribe{background:#edf3e9;border:1px solid #dce5d6;border-radius:12px;padding:26px;margin:30px 0}
.nl-subscribe h2{font-size:24px;line-height:1.2;margin:0 0 10px}.nl-subscribe p{margin:0 0 18px;font-size:16px}
.nl-button{display:inline-block;padding:12px 18px;background:#064a36;color:#fff!important;border-radius:5px;font-weight:700;text-decoration:none}
.nl-button:hover{background:#083e2e}.nl-wrap a:focus-visible{outline:3px solid #25896a;outline-offset:4px}
.nl-history{display:flex;flex-wrap:wrap;gap:14px 28px;justify-content:space-between;padding-top:24px;border-top:1px solid #dce2da;font-size:14px}
.nl-editions{list-style:none;padding:0;margin:34px 0}.nl-issue-card{padding:28px 0;border-top:1px solid #dce2da}.nl-issue-card h2{font-size:27px;line-height:1.2;margin:10px 0}
.nl-issue-card p{font-size:16px;margin:12px 0}.nl-read{font-weight:700;text-decoration:underline;text-underline-offset:4px}
@media(max-width:520px){.nl-wrap{padding:32px 0 44px}.nl-item{grid-template-columns:52px minmax(0,1fr);gap:14px;padding:25px 0}.nl-thumb{width:52px;height:52px}.nl-item h2{font-size:21px}.nl-item p{font-size:16px}.nl-subscribe{padding:21px}.nl-wrap h1{font-size:34px}.nl-intro{font-size:17px}}
`;

function subscribe() {
  return `<section class="nl-subscribe" aria-labelledby="nl-subscribe-title"><h2 id="nl-subscribe-title">Get the next issue.</h2><p>Practical AI workflows, small experiments, and ideas you can try with a real buyer.</p><a class="nl-button" href="${e(newsletter)}" data-action="newsletter_open">Get weekly emails <span aria-hidden="true">→</span></a></section>`;
}

export function newsletterIndex() {
  const body = `<div class="nl-wrap"><header><p class="nl-kicker">AI Side Hustle · The weekly newsletter</p><h1>One useful experiment,<br>every week.</h1><p class="nl-intro">Read the latest issue, find an idea to try, or catch up on a previous edition.</p></header>${subscribe()}<ol class="nl-editions" aria-label="Newsletter editions">${issues.map((issue, index) => `<li class="nl-issue-card"><p class="nl-kicker">${index === 0 ? 'Latest issue' : 'Earlier issue'}</p><time class="nl-date" datetime="${issue.issueDate}">Week of ${e(dateLabel(issue.issueDate))}</time><h2><a href="${issuePath(issue)}">${e(issue.title)}</a></h2><p>${e(issue.description)}</p><a class="nl-read" href="${issuePath(issue)}" aria-label="Read the ${e(dateLabel(issue.issueDate))} newsletter">Read this issue <span aria-hidden="true">→</span></a></li>`).join('')}</ol></div>`;
  return shell(...newsletterMeta[0], body, 'hero', { style });
}

export function newsletterIssue(issue) {
  const index = issues.indexOf(issue);
  const older = issues[index + 1];
  const newer = issues[index - 1];
  const replyUrl = 'mailto:info@waymaker.cx?subject=' + encodeURIComponent('AI Side Hustle · ' + issue.issueDate);
  const body = `<article class="nl-wrap"><a class="nl-back" href="/newsletter">← All newsletter editions</a><header><p class="nl-kicker">AI Side Hustle · Weekly ideas</p><p class="nl-date">Week of <time datetime="${issue.issueDate}">${e(dateLabel(issue.issueDate))}</time></p><h1>${e(issue.title)}</h1><p class="nl-author">By ${e(issue.author)}</p><p class="nl-intro">${e(issue.introduction)}</p></header><ol class="nl-items" aria-label="This week’s ideas">${issue.items.map(item => `<li class="nl-item"><img class="nl-thumb" src="/studio-assets/${e(item.image)}.webp" width="76" height="76" loading="lazy" alt=""><section><p class="nl-kicker">${String(item.number).padStart(2, '0')} · ${e(item.label)}</p><h2>${e(item.title)}</h2><p>${e(item.body)}</p><a href="${e(item.link.url)}">${e(item.link.text)} <span aria-hidden="true">↗</span></a></section></li>`).join('')}</ol><section class="nl-closing" aria-label="A question from Ashley"><p>${e(issue.closing)}</p><p><a href="${e(replyUrl)}">Email Ashley <span aria-hidden="true">↗</span></a></p><p class="nl-author">${e(issue.author)}<br>AI Side Hustle</p></section>${subscribe()}<nav class="nl-history" aria-label="Newsletter issues">${older ? `<a href="${issuePath(older)}">← ${e(dateLabel(older.issueDate))}</a>` : ''}<a href="/newsletter">All editions</a>${newer ? `<a href="${issuePath(newer)}">${e(dateLabel(newer.issueDate))} →</a>` : ''}</nav></article>`;
  return shell(issuePath(issue), issue.title, issue.description, body, issue.items[0].image, {
    article: true,
    datePublished: issue.publishedDate,
    dateModified: issue.publishedDate,
    style,
  });
}

export const newsletterPages = [
  ['/newsletter', newsletterIndex],
  ...issues.map(issue => [issuePath(issue), () => newsletterIssue(issue)]),
];
