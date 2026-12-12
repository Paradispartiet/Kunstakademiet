import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const allowed=new Set(['index.html','bench.js','lexicon.js','styles.js','economy.js','academy.js','portfolio.js','brand.js','photo.js','beads.js','gemology.js']);
const server=createServer(async(req,res)=>{
 const name=req.url==='/'?'index.html':req.url.slice(1);
 if(!allowed.has(name)){res.writeHead(404);res.end();return}
 try{const bytes=await readFile(new URL('./'+name,import.meta.url));res.writeHead(200,{'Content-Type':name.endsWith('.html')?'text/html; charset=utf-8':'text/javascript; charset=utf-8'});res.end(bytes)}catch{res.writeHead(404);res.end()}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const url='http://127.0.0.1:'+server.address().port;
let browser;
try{
 browser=await chromium.launch({headless:true});
 for(const viewport of [{width:390,height:844},{width:834,height:1194},{width:1280,height:800}]){
  const context=await browser.newContext({viewport,acceptDownloads:true});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  await page.goto(url);
  await page.locator('#preview svg').waitFor();
  assert.ok(await page.locator('#preview polygon').count()>0);
  await page.locator('#view2d').click();
  await page.locator('#metal').selectOption('silver');
  await page.locator('#ornament').selectOption('floral');
  await page.locator('#partAdd').click();
  await page.locator('#partList fieldset select').first().selectOption('pearl');
  assert.equal(await page.locator('#partList fieldset').count(),1);
  await page.locator('#componentAdd').click();
  await page.locator('#componentList fieldset select').first().selectOption('ruby');
  assert.equal(await page.locator('#componentList fieldset').count(),1);
  await page.locator('#save').click();
  const svgDownload=page.waitForEvent('download');await page.locator('#exportSketch').click();assert.equal((await svgDownload).suggestedFilename(),'smykke-skisse.svg');
  for(const name of ['school','practice','bench','lexicon','styles','economy','academy','brand','photo','beads','gemology','gallery']){
   await page.locator('[data-tab="'+name+'"]').click();
   assert.equal(await page.locator('#'+name).isVisible(),true);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'horizontal overflow in '+name);
  }
  assert.equal(await page.locator('#portfolio article').count(),1);
  const backup=page.waitForEvent('download');await page.locator('#exportCollection').click();assert.equal((await backup).suggestedFilename(),'smykkeverksted-kolleksjon.json');
  const raw=await page.evaluate(()=>JSON.parse(localStorage.getItem('smykkeverksted.v1.portfolio')));
  await page.locator('#collectionFile').setInputFiles({name:'backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({schema:'kunstakademiet.smykkeverksted.collection',version:1,designs:[raw[0],{...raw[0],metal:'gold'}]}))});
  await page.waitForFunction(()=>document.querySelectorAll('#portfolio article').length===2);
  await page.reload();await page.locator('[data-tab="gallery"]').click();
  assert.equal(await page.locator('#portfolio article').count(),2);
  await page.locator('#portfolio article').first().getByRole('button',{name:'Åpne i studio'}).click();
  assert.equal(await page.locator('#componentList fieldset select').first().inputValue(),'ruby');
  assert.equal(await page.locator('#partList fieldset select').first().inputValue(),'pearl');
  await page.locator('[data-tab="brand"]').click();
  await page.locator('#brandName').fill('Nordlys');
  await page.locator('#brandName').blur();
  await page.locator('#brandAdd').click();
  assert.equal(await page.locator('#brandProducts article').count(),1);
  const catalog=page.waitForEvent('download');await page.locator('#brandExportCatalog').click();assert.equal((await catalog).suggestedFilename(),'smykkemerke-katalog.html');
  await page.reload();await page.locator('[data-tab="brand"]').click();
  assert.equal(await page.locator('#brandName').inputValue(),'Nordlys');
  assert.equal(await page.locator('#brandProducts article').count(),1);
  await page.locator('[data-tab="photo"]').click();
  await page.locator('#photoSource').selectOption('saved:0');
  await page.locator('#photoBackground').selectOption('charcoal');
  await page.locator('#photoLight').selectOption('dramatic');
  await page.locator('#photoFormat').selectOption('portrait');
  assert.equal(await page.locator('#photoPreview svg').getAttribute('height'),'750');
  const photoDownload=page.waitForEvent('download');await page.locator('#photoExport').click();assert.equal((await photoDownload).suggestedFilename(),'smykke-konseptillustrasjon.svg');
  await page.reload();await page.locator('[data-tab="photo"]').click();
  assert.equal(await page.locator('#photoBackground').inputValue(),'charcoal');
  await page.locator('[data-tab="beads"]').click();
  await page.locator('#beadType').selectOption('bracelet');
  await page.locator('#beadPattern').selectOption('mirror');
  await page.locator('#beadAdd').click();
  assert.equal(await page.locator('#beadMotif fieldset').count(),4);
  assert.equal(await page.locator('#beadPreview [data-bead]').count(),32);
  await page.locator('#beadSave').click();
  assert.equal(await page.locator('#beadGallery article').count(),1);
  const beadDownload=page.waitForEvent('download');await page.locator('#beadExport').click();assert.equal((await beadDownload).suggestedFilename(),'perledesign.svg');
  await page.reload();await page.locator('[data-tab="beads"]').click();
  assert.equal(await page.locator('#beadPattern').inputValue(),'mirror');
  assert.equal(await page.locator('#beadGallery article').count(),1);
  await page.locator('[data-tab="gemology"]').click();
  assert.equal(await page.locator('#gemStones article').count(),12);
  await page.locator('#gemSearch').fill('korund');
  assert.equal(await page.locator('#gemStones article').count(),2);
  assert.equal(await page.locator('#gemNav').getByRole('button',{name:'Korundfamilien',exact:true}).isDisabled(),true);
  await page.locator('#gemArticle .choices button').first().click();
  assert.ok((await page.locator('#gemProgress').textContent()).startsWith('1 / 27'));
  await page.reload();await page.locator('[data-tab="gemology"]').click();
  assert.ok((await page.locator('#gemProgress').textContent()).startsWith('1 / 27'));
  assert.deepEqual(errors,[]);
  await context.close();
  console.log('Browser smoke passed:',viewport.width,viewport.height);
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
