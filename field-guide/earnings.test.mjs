import assert from 'node:assert/strict';
import { test } from 'node:test';
import { serveStudio, guidePaths } from './handler.mjs';
import { examples } from './editorial/earning-examples.mjs';
import { earningMeta, netEstimate } from './editorial/earnings.mjs';
import { editorialPage } from './editorial/router.mjs';
import { playbooks } from './decision/catalog.mjs';

function get(url, method='GET') {
  return new Promise((resolve,reject)=>{
    const headers=new Map();
    const res={
      setHeader(key,value){headers.set(key.toLowerCase(),value)},
      end(body){resolve({headers,body})}
    };
    serveStudio({method,url,headers:{}},res,err=>reject(err||new Error(url)));
  });
}
test('three illustrated guides load through the site handler and are discoverable',async()=>{
  for(const [path] of earningMeta){
    assert.equal(guidePaths.filter(x=>x===path).length,1);
    for(const linkFrom of ['/','/guides']){
      assert.ok(editorialPage(linkFrom).includes('href="'+path+'"'),path);
    }
    const {body}=await get(path);
    const canonical='https://aisidehustle.cc'+path;
    assert.ok(body.includes('rel="canonical" href="'+canonical+'"'));
    assert.equal((body.match(/<h1>/g)||[]).length,1);
    const data=JSON.parse(body.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
    assert.equal(data.url,canonical);
    assert.equal(data['@type'],'Article');
    assert.ok(body.includes('id="earn-estimate"'));
    const pictures=[...body.matchAll(/<img src="([^"]+\.webp)"[^>]*alt="([^"]+)"/g)];
    assert.ok(pictures.length);
    for(const [,src] of pictures) {
      const {headers,body:image}=await get(src);
      assert.equal(headers.get('content-type'),'image/webp');
      assert.equal(image.toString('ascii',8,12),'WEBP');
    }
    assert.equal((await get(path,'HEAD')).body,undefined);
  }
});
test('all exercises have a sample, a reusable prompt, and a verified next step',()=>{
  const hub=editorialPage(earningMeta[0][0]);
  assert.equal(new Set(examples.map(x=>x.id)).size,6);
  assert.equal((hub.match(/data-prompt>/g)||[]).length,6);
  for(const x of examples){
    assert.equal(x.steps.length,3);
    assert.ok(hub.includes('href="#'+x.id+'"'));
    assert.ok(hub.includes('id="'+x.id+'"'));
    if(x.plan) assert.ok(playbooks.some(p=>p.id===x.plan));
    if(!x.next[0].startsWith('/blog/'))assert.ok(guidePaths.includes(x.next[0]));
  }
});
test('sample economics include fees, time and losses',()=>{
  assert.deepEqual(examples.map(x=>netEstimate(x.model)),[[135,22.5],[55,22],[120,30],[40,10],[42,21],[60,15]]);
  assert.deepEqual(netEstimate([0,0,5,4]),[-5,-1.25]);
});
test('readers get current platform cautions in relevant playbooks',()=>{
  const page=id=>editorialPage('/side-hustles/'+id,new URLSearchParams());
  assert.match(page('etsy-digital-downloads'),/AI-generated functional instructions/);
  assert.match(page('amazon-kdp-low-content'),/AI-generated text/);
  assert.match(page('fiverr-ai-pro-stack'),/ai-product-video/);
  assert.match(page('ghostwriting-agency'),/linkedin-ghostwriter-vs-agency/);
  assert.match(page('automation-consultant'),/small-business-ai-automation-services/);
  assert.match(editorialPage('/program-reviews/content-rewards'),/\$10\.80/);
  for(const p of playbooks)assert.doesNotMatch(page(p.id),/ShareASale|PlayHT|\[object Object\]/i,p.id);
});
