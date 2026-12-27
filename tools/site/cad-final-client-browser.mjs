import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const base=process.env.PROJECT_SITE_URL;
assert(base,'PROJECT_SITE_URL must identify the final artifact or actual production origin');
const live=process.env.CAD_FINAL_LIVE==='1';
const expected=['14-amrit-hardware-1','anita-karki','ashok-adhikari','basanti-poudel-baral','harisharan-adhikari','js-buddha-jewelers','narayani-parajuli','suraj-giri'];
const retiredRoutes=["memory-wall/level-1/index.html","memory-wall/pages/index.html","releases/index.html","knowledge-centre/index.html","source/index.html","projects/ashok-adhikari/memory-wall/index.html","projects/narayani-parajuli/memory-wall/index.html","projects/harisharan-adhikari/memory-wall/index.html","projects/basanti-poudel-baral/memory-wall/index.html","projects/js-buddha-jewelers/memory-wall/index.html","projects/14-amrit-hardware-1/memory-wall/index.html","projects/example-empty/memory-wall/index.html","projects/narayani-parajuli/record.html","projects/ashok-adhikari/record.html","projects/basanti-poudel-baral/record.html","research/index.html","research/open-architecture-engine-v0.1/index.html","research/open-architecture-engine-v0.2/index.html","research/open-architecture-engine/index.html","research/open-architecture-engine/v0.2/index.html","templates/project-workspace/index.html","templates/project-workspace/control-tower/index.html","projects/example-empty/index.html"];
if(!live)for(const path of retiredRoutes)assert(!existsSync(join('dist',path)),'Retired file remains: '+path);
const forbidden=/ramachandra[- ]devkota/i;
const registry=JSON.parse(readFileSync('public/data/projects.json','utf8')).projects;
assert.deepEqual(registry.map(p=>p.slug).sort(),expected);
if(!live)assert(!existsSync(join('dist','projects','ramachandra-devkota')),'Retired directory remains in artifact');
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
try{
 for(const width of [390,1440]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  assert.equal((await page.goto(base,{waitUntil:'domcontentloaded'})).status(),200);
  assert.match(await page.locator('h1').innerText(),/Building drawings/);
  assert.equal((await page.goto(new URL('projects/',base).href,{waitUntil:'domcontentloaded'})).status(),200);
  assert.doesNotMatch(await page.locator('body').innerText(),forbidden);
  assert.equal(await page.locator('a[href*="basanti-poudel-baral"]').count()>0,true);
  assert.equal(await page.locator('a[href*="ramachandra-devkota"]').count(),0);
  assert.equal((await page.goto(new URL('memory-wall/',base).href,{waitUntil:'domcontentloaded'})).status(),200);
  assert.match(await page.locator('h1').innerText(),/Project milestones/);
  assert.match(await page.locator('main').innerText(),/Basanti Poudel Baral/);
  assert.match(await page.locator('#workflow').innerText(),/deliberately AI-mediated/);
  assert.match(await page.locator('#project-handover').innerText(),/JP-AAD-NEW-01/);
  assert.match(await page.locator('#project-handover').innerText(),/JP-AAD-RECON-01/);
  assert.equal(await page.locator('#project-handover a[href*="v0.5.0-m01-rc.1"]').count(),1);
  assert.equal(await page.locator('#engines').count(),0,'Internal engine research must not be visible on client milestones');
  assert.doesNotMatch(await page.locator('main').innerText(),/Implemented in isolated research|upstream automatic-join|QA checkpoint|regression test/i);
  assert.match(await page.locator('main').innerText(),/not for construction/);
  if(live)for(const path of retiredRoutes){const response=await page.request.get(new URL(path,base).href,{maxRedirects:0});assert.equal(response.status(),404,'Retired route still public: '+path);}
  assert.doesNotMatch(await page.locator('main').innerText(),forbidden);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  await page.screenshot({path:'/tmp/cad-memory-wall-final-'+width+'.png'});
  const old=await page.request.get(new URL('projects/ramachandra-devkota/',base).href,{maxRedirects:0});
  if(live)assert.equal(old.status(),404,'Retired live route must return HTTP 404');
  else assert.doesNotMatch(await old.text(),/data-project="ramachandra-devkota"/);
  assert.deepEqual(errors,[]);
  await page.close();
 }
}finally{await browser.close();}
console.log('CAD_FINAL_CLIENT_ARTIFACT_PASS',live?'live':'staging');
