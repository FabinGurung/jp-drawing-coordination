import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const root=process.env.PROJECT_SITE_URL||'https://fabingurung.github.io/jp-drawing-coordination/';
const project=new URL('projects/ashok-adhikari/',root);
const historical=new URL('cad/aad/multistorey/',root);
historical.searchParams.set('manifest',new URL('data/projects/ashok-adhikari/aad-building-qa02.json',root).pathname);
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
try {
 for(const width of [390,820,1440]){
  const page=await browser.newPage({viewport:{width,height:950}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const retired=new URL('record.html',project);
  const response=await page.request.get(retired.href);
  assert.equal(response.status(),200);
  assert.match(await response.text(),/http-equiv="refresh" content="0;url=index\.html"/i);
  await page.goto(retired.href,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>window.ProjectWorkspace?.getDrawing()?.getState()?.ready,null,{timeout:65000});
  assert.equal(await page.locator('#pw-edition').inputValue(),'v3-7');
  const current=await page.locator('#ashok-engine').evaluate(f=>{
    const s=f.contentWindow.AADStudio.getSnapshot();
    return {revision:s.manifest.revision,walls:s.assembly.counts.wall,models:s.manifest.levels.map(l=>l.model),approved:s.manifest.restrictions.issueForConstruction};
  });
  assert.equal(current.revision,'V3_7_FINAL_ARCHITECTURAL_DRAWINGS_20261117');
  assert.equal(current.walls,46);
  assert.deepEqual(current.models,['aad-gf-model-v3-6-review.json','aad-ff-model-v3-6-review.json']);
  assert.equal(current.approved,false);
  assert.equal((await page.goto(historical.href,{waitUntil:'domcontentloaded'})).status(),200);
  await page.waitForFunction(()=>window.AADStudio?.getSnapshot()?.assembly?.counts?.wall>0,null,{timeout:65000});
  const old=await page.evaluate(()=>{
    const api=window.AADStudio,s=api.getSnapshot(),b=s.assembly;
    return {revision:s.manifest.revision,counts:b.counts,models:s.manifest.levels.map(l=>l.model),
      wallCounts:s.manifest.levels.map(l=>s.models[l.id].floorGraph.walls.length),
      openings:b.elements.filter(e=>e.host).map(e=>api.getOpeningVoidProof(e.id)),
      parity:api.getViewCoordinateProof(b.elements.find(e=>e.kind==='wall'&&e.level==='gf').id)};
  });
  assert.equal(old.revision,'AAD-ASHOK-MODEL-001-R000004');
  assert.deepEqual(old.models,['aad-gf-model-qa02.json','aad-ff-model-qa02.json']);
  assert.deepEqual(old.wallCounts,[25,24]);
  assert.equal(old.counts.wall,49);assert.equal(old.counts.column,28);assert.equal(old.counts.window,18);
  assert.ok(old.counts.furniture>=30);
  assert.equal(old.openings.length,32);
  assert.ok(old.openings.every(h=>h.wallTriangleHitsThroughAperture===0));
  assert.ok(old.parity.mesh&&old.parity.plan&&old.parity.table);
  for(const axis of ['x','z'])for(const target of ['mesh','plan','table'])assert.ok(Math.abs(old.parity.model[axis]-old.parity[target][axis])<.001);
  assert.deepEqual(errors,[]);
  await page.screenshot({path:'/tmp/ashok-qa02-live-edition-'+width+'.png'});
  await page.close();
  console.log('ASHOK_LIVE_EDITION_BINDING_PASS',width,current.revision,old.revision);
 }
}finally{await browser.close();}
