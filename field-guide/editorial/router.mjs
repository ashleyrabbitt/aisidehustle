import { earningPages } from './earnings.mjs';
import { newsletterPages } from '../newsletter/render.mjs';
import { portfolioMeta, portfolioPage } from './portfolio-proof.mjs';
import { quoteDeskMeta, quoteDeskPage } from './quote-desk.mjs';
import { pocketPath, pocketWorkshop } from './pocket-workshop.mjs';
import { homePage, articles, reviews, articlePage, reviewPage, guidesPage, reviewsPage } from './magazine.mjs';
import { decisionPaths, decisionPage } from '../decision/playbook.mjs';
export { magazineMeta } from './meta.mjs';
import { pocketProductsPage, remoteWorkPage } from './opportunities.mjs';
import { startMeta, storiesMeta, startPage, founderStoriesPage } from './first-week.mjs';
const pages=new Map([[quoteDeskMeta[0], quoteDeskPage], [startMeta[0], startPage], [storiesMeta[0], founderStoriesPage],['/pocket-products',pocketProductsPage],['/remote-work',remoteWorkPage],[pocketPath,pocketWorkshop],['/',homePage],['/guides',guidesPage],['/program-reviews',reviewsPage],...articles.map(s=>['/guides/'+s.slug,()=>articlePage(s)]),...reviews.map(r=>['/program-reviews/'+r.slug,()=>reviewPage(r)])]);
pages.set(portfolioMeta[0], portfolioPage);
for (const [path, page] of earningPages) pages.set(path, page);
for (const [path, page] of newsletterPages) pages.set(path, page);
const decisions=new Set(decisionPaths);
export function editorialPage(path,params) {
  return pages.get(path)?.() ?? (decisions.has(path)?decisionPage(path,params):null);
}
