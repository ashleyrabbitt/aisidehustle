// All visitors share one employer-board request. No visitor information is sent.
const board = 'https://api.lever.co/v0/postings/weloglobal?mode=json&commitment=Freelance&limit=60';
let cached = [];
let refreshAfter = 0;
let pending;

export function selectRemoteProjects(rows) {
  if (!Array.isArray(rows)) return [];
  const output = [];
  const seen = new Set();
  for (const role of rows) {
    if (role?.workplaceType !== 'remote' || !/freelance|contract|part.time/i.test(role.categories?.commitment)) continue;
    if (!role.text || /talent (pool|network)|general (application|interest)|trainers network|future opportunities/i.test(role.text)) continue;
    if (!/^https:\/\/jobs\.lever\.co\/weloglobal\/[a-f0-9-]+$/.test(role.hostedUrl)) continue;
    const location = role.categories.location || 'See hiring location';
    if (seen.has(location)) continue;
    seen.add(location);
    output.push({title:role.text,label:location+' · '+role.categories.commitment,
      summary:role.categories.department || 'Welo Global',url:role.hostedUrl,action:'View employer posting'});
    if (output.length === 6) break;
  }
  return output;
}

export async function currentProjects() {
  if (Date.now() < refreshAfter) return cached;
  if (!pending) {
    pending = (async () => {
      try {
        const response = await fetch(board, {signal:AbortSignal.timeout(3500),redirect:'error'});
        if (!response.ok) throw new Error('Job board unavailable');
        cached = selectRemoteProjects(await response.json());
        refreshAfter = Date.now() + 6 * 60 * 60 * 1000;
      } catch {
        cached = [];
        refreshAfter = Date.now() + 10 * 60 * 1000;
      }
      return cached;
    })().finally(() => { pending = undefined; });
  }
  return pending;
}
