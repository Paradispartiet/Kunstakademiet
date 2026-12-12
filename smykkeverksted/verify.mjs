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

const lexSource=readFileSync(new URL('./lexicon.js',import.meta.url),'utf8');
const lex=new Function(lexSource+';return globalThis.JewelryLexicon')();
assert.equal(lex.entries.length,38);
assert.equal(new Set(lex.entries.map(e=>e.id)).size,38);
assert.equal(lex.categories.length,6);
let lexChecks=0;
for(const e of lex.entries){
 assert.ok(lex.search(e.title,e.category).some(x=>x.id===e.id));lexChecks++;
 const correct=lex.answer([],e.id,e.answer);assert.equal(correct.status,'correct');assert.deepEqual(correct.progress,[e.id]);lexChecks++;
 for(let i=0;i<3;i++)if(i!==e.answer){assert.equal(lex.answer([],e.id,i).status,'retry');assert.deepEqual(lex.answer([],e.id,i).progress,[]);lexChecks++}
 assert.deepEqual(lex.answer([e.id],e.id,e.answer).progress,[e.id]);lexChecks++;
}
for(const key of Object.keys(bench.tools)){assert.ok(lex.get(key));lexChecks++}
assert.ok(lex.search('solv').some(e=>e.id==='silver'));
assert.ok(lex.search('pave').some(e=>e.id==='pave'));
assert.deepEqual(lex.normalize(['gold','gold','not-real']),['gold']);
assert.deepEqual(lex.studioIds({metal:'silver',stone:'none',cut:'round',setting:'bezel'}),['silver']);
assert.deepEqual(lex.studioIds({metal:'rose',stone:'ruby',cut:'oval',setting:'prong'}),['rose','ruby','oval','prong']);
assert.ok(html.includes('<script src="./lexicon.js"></script>'));
assert.ok(html.includes('initLex();'));
lexChecks+=7;
console.log({lexChecks,articles:lex.entries.length});

const styleSource=readFileSync(new URL('./styles.js',import.meta.url),'utf8');
const styles=new Function(styleSource+';return globalThis.JewelryStyles')();
assert.equal(styles.entries.length,9);
assert.equal(new Set(styles.entries.map(e=>e.id)).size,9);
assert.deepEqual([0,1,2].map(i=>styles.entries.filter(e=>e.answer===i).length),[3,3,3]);
let styleChecks=0;
for(const e of styles.entries){
 assert.ok(e.source.startsWith('https://'));styleChecks++;
 const result=styles.answer([],e.id,e.answer);assert.equal(result.status,'correct');assert.deepEqual(result.progress,[e.id]);styleChecks++;
 for(let i=0;i<3;i++)if(i!==e.answer){assert.equal(styles.answer([],e.id,i).status,'retry');assert.deepEqual(styles.answer([],e.id,i).progress,[]);styleChecks++}
 assert.deepEqual(styles.answer([e.id],e.id,e.answer).progress,[e.id]);styleChecks++;
 const d=styles.template(e.id);assert.deepEqual(d,e.design);d.width=999;assert.equal(styles.template(e.id).width,e.design.width);styleChecks++;
 const valid=new Function('localStorage','d',prefix+'return {design:normalize(d),svg:render(d),mesh:meshFor(d)};')({getItem:()=>null},e.design);
 assert.deepEqual(valid.design,e.design);assert.ok(valid.svg.includes('<svg'));assert.ok(valid.mesh.length);styleChecks++;
}
assert.deepEqual(styles.normalize(['egypt','egypt','unknown']),['egypt']);styleChecks++;
assert.equal(styles.template('unknown'),null);styleChecks++;
assert.ok(html.includes('<script src="./styles.js"></script>'));styleChecks++;
assert.ok(html.includes('initStyles();'));styleChecks++;
assert.equal(styleChecks,67);
console.log({styleChecks,styles:styles.entries.length,templates:styles.entries.length});

const ornamentResult=new Function('localStorage','assert',prefix+`
let designs=0,projections=0;
for(const type of Object.keys(options.type))for(const ornament of Object.keys(options.ornament))for(const finish of Object.keys(options.finish))for(const enamel of Object.keys(options.enamel)){
 const d=normalize({...defaults,type,ornament,finish,enamel,accent:'ruby'});const svg=render(d),faces=meshFor(d);
 assert.ok(faces.length);assert.ok(faces.every(f=>f.v.every(v=>v.every(Number.isFinite))));assert.doesNotMatch(svg,/NaN|undefined|Infinity/);
 for(const [az,el] of [[25,20],[90,60]]){assert.doesNotMatch(render3d(d,az,el,1),/NaN|undefined|Infinity/);projections++}
 designs++;
}
const legacy=normalize({type:'ring',metal:'silver',stone:'ruby',cut:'oval',setting:'bezel',width:13,size:20});
assert.equal(legacy.ornament,'none');assert.equal(legacy.finish,'polished');assert.equal(legacy.accent,'none');assert.equal(legacy.enamel,'none');assert.equal(legacy.inscription,'');
assert.equal(normalize({ornament:'bad',finish:'bad',accent:'bad',enamel:'bad'}).ornament,'none');
assert.equal(normalize({inscription:'A'.repeat(40)}).inscription.length,24);
assert.ok(!render({inscription:'<svg/onload=alert(1)>'}).includes('onload'));
for(const accent of ['diamond','ruby','emerald','sapphire']){assert.ok(meshFor({...defaults,accent}).length>meshFor(defaults).length)}
assert.equal(designs,360);assert.equal(projections,720);
return {designs,projections,legacyPreserved:true};
`)({getItem:()=>null},assert);
console.log({ornamentResult});
