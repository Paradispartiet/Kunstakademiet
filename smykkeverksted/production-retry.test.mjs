import assert from 'node:assert/strict';
import {test} from 'node:test';
import {productionRetryDelays,verifyPublishedManifest} from './production-retry.mjs';
const files=Array.from({length:23},(_,i)=>({path:'file-'+i}));
const harness=checkFile=>{
  const waits=[],rounds=[],calls=[];
  return {waits,rounds,calls,run:(delays=[1,2,3])=>verifyPublishedManifest({files,delays,checkFile:(f,a)=>{calls.push([f.path,a]);return checkFile(f,a);},sleep:async ms=>{waits.push(ms)},report:r=>{rounds.push(r)}})};
};
test('23/23 succeeds immediately',async()=>{const h=harness(()=>({match:true}));const r=await h.run();assert.equal(r.ok,true);assert.equal(r.attempt,1);assert.equal(h.calls.length,23);assert.deepEqual(h.waits,[])});
test('delayed publishing: 22/23 then 23/23',async()=>{const h=harness((f,a)=>({match:a>1||f.path!=='file-0'}));const r=await h.run();assert.equal(r.ok,true);assert.equal(r.attempt,2);assert.deepEqual(h.rounds.map(r=>r.matchingFiles),[22,23]);assert.equal(h.calls.length,46);assert.deepEqual(h.waits,[1])});
test('persistent mismatch is never accepted',async()=>{const h=harness(f=>({match:f.path!=='file-0'}));const r=await h.run();assert.equal(r.ok,false);assert.equal(r.attempt,4);assert.equal(h.calls.length,92);assert.deepEqual(h.waits,[1,2,3])});
test('different mismatches cannot be combined across rounds',async()=>{const h=harness((f,a)=>({match:f.path!=='file-'+(a-1)}));const r=await h.run();assert.equal(r.ok,false);assert.deepEqual(h.rounds.map(r=>r.matchingFiles),[22,22,22,22])});
test('network failure is retried and reported',async()=>{const h=harness((f,a)=>{if(a===1&&f.path==='file-0')throw Error('timeout');return {match:true}});const r=await h.run();assert.equal(r.ok,true);assert.equal(h.rounds[0].results[0].error,'timeout');assert.equal(r.attempt,2)});
test('reject empty and duplicate inventories',async()=>{for(const bad of [[],[files[0],files[0]]])await assert.rejects(verifyPublishedManifest({files:bad,checkFile:()=>({match:true}),sleep:async()=>{}}),/Invalid or empty/)});
test('default retry budget is finite',()=>{assert.equal(productionRetryDelays.length,5);assert.equal(productionRetryDelays.reduce((a,b)=>a+b,0),165000);assert.ok(165000+6*25000<8*60*1000)});
