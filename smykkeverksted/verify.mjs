import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
new Function(script);
const prefix=script.split("for(const k of Object.keys(defaults))$(k).addEventListener")[0];
const verify=new Function('localStorage','assert',prefix+`
let designs=0,projections=0;
for(const type of Object.keys(options.type))for(const metal of Object.keys(options.metal))for(const stone of Object.keys(options.stone))for(const cut of Object.keys(options.cut))for(const setting of Object.keys(options.setting)){
 const d={...defaults,type,metal,stone,cut,setting};
 const f=meshFor(d);assert.ok(f.length);assert.ok(f.every(x=>x.v.every(v=>v.every(Number.isFinite))));
 for(const [az,el] of [[0,0],[90,45],[-180,-85]]){
  const svg=render3d(d,az,el,1);assert.ok(svg.includes('<polygon'));assert.doesNotMatch(svg,/NaN|undefined|Infinity/);projections++;
 }
 designs++;
}
assert.equal(designs,480);assert.equal(projections,1440);
assert.equal(lessons.length,18);
assert.deepEqual([0,1,2].map(i=>lessons.filter(l=>l.correct===i).length),[6,6,6]);
assert.ok(lessons.every(l=>l.choices.length===3&&l.why&&l.choices[l.correct]));
assert.deepEqual([...passed],[0,1,2,3,4,5]);
assert.equal(saved[0].metal,'silver');assert.equal(read('notes.0',''),'Bevar meg');
for(const c of challenges){assert.ok(matches({...defaults,...c.match},c));for(const k of Object.keys(c.match)){const wrong=Object.keys(options[k]).find(x=>x!==c.match[k]);assert.equal(matches({...defaults,...c.match,[k]:wrong},c),false)}}
return {designs,projections,lessons:lessons.length,challenges:challenges.length};
`);
const storage=new Map([['smykkeverksted.v1.passed','[0,1,2,3,4,5]'],['smykkeverksted.v1.portfolio','[{"type":"ring","metal":"silver","stone":"ruby","cut":"oval","setting":"bezel","width":13,"size":20}]'],['smykkeverksted.v1.notes.0','"Bevar meg"']]);
console.log(verify({getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},assert));

const benchSource=readFileSync(new URL('./bench.js',import.meta.url),'utf8');
const bench=new Function(benchSource+';return globalThis.BenchModel')();
let benchChecks=0;
for(const p of bench.projects){
 let state=bench.normalize({});
 for(let i=0;i<p.steps.length;i++){
  const opts=bench.optionsFor(p.id,i);
  assert.equal(opts.length,3);assert.equal(new Set(opts).size,3);assert.ok(opts.includes(p.steps[i]));benchChecks++;
  for(const wrong of opts.filter(x=>x!==p.steps[i])){
   const bad=bench.advance(state,p.id,wrong);assert.equal(bad.status,'retry');assert.deepEqual(bad.progress,state);benchChecks++;
  }
  const good=bench.advance(state,p.id,p.steps[i]);state=good.progress;assert.equal(state[p.id],i+1);benchChecks++;
  assert.match(bench.illustration(p,i),/<\/svg>$/);
 }
 assert.equal(bench.advance(state,p.id,p.steps[0]).status,'complete');benchChecks++;
 assert.equal(bench.normalize(JSON.parse(JSON.stringify(state)))[p.id],p.steps.length);benchChecks++;
}
assert.equal(benchChecks,194);
assert.equal(bench.projects.length,5);
assert.ok(html.includes('<script src="./bench.js"></script>'));
assert.ok(html.includes('initBench();'));
console.log({benchChecks,projects:bench.projects.length});
