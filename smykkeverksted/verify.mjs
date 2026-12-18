import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const lexSource=readFileSync(new URL('./lexicon.js',import.meta.url),'utf8');
const lex=new Function(lexSource+';return globalThis.JewelryLexicon')();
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
let studioFrames=0;
for(const type of Object.keys(options.type))for(const stone of Object.keys(options.stone)){
 const looks=new Set();
 for(const metal of Object.keys(options.metal))for(const finish of Object.keys(options.finish)){
  const model=meshFor({...defaults,type,stone,metal,finish});
  const pixels=studioFrame(model,25,20,1,144,96);
  assert.equal(pixels.length,144*96*4);
  let coverage=0,signature=0;
  for(let i=0;i<pixels.length;i+=4){
   if(pixels[i+3])coverage++;
   signature=(Math.imul(signature,31)+pixels[i]*65536+pixels[i+1]*256+pixels[i+2])>>>0;
  }
  assert.ok(coverage>60&&coverage<144*96/2);
  assert.ok(!looks.has(signature),'Metal and finish should affect the visible model');
  looks.add(signature);studioFrames++;
 }
}
assert.equal(studioFrames,612);
assert.equal(designs,1632);assert.equal(projections,4896);
assert.equal(lessons.length,18);
assert.deepEqual([0,1,2].map(i=>lessons.filter(l=>l.correct===i).length),[6,6,6]);
assert.ok(lessons.every(l=>l.choices.length===3&&l.why&&l.choices[l.correct]));
assert.deepEqual([...passed],[0,1,2,3,4,5]);
assert.equal(saved[0].metal,'silver');assert.equal(read('notes.0',''),'Bevar meg');
for(const c of challenges){assert.ok(matches({...defaults,...c.match},c));for(const k of Object.keys(c.match)){const wrong=Object.keys(options[k]).find(x=>x!==c.match[k]);assert.equal(matches({...defaults,...c.match,[k]:wrong},c),false)}}
return {designs,projections,studioFrames,lessons:lessons.length,challenges:challenges.length};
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
let workSketches=0;
for(const project of bench.projects){
 for(let step=0;step<=project.steps.length;step++){
  const sketch=bench.illustration(project,step);
  assert.ok(sketch.includes('data-work-sketch="'+project.id+'"'));
  assert.doesNotMatch(sketch,/undefined|Infinity|NaN|<script|href=/);
  assert.equal(sketch.includes('Fullført'),step===project.steps.length);
  assert.ok(sketch.includes('Planlagt form'));
  workSketches++;
 }
}
assert.equal(workSketches,51);
console.log({workSketches});
assert.equal(bench.projects.length,5);
assert.ok(html.includes('<script src="./bench.js"></script>'));
assert.ok(html.includes('initBench();'));
console.log({benchChecks,projects:bench.projects.length});
assert.deepEqual(bench.qualityCases.map(c=>c.id),bench.projects.map(p=>p.id));
assert.equal(bench.qualityDrawing('unknown'),null);
const drawingValues={
 'silver-band':['18,3 mm'], 'silver-pendant':['23,7 mm'], 'beaded-bracelet':['20 × 8 mm','Lås 15 mm'],
 'bezel-pendant':['6,10 mm','6,25 mm'], 'earring-pair':['3,2 g','3,5 g']
};
for(const c of bench.qualityCases){
 const drawing=bench.qualityDrawing(c.id);
 assert.ok(drawing.includes('data-quality-drawing="'+c.id+'"'));
 assert.match(drawing,/role="img" aria-label="[^"]+"/);
 assert.doesNotMatch(drawing,/NaN|undefined|Infinity|<script|<image|href=/);
 for(const value of drawingValues[c.id]){
  assert.ok(drawing.includes(value+'</text>'),value);
  for(const n of value.match(/\d+(?:,\d+)?/g))assert.ok(c.questions[0].q.includes(n));
 }
}
let caliperReadings=0;
for(const [id,start,stop] of [['silver-band',100,183],['silver-pendant',320,237]]){
 const spec=bench.caliperSpec(id);
 assert.equal(spec.stop,stop);assert.equal(spec.start,start);
 assert.equal(bench.caliperReading(id,NaN),null);
 assert.equal(bench.caliperReading(id,25.5),null);
 const direction=Math.sign(stop-start);
 for(let v=start;v!==stop+direction;v+=direction){
  const reading=bench.caliperReading(id,v);
  assert.equal(reading.opening,v);
  assert.equal(reading.contact,v===stop);
  assert.equal(reading.mm,(v/10).toFixed(1).replace('.',',')+' mm');
  caliperReadings++;
 }
 assert.equal(bench.caliperReading(id,stop+direction).opening,stop);
 assert.equal(bench.caliperReading(id,start-direction).opening,start);
 assert.ok(bench.qualityCases.find(c=>c.id===id).questions[0].q.includes(bench.caliperReading(id,stop).mm));
}
assert.equal(bench.caliperReading('unknown',120),null);
assert.equal(bench.caliperSpec('earring-pair'),null);
assert.equal(caliperReadings,168);
console.log({caliperReadings});
// Fine measurements stop at the specimen in 0.01 mm increments.
let finePositions=0;
for(const [id,start,stop,expected] of [['bezel-opening',510,610,'6,10 mm'],['bezel-stone',725,625,'6,25 mm']]){
 const spec=bench.caliperSpec(id),direction=Math.sign(stop-start);
 assert.equal(spec.start,start);assert.equal(spec.stop,stop);
 for(let v=start;v!==stop+direction;v+=direction){
  const r=bench.caliperReading(id,v);
  assert.equal(r.contact,v===stop);assert.equal(r.opening,v);
  assert.equal(r.mm,(v/100).toFixed(2).replace('.',',')+' mm');
  assert.equal(bench.jawOffset(id,v),v/5);finePositions++;
 }
 assert.equal(bench.caliperReading(id,stop+direction).mm,expected);
 assert.equal(bench.caliperReading(id,start-direction).opening,start);
 assert.equal(bench.caliperReading(id,stop+.1),null);
 assert.ok(bench.qualityCases.find(c=>c.id==='bezel-pendant').questions[0].q.includes(expected));
 assert.doesNotMatch(bench.caliperDiagram(id),/NaN|undefined|Infinity/);
}
assert.equal(finePositions,202);
const emptyScale=bench.weigh(null,'reset');
assert.deepEqual(emptyScale,{side:'empty',zeroed:false,left:null,right:null,mass:12});
for(const side of ['left','right']){
 const other=side==='left'?'right':'left';
 const gross=bench.weigh(emptyScale,side);
 assert.equal(gross.mass,side==='left'?44:47);
 assert.equal(gross[side],null);
 assert.deepEqual(bench.weigh(gross,'tare'),gross);
 const tare=bench.weigh(bench.weigh(gross,'empty'),'tare');
 assert.equal(tare.mass,0);
 const one=bench.weigh(tare,side),two=bench.weigh(one,other);
 assert.equal(one[other],null);assert.equal(two.left,32);assert.equal(two.right,35);
 assert.equal(two.mass,two[other]);assert.equal(bench.weigh(two,'empty').mass,0);
 assert.deepEqual(bench.weigh(two,'reset'),emptyScale);
 assert.ok(bench.qualityCases.find(c=>c.id==='earring-pair').questions[0].q.includes((two.mass/10).toFixed(1).replace('.',',')+' g'));
 assert.doesNotMatch(bench.scaleDrawing(side),/NaN|undefined|Infinity/);
}
const untouched=bench.qualityDossier({});
assert.equal(untouched.passed,0);assert.equal(untouched.total,5);
assert.ok(untouched.orders.every(o=>!o.passed&&o.attempts===0&&o.best===null&&o.last===null));
const practice=bench.qualityDossier({'bezel-pendant':{attempts:2,best:3,last:1},'earring-pair':{attempts:1,best:0,last:0},'bad-id':{attempts:1,best:3,last:3}});
assert.equal(practice.passed,1);assert.equal(practice.total,5);assert.equal(practice.practiceOnly,true);
assert.equal(practice.orders[3].code,'QC-04');assert.equal(practice.orders[3].last,1);assert.equal(practice.orders[3].passed,true);
assert.equal(practice.orders[4].best,0);assert.equal(practice.orders[4].passed,false);
assert.deepEqual(practice.orders.map(o=>o.id),bench.qualityCases.map(c=>c.id));
console.log({finePositions,scaleOrders:2,qualityDossierEntries:practice.total});
let savedQuality={},recordChecks=0;
for(const item of bench.qualityCases){
 const answers=item.questions.map(q=>q.answer);
 const submit=choices=>bench.recordQuality(savedQuality,item.id,bench.gradeQuality(item.id,choices));
 assert.deepEqual(submit([]),savedQuality);
 const prior=savedQuality;
 savedQuality=submit(answers);
 assert.ok(!Object.hasOwn(prior,item.id));
 assert.deepEqual(savedQuality[item.id],{attempts:1,best:3,last:3});
 savedQuality=submit(answers.map(a=>(a+1)%3));
 assert.deepEqual(savedQuality[item.id],{attempts:2,best:3,last:0});
 assert.deepEqual(bench.normalizeQuality(JSON.parse(JSON.stringify(savedQuality))),savedQuality);
 recordChecks+=5;
}
assert.equal(Object.keys(savedQuality).length,5);
assert.deepEqual(bench.recordQuality(savedQuality,'x',{status:'passed',score:3,total:3}),savedQuality);
assert.deepEqual(bench.normalizeQuality({bad:{best:3,last:3,attempts:1},'silver-pendant':null,'silver-band':savedQuality['silver-band']}),{'silver-band':savedQuality['silver-band']});
console.log({qualityRecordChecks:recordChecks+3});
let qualityCombinations=0;
for(const c of bench.qualityCases){
 assert.equal(c.questions.length,3);
 for(const q of c.questions){assert.equal(q.choices.length,3);assert.equal(new Set(q.choices).size,3);assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<3);assert.ok(q.why.length>0);}
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let d=0;d<3;d++){
  const answers=[a,b,d],expected=c.questions.filter((q,i)=>q.answer===answers[i]).length;
  const result=bench.gradeQuality(c.id,answers);
  assert.equal(result.score,expected);assert.equal(result.total,3);assert.equal(result.status,expected===3?'passed':'retry');
  assert.deepEqual(result.results.map(r=>r.correct),c.questions.map((q,i)=>q.answer===answers[i]));qualityCombinations++;
 }
 for(const bad of [null,[],new Array(3),[0,,2],[0,1],[-1,0,0],[0,3,0],[0,0,'1']])assert.equal(bench.gradeQuality(c.id,bad).status,'incomplete');
}
assert.equal(bench.gradeQuality('unknown',[0,1,2]).status,'unknown');assert.equal(qualityCombinations,135);
assert.ok(html.includes('id="benchQuality"'));
console.log({qualityCases:bench.qualityCases.length,qualityQuestions:bench.qualityCases.reduce((n,c)=>n+c.questions.length,0),qualityCombinations});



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

const econSource=readFileSync(new URL('./economy.js',import.meta.url),'utf8');
const econ=new Function(econSource+';return globalThis.JewelryEconomy')();
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7*Math.max(1,Math.abs(b)));
let econChecks=0;
const example={mode:'volume',volume:200,density:10,metalPrice:100,allowance:10,mainStone:200,accentCount:2,accentPrice:50,otherMaterials:30,hours:2,hourly:400,overhead:50,margin:20,tax:25};
const expected={volume:200,mass:2,budgetMass:2.2,metal:220,stones:300,materials:550,labor:800,cost:1400,net:1750,profit:350,tax:437.5,gross:2187.5};
for(const [key,value] of Object.entries(expected)){close(econ.calculate(example)[key],value);econChecks++}
for(const diameter of [12,17,22])for(const width of [1,3,8])for(const thickness of [.5,1.5,3]){
 const r=econ.calculate({mode:'ring',innerDiameter:diameter,width,thickness,density:10});
 close(r.volume,Math.PI*(diameter*thickness+thickness**2)*width);close(r.mass,r.volume*.01);econChecks++;
}
for(const margin of [0,20,50,95])for(const tax of [0,12,25]){const r=econ.calculate({...example,margin,tax});close(r.net*(1-margin/100),r.cost);close(r.gross,r.net*(1+tax/100));econChecks++}
for(const type of ['ring','pendant','earrings','bracelet'])for(const metal of ['gold','silver','rose'])for(const accent of ['none','ruby']){
 const r=econ.fromDesign(example,{type,metal,accent});assert.equal(r.mode,type==='ring'?'ring':'volume');assert.equal(r.density,econ.densities[metal]);assert.equal(r.accentCount,accent==='none'?0:type==='earrings'?4:2);assert.equal(r.mainStone,0);assert.equal(r.metalPrice,0);econChecks++;
}
for(const lesson of econ.lessons){assert.equal(econ.answer([],lesson.id,lesson.answer).status,'correct');assert.deepEqual(econ.answer([lesson.id],lesson.id,lesson.answer).progress,[lesson.id]);econChecks++;for(let i=0;i<3;i++)if(i!==lesson.answer){assert.equal(econ.answer([],lesson.id,i).status,'retry');assert.deepEqual(econ.answer([],lesson.id,i).progress,[]);econChecks++}}
assert.equal(econ.normalize({margin:100,tax:-1,accentCount:2.9,volume:-2}).margin,95);
assert.equal(econ.normalize({tax:-1}).tax,0);
assert.equal(econ.normalize({accentCount:2.9}).accentCount,2);
assert.equal(econ.normalize({volume:-2}).volume,0);
assert.equal(econ.normalize({density:'',metalPrice:null}).density,econ.defaults.density);
assert.deepEqual(econ.normalize(JSON.parse(JSON.stringify(example))),econ.normalize(example));
assert.deepEqual(econ.normalizePassed(['economy-1','economy-1','bad']),['economy-1']);
assert.ok(html.includes('<script src="./economy.js"></script>'));
assert.ok(html.includes('initEconomy();'));
econChecks+=9;
assert.equal(econChecks,102);
console.log({econChecks,economyLessons:econ.lessons.length});

const academySource=readFileSync(new URL('./academy.js',import.meta.url),'utf8');
const academy=new Function(academySource+';return globalThis.JewelryAcademy')();
const metrics={school:18,lexicon:38,design:4,bench:5,styles:9,economy:6,portfolio:3};
let academyChecks=0,acPassed=[];
for(const l of academy.levels){
 const answers=l.questions.map(q=>q.answer);
 assert.equal(academy.status(metrics,acPassed).find(s=>s.id===l.id).ready,true);academyChecks++;
 for(const [key,required] of Object.entries(l.requirements)){const deficit={...metrics,[key]:required-1};assert.equal(academy.submit(deficit,acPassed,l.id,answers).status,'locked');academyChecks++}
 assert.equal(academy.submit(metrics,acPassed,l.id,[]).status,'incomplete');academyChecks++;
 for(let i=0;i<answers.length;i++){const wrong=[...answers];wrong[i]=(wrong[i]+1)%3;const r=academy.submit(metrics,acPassed,l.id,wrong);assert.equal(r.status,'retry');assert.deepEqual(r.passed,acPassed);academyChecks++}
 const good=academy.submit(metrics,acPassed,l.id,answers);assert.equal(good.status,'passed');acPassed=good.passed;academyChecks++;
 assert.equal(academy.status(metrics,acPassed).find(s=>s.id===l.id).certified,true);academyChecks++;
}
assert.equal(academy.status(metrics,acPassed).filter(s=>s.certified).length,4);academyChecks++;
assert.equal(academy.status({...metrics,school:0},acPassed).filter(s=>s.certified).length,0);academyChecks++;
assert.equal(academy.submit(metrics,[],'kolleksjon',[0,1,2]).status,'locked');academyChecks++;
assert.equal(academy.uniqueDesigns([{type:'ring',inscription:'A'},{type:'ring',inscription:'B'},{type:'pendant'}]),2);academyChecks++;
assert.deepEqual(academy.normalize(['grunnkurs','grunnkurs','invalid']),['grunnkurs']);academyChecks++;
assert.ok(html.includes('<script src="./academy.js"></script>'));academyChecks++;
assert.ok(html.includes('initAcademy();'));academyChecks++;
console.log({academyChecks,levels:academy.levels.length,examQuestions:academy.levels.reduce((s,l)=>s+l.questions.length,0)});

const portfolioSource=readFileSync(new URL('./portfolio.js',import.meta.url),'utf8');
const portfolio=new Function(portfolioSource+';return globalThis.JewelryPortfolio')();
const portfolioChecks=new Function('localStorage','assert','portfolio',prefix+`
let checks=0;
const base=normalize(defaults),other=normalize({...base,metal:'silver',ornament:'floral',inscription:'Å & Ø'});
const parse=text=>portfolio.parse(text,defaults,options,normalize);
const encoded=portfolio.exportText([base,other],normalize);
assert.deepEqual(parse(encoded).designs,[base,other]);checks++;
const merged=portfolio.merge([base],parse(encoded).designs,normalize);
assert.deepEqual(merged.designs,[base,other]);assert.equal(merged.added,1);assert.equal(merged.duplicates,1);checks++;
const original=[base];portfolio.merge(original,[other],normalize);assert.equal(original.length,1);checks++;
assert.equal(parse('invalid').ok,false);checks++;
assert.equal(parse(JSON.stringify({schema:portfolio.schema,version:2,designs:[base]})).ok,false);checks++;
assert.equal(parse(JSON.stringify({schema:portfolio.schema,version:1,designs:[base,{...base,metal:'bad'}]})).ok,false);checks++;
for(const [key,value] of [['width',100],['size',null],['type','invalid'],['ornament','bad'],['finish','bad'],['accent','bad'],['enamel','bad'],['inscription','x'.repeat(25)]]){
 assert.equal(parse(JSON.stringify({schema:portfolio.schema,version:1,designs:[{...base,[key]:value}]})).ok,false);checks++;
}
const legacy={type:'ring',metal:'silver',stone:'none',cut:'round',setting:'bezel',width:10,size:24};assert.deepEqual(parse(JSON.stringify({schema:portfolio.schema,version:1,designs:[legacy]})).designs,[normalize(legacy)]);checks++;
assert.equal(parse('x'.repeat(portfolio.maxBytes+1)).ok,false);checks++;
assert.equal(parse(JSON.stringify({schema:portfolio.schema,version:1,designs:Array(501).fill(base)})).ok,false);checks++;
assert.equal(portfolio.merge(Array(500).fill(base),[other],normalize).ok,false);checks++;
assert.ok(!render(other).includes('onload'));checks++;
assert.equal(portfolio.merge([base],[base,base],normalize).duplicates,2);checks++;
return checks;
`)({getItem:()=>null},assert,portfolio);
assert.equal(portfolioChecks,20);
assert.ok(html.includes('<script src="./portfolio.js"></script>'));
assert.ok(html.includes('initPortfolio();'));
console.log({portfolioChecks:portfolioChecks+2});

const brandSource=readFileSync(new URL('./brand.js',import.meta.url),'utf8');
const brand=new Function(brandSource+';return globalThis.JewelryBrand')();
const brandChecks=new Function('localStorage','assert','brand',prefix+`
let checks=0;
const raw={name:'A & <B>',collection:'Vår',tagline:'Form & farge',palette:'noir',mark:'monogram',products:[{id:'a',title:'Ring <script>',description:'<img src=x onerror=alert(1)>',price:1250.55,design:{...defaults,metal:'silver'}}]};
const profile=brand.normalize(raw,normalize);
assert.equal(profile.products[0].price,1250.55);checks++;
assert.equal(profile.products[0].design.metal,'silver');checks++;
assert.deepEqual(brand.normalize(JSON.parse(JSON.stringify(profile)),normalize),profile);checks++;
assert.equal(brand.normalize({palette:'bad',mark:'bad'},normalize).palette,'classic');checks++;
assert.equal(brand.normalize({mark:'bad'},normalize).mark,'diamond');checks++;
for(const palette of Object.keys(brand.palettes))for(const mark of brand.marks){const svg=brand.logo({...profile,palette,mark});assert.ok(svg.includes('<svg'));assert.ok(svg.includes('A &amp; &lt;B&gt;'));assert.ok(!svg.includes('<B>'));checks++}
const catalogHtml=brand.catalog(profile,render);assert.ok(catalogHtml.includes('Ring &lt;script&gt;'));assert.ok(!catalogHtml.includes('<script>'));assert.ok(!catalogHtml.includes('<img'));assert.ok(catalogHtml.includes('Konseptkatalog'));checks++;
for(const [input,expected] of [['',null],[null,null],[-1,0],[12.345,12.35]]){assert.equal(brand.normalize({products:[{...raw.products[0],price:input}]},normalize).products[0].price,expected);checks++}
assert.equal(brand.normalize({products:[raw.products[0],raw.products[0]]},normalize).products.length,1);checks++;
assert.equal(brand.normalize({name:'x'.repeat(100)},normalize).name.length,60);checks++;
let brandProgress=[];for(const l of brand.lessons){for(let i=0;i<3;i++)if(i!==l.answer){assert.equal(brand.answer(brandProgress,l.id,i).correct,false);assert.deepEqual(brand.answer(brandProgress,l.id,i).passed,brandProgress);checks++}brandProgress=brand.answer(brandProgress,l.id,l.answer).passed;assert.ok(brandProgress.includes(l.id));checks++}
assert.equal(brandProgress.length,6);checks++;
return checks;
`)({getItem:()=>null},assert,brand);
assert.ok(html.includes('<script src="./brand.js"></script>'));
assert.ok(html.includes('initBrand();'));
console.log({brandChecks:brandChecks+2,brandLessons:brand.lessons.length});

const photoSource=readFileSync(new URL('./photo.js',import.meta.url),'utf8');
const photo=new Function(photoSource+';return globalThis.JewelryPhoto')();
const photoChecks=new Function('localStorage','assert','photo',prefix+`
let checks=0;
for(const background of Object.keys(photo.backgrounds))for(const light of Object.keys(photo.lights))for(const format of Object.keys(photo.formats)){
 const svg=photo.render(defaults,{background,light,format},meshFor,projectMesh);
 assert.ok(svg.includes('Digital konseptillustrasjon'));
 assert.ok(svg.includes('<polygon'));
 assert.ok(svg.includes('width="'+photo.formats[format].width+'"'));
 assert.ok(!/NaN|Infinity|undefined/.test(svg));checks++;
}
for(const type of Object.keys(options.type))for(const az of [-180,0,180])for(const el of [-85,0,85]){
 const svg=photo.render({...defaults,type},{az,el,zoom:1.25,pedestal:true,shadow:false},meshFor,projectMesh);
 assert.ok(svg.includes('<polygon'));assert.ok(!/NaN|Infinity|undefined/.test(svg));checks++;
}
const a=photo.render(defaults,{light:'soft'},meshFor,projectMesh),b=photo.render(defaults,{light:'dramatic'},meshFor,projectMesh);assert.ok(a!==b);checks++;
const shadow=photo.render(defaults,{shadow:true},meshFor,projectMesh),noShadow=photo.render(defaults,{shadow:false},meshFor,projectMesh);assert.ok(shadow!==noShadow);checks++;
const pedestal=photo.render(defaults,{pedestal:true},meshFor,projectMesh);assert.ok(pedestal!==shadow);checks++;
assert.deepEqual(photo.normalize({background:'bad',light:'bad',format:'bad',az:999,el:-999,zoom:999}),{...photo.defaults,az:180,el:-85,zoom:1.25});checks++;
assert.deepEqual(photo.normalize(JSON.parse(JSON.stringify(photo.defaults))),photo.defaults);checks++;
let progress=[];for(const lesson of photo.lessons){for(let i=0;i<lesson.choices.length;i++){const result=photo.answer(progress,lesson.id,i);assert.equal(result.correct,i===lesson.answer);if(i!==lesson.answer)assert.deepEqual(result.passed,progress);checks++}progress=photo.answer(progress,lesson.id,lesson.answer).passed}
assert.equal(progress.length,4);checks++;
return checks;
`)({getItem:()=>null},assert,photo);
assert.ok(html.includes('<script src="./photo.js"></script>'));
assert.ok(html.includes('initPhoto();'));
console.log({photoChecks:photoChecks+2,photoLessons:photo.lessons.length});

const componentChecks=new Function('localStorage','assert','portfolio',prefix+`
let checks=0;
const base=normalize({...defaults,stone:'none',accent:'none'});
for(const type of Object.keys(options.type))for(const stone of ['diamond','ruby','sapphire','emerald'])for(const cut of Object.keys(options.cut))for(const setting of Object.keys(options.setting)){
 const plain={...base,type},d=normalize({...plain,components:[{stone,cut,setting,size:10,angle:45,side:'both'}]});
 assert.ok(meshFor(d).length>meshFor(plain).length);
 assert.ok(render(d)!==render(plain));assert.ok(!/NaN|Infinity|undefined/.test(render3d(d,25,20,1)));checks++;
}
const comp={stone:'ruby',cut:'oval',setting:'prong',size:13,angle:-45,side:'left'};
const ear={...base,type:'earrings',components:[comp]};
const left=meshFor(ear),right=meshFor({...ear,components:[{...comp,side:'right'}]}),both=meshFor({...ear,components:[{...comp,side:'both'}]});
assert.equal(left.length,right.length);assert.ok(both.length>left.length);assert.ok(JSON.stringify(left)!==JSON.stringify(right));checks++;
const d=normalize({...base,components:[comp,{...comp,size:7,angle:120,stone:'diamond'}]});
assert.deepEqual(normalize(JSON.parse(JSON.stringify(d))),d);checks++;
assert.deepEqual(portfolio.parse(portfolio.exportText([d],normalize),defaults,options,normalize).designs,[d]);checks++;
assert.equal(portfolio.parse(JSON.stringify({schema:portfolio.schema,version:1,designs:[{...d,components:[{...comp,size:99}]}]}),defaults,options,normalize).ok,false);checks++;
assert.equal(normalize({...base,components:Array(15).fill(comp)}).components.length,12);checks++;
assert.equal(normalize({...base,components:[{stone:'none'}]}).components,undefined);checks++;
assert.deepEqual(normalize({...base,components:[]}),base);checks++;
assert.ok(!render3d({...base,components:Array(12).fill(comp)},90,60,1).includes('NaN'));checks++;
return checks;
`)({getItem:()=>null},assert,portfolio);
assert.equal(componentChecks,136);
assert.ok(html.includes('initComponents();'));console.log({componentChecks:componentChecks+1});

const partChecks=new Function('localStorage','assert','portfolio',prefix+`
let checks=0;
const base=normalize({...defaults,stone:'none',accent:'none'});
for(const type of Object.keys(options.type))for(const kind of Object.keys(partKinds))for(const metal of Object.keys(options.metal)){
 const plain={...base,type},d=normalize({...plain,parts:[{kind,metal,size:8,angle:45,side:'both'}]});
 const svg=render(d);assert.ok(svg.includes('data-part="'+kind+'"'));assert.ok(meshFor(d).length>meshFor(plain).length);
 for(const [az,el] of [[25,20],[90,60]])assert.ok(!/NaN|Infinity|undefined/.test(render3d(d,az,el,1)));
 checks++;
}
const p={kind:'chain',metal:'silver',size:9,angle:-45,side:'left'};
const e={...base,type:'earrings',parts:[p]};
assert.ok(meshFor({...e,parts:[{...p,side:'both'}]}).length>meshFor(e).length);checks++;
assert.ok(JSON.stringify(meshFor(e))!==JSON.stringify(meshFor({...e,parts:[{...p,side:'right'}]})));checks++;
const d=normalize({...base,parts:[p,{...p,kind:'pearl',side:'both'}],components:[{stone:'ruby',cut:'oval',setting:'prong',size:13,angle:90,side:'both'}]});
assert.deepEqual(normalize(JSON.parse(JSON.stringify(d))),d);checks++;
assert.deepEqual(portfolio.parse(portfolio.exportText([d],normalize),defaults,options,normalize).designs,[d]);checks++;
for(const change of [{kind:'unknown'},{size:100},{angle:200},{metal:'unknown'},{side:'unknown'}]){const bad={...d,parts:[{...p,...change}]};assert.equal(portfolio.parse(JSON.stringify({schema:portfolio.schema,version:1,designs:[bad]}),defaults,options,normalize).ok,false);checks++}
assert.equal(normalize({...base,parts:Array(20).fill(p)}).parts.length,16);checks++;
assert.deepEqual(normalize({...base,parts:[]}),base);checks++;
assert.equal(normalize({...base,parts:[{kind:'bad'}]}).parts,undefined);checks++;
assert.ok(!/NaN|Infinity|undefined/.test(render3d({...d,parts:Array(16).fill(p)},90,60,1)));checks++;
return checks;
`)({getItem:()=>null},assert,portfolio);
assert.equal(partChecks,85);
assert.ok(html.includes('initParts();'));console.log({partChecks:partChecks+1,partTypes:6});

const beadsSource=readFileSync(new URL('./beads.js',import.meta.url),'utf8');
const beads=new Function(beadsSource+';return globalThis.JewelryBeads')();
let beadChecks=0;
for(const type of ['necklace','bracelet'])for(const pattern of Object.keys(beads.patterns))for(const chain of Object.keys(beads.chains))for(const clasp of Object.keys(beads.clasps))for(const count of [12,13,32,64]){
 const d=beads.normalize({...beads.defaults,type,pattern,chain,clasp,count}),seq=beads.sequence(d),svg=beads.render(d);
 assert.equal(seq.length,count);assert.equal(Object.values(beads.tally(d)).reduce((n,v)=>n+v,0),count);
 assert.equal((svg.match(/data-bead="/g)||[]).length,count);assert.ok(!/NaN|Infinity|undefined/.test(svg));
 if(pattern==='mirror')assert.deepEqual(seq,[...seq].reverse());
 if(pattern==='single')assert.ok(seq.every(p=>JSON.stringify(p)===JSON.stringify(seq[0])));
 beadChecks++;
}
for(const material of Object.keys(beads.materials))for(const shape of Object.keys(beads.shapes)){
 const d=beads.normalize({motif:[{material,shape,size:14}]});assert.ok(beads.render(d).includes('url(#bead-'+material+')'));assert.equal(beads.sequence(d)[0].shape,shape);beadChecks++;
}
assert.deepEqual(beads.normalize(JSON.parse(JSON.stringify(beads.defaults))),beads.defaults);beadChecks++;
assert.equal(beads.normalize({count:1000}).count,64);beadChecks++;
assert.equal(beads.normalize({count:0}).count,12);beadChecks++;
assert.equal(beads.normalize({motif:[]}).motif.length,3);beadChecks++;
assert.equal(beads.normalize({motif:Array(20).fill({material:'pearl'})}).motif.length,8);beadChecks++;
assert.equal(beads.normalize({motif:[{material:'unknown',shape:'unknown',size:100}]}).motif[0].size,14);beadChecks++;
let beadPass=[];for(const l of beads.lessons){for(let i=0;i<3;i++){const r=beads.answer(beadPass,l.id,i);assert.equal(r.correct,i===l.answer);if(i!==l.answer)assert.deepEqual(r.passed,beadPass);beadChecks++}beadPass=beads.answer(beadPass,l.id,l.answer).passed}
assert.equal(beadPass.length,6);beadChecks++;
assert.ok(html.includes('initBeads();'));beadChecks++;
assert.equal(beadChecks,278);
console.log({beadChecks,beadLessons:6});

const gemSource=readFileSync(new URL('./gemology.js',import.meta.url),'utf8');
const gem=new Function(gemSource+';return globalThis.JewelryGemology')();
let gemChecks=0,gemPassed=[];
assert.equal(new Set([...gem.modules,...gem.cases].map(q=>q.id)).size,27);gemChecks++;
assert.equal(gem.stones.length,12);gemChecks++;
assert.equal(gem.levels.length,3);gemChecks++;
for(const l of gem.levels){
 assert.equal(gem.status(gemPassed).find(s=>s.id===l.id).ready,false);gemChecks++;
 for(const id of l.cases){assert.equal(gem.answer(gemPassed,id,gem.get(id).answer).status,'locked');gemChecks++}
 for(const id of l.modules){
  const q=gem.get(id);assert.ok(q.source.startsWith('https://'));gemChecks++;
  for(let i=0;i<3;i++){const r=gem.answer(gemPassed,id,i);assert.equal(r.status,i===q.answer?'correct':'retry');if(i!==q.answer)assert.deepEqual(r.passed,gemPassed);gemChecks++}
  gemPassed=gem.answer(gemPassed,id,q.answer).passed;
 }
 assert.equal(gem.status(gemPassed).find(s=>s.id===l.id).ready,true);gemChecks++;
 for(const id of l.cases){const q=gem.get(id);for(let i=0;i<3;i++){const r=gem.answer(gemPassed,id,i);assert.equal(r.status,i===q.answer?'correct':'retry');if(i!==q.answer)assert.deepEqual(r.passed,gemPassed);gemChecks++}gemPassed=gem.answer(gemPassed,id,q.answer).passed}
 assert.equal(gem.status(gemPassed).find(s=>s.id===l.id).certified,true);gemChecks++;
}
assert.equal(gem.status(gemPassed).filter(s=>s.certified).length,3);gemChecks++;
assert.equal(gem.answer([],gem.cases[8].id,gem.cases[8].answer).status,'locked');gemChecks++;
assert.equal(gem.answer(gemPassed,'unknown',0).status,'invalid');gemChecks++;
assert.equal(gem.answer(gemPassed,'species',-1).status,'invalid');gemChecks++;
assert.deepEqual(gem.normalize(['species','species','unknown']),['species']);gemChecks++;
assert.deepEqual(gem.normalize(JSON.parse(JSON.stringify(gemPassed))),gemPassed);gemChecks++;
assert.ok(html.includes('initGemology();'));gemChecks++;
assert.equal(gemChecks,127);
console.log({gemChecks,gemModules:18,gemCases:9,gemLevels:3});

const lapSource=readFileSync(new URL('./lapidary.js',import.meta.url),'utf8');
const lap=new Function(lapSource+';return globalThis.JewelryLapidary')();
let lapChecks=0;
for(const style of Object.keys(lap.styles))for(const material of Object.keys(lap.materials))for(const table of [40,57,75])for(const crown of [15,55])for(const pavilion of [20,60]){
 const d={style,material,table,crown,pavilion,girdle:8},g=lap.geometry(d),svg=lap.render(d);
 assert.ok(Number.isFinite(g.depth)&&g.depth>0);assert.ok(!/NaN|Infinity|undefined/.test(svg));assert.ok(svg.includes('Sideprofil'));
 if(['rose','cabochon'].includes(style))assert.equal(g.pavilionDepth,0);
 lapChecks++;
}
for(const material of Object.keys(lap.materials))for(const incidence of [0,10,25,35,45,60,89]){
 const d={material,incidence},o=lap.optics(d);assert.equal(o.total,incidence>o.critical);assert.ok(!/NaN|Infinity|undefined/.test(lap.ray(d)));
 if(o.total)assert.equal(o.refracted,null);else assert.ok(Math.abs(Math.sin(o.refracted*Math.PI/180)-o.ri*Math.sin(incidence*Math.PI/180))<1e-9);
 lapChecks++;
}
assert.ok(Math.abs(lap.optics({material:'diamond'}).critical-24.44)<.1);lapChecks++;
assert.equal(lap.geometry({style:'rose'}).table,0);lapChecks++;
assert.equal(lap.geometry({style:'cabochon'}).table,null);lapChecks++;
assert.deepEqual(lap.normalize(JSON.parse(JSON.stringify(lap.defaults))),lap.defaults);lapChecks++;
assert.equal(lap.normalize({pavilion:90}).pavilion,60);lapChecks++;
let lapPassed=[];for(const l of lap.lessons){for(let i=0;i<3;i++){const r=lap.answer(lapPassed,l.id,i);assert.equal(r.correct,i===l.answer);if(i!==l.answer)assert.deepEqual(r.passed,lapPassed);lapChecks++}lapPassed=lap.answer(lapPassed,l.id,l.answer).passed}
for(const t of lap.challenges){assert.ok(lap.matches(t.match,t.id));assert.equal(lap.matches({style:'brilliant'},t.id),false);lapChecks++}
assert.equal(lapPassed.length,8);lapChecks++;
assert.ok(html.includes('initLapidary();'));lapChecks++;
assert.equal(lapChecks,254);
console.log({lapChecks,lapLessons:8,lapChallenges:3});

const bridgeChecks=new Function('localStorage','assert','portfolio','brand','photo',prefix+`
let checks=0;
for(const type of Object.keys(options.type))for(const style of Object.keys(slipStyles))for(const setting of Object.keys(options.setting))for(const table of [40,75])for(const crown of [15,55]){
 const d=normalize({...defaults,type,setting,slip:{style,table,crown,pavilion:60,girdle:8}});
 const svg=render(d),faces=meshFor(d);
 assert.ok(svg.includes('data-slip="'+style+'"'));assert.ok(faces.every(f=>f.v.every(v=>v.every(Number.isFinite))));assert.ok(!/NaN|Infinity|undefined/.test(render3d(d,25,20,1)));
 checks++;
}
const d=normalize({...defaults,slip:{style:'step',table:65,crown:35,pavilion:48,girdle:4}});
assert.deepEqual(portfolio.parse(portfolio.exportText([d],normalize),defaults,options,normalize).designs,[d]);checks++;
assert.deepEqual(brand.normalize({products:[{id:'s',design:d}]},normalize).products[0].design,d);checks++;
assert.ok(!/NaN|Infinity|undefined/.test(photo.render(d,{},meshFor,projectMesh)));checks++;
assert.equal(normalize({...d,stone:'none'}).slip,undefined);checks++;
assert.equal(normalize({...defaults,slip:{style:'bad'}}).slip,undefined);checks++;
assert.deepEqual(normalize({...defaults,slip:null}),defaults);checks++;
for(const change of [{table:99},{style:'bad'},{pavilion:-10},{girdle:0}]){const bad={...d,slip:{...d.slip,...change}};assert.equal(portfolio.parse(JSON.stringify({schema:portfolio.schema,version:1,designs:[bad]}),defaults,options,normalize).ok,false);checks++}
assert.equal(matches(d,{match:{cut:d.cut}}),false);checks++;
const rose=normalizeSlip({style:'rose',table:75,pavilion:60});assert.equal(rose.table,0);assert.equal(rose.pavilion,0);checks++;
const cab=normalizeSlip({style:'cabochon',crown:55});assert.equal(cab.crown,0);checks++;
assert.ok(JSON.stringify(meshFor(d))!==JSON.stringify(meshFor({...d,slip:{...d.slip,table:40}})));checks++;
assert.ok(JSON.stringify(meshFor(d))!==JSON.stringify(meshFor({...d,slip:{...d.slip,pavilion:25}})));checks++;
return checks;
`)({getItem:()=>null},assert,portfolio,brand,photo);
assert.ok(html.includes('initSlipBridge();'));
console.log({bridgeChecks:bridgeChecks+1});

const enamelSource=readFileSync(new URL('./enamel.js',import.meta.url),'utf8');
const enamel=new Function(enamelSource+';return globalThis.JewelryEnamel')();
let enamelChecks=0;
for(const technique of Object.keys(enamel.techniques))for(const motif of Object.keys(enamel.motifs))for(const metal of Object.keys(enamel.metals)){
 const d=enamel.normalize({technique,motif,metal}),svg=enamel.render(d);
 assert.equal(d.colors.length,enamel.motifs[motif].paths.length);
 assert.equal((svg.match(/data-enamel-cell="/g)||[]).length,d.colors.length);
 assert.ok(!/NaN|Infinity|undefined/.test(svg));enamelChecks++;
}
for(const motif of Object.keys(enamel.motifs)){
 const d=enamel.normalize({motif,colors:Array(16).fill('ivory')});
 for(let i=0;i<d.colors.length;i++)for(const color of Object.keys(enamel.palette)){
  const p=enamel.paint(d,i,color,false);assert.equal(p.colors[i],color);assert.ok(p.colors.every((v,j)=>j===i||v===d.colors[j]));assert.equal(d.colors[i],'ivory');enamelChecks++;
 }
 for(let i=0;i<d.colors.length;i++){
  const p=enamel.paint(d,i,'red',true),other=motif==='mosaic'?Math.floor(i/4)*4+3-i%4:motif==='floral'?(3-i+8)%8:[1,0,3,2,5,4,7,6][i];
  assert.equal(p.colors[i],'red');assert.equal(p.colors[other],'red');assert.ok(p.colors.every((v,j)=>j===i||j===other||v==='ivory'));enamelChecks++;
 }
}
for(const t of enamel.tasks){const d=enamel.normalize({technique:t.technique,motif:t.motif,colors:Array.from({length:16},(_,i)=>t.required[i%t.required.length])});assert.ok(enamel.matches(d,t.id));assert.equal(enamel.matches({...d,technique:'painted'},t.id),false);assert.equal(enamel.matches({...d,colors:Array(16).fill('black')},t.id),false);enamelChecks++}
let enamelPassed=[];for(const l of enamel.lessons){for(let i=0;i<3;i++){const r=enamel.answer(enamelPassed,l.id,i);assert.equal(r.correct,i===l.answer);if(i!==l.answer)assert.deepEqual(r.passed,enamelPassed);enamelChecks++}enamelPassed=enamel.answer(enamelPassed,l.id,l.answer).passed}
assert.equal(enamelPassed.length,8);enamelChecks++;
assert.deepEqual(enamel.normalize(JSON.parse(JSON.stringify(enamel.defaults))),enamel.defaults);enamelChecks++;
assert.deepEqual(enamel.paint(enamel.defaults,-1,'red'),enamel.defaults);enamelChecks++;
assert.deepEqual(enamel.paint(enamel.defaults,0,'invalid'),enamel.defaults);enamelChecks++;
assert.ok(html.includes('initEnamel();'));enamelChecks++;
console.log({enamelChecks,enamelLessons:8,enamelTasks:3});

const enamelBridgeChecks=new Function('localStorage','assert','portfolio','brand','photo','enamel',prefix+`
let checks=0;
for(const type of Object.keys(options.type))for(const technique of Object.keys(enamel.techniques))for(const motif of Object.keys(enamel.motifs))for(const metal of Object.keys(enamel.metals)){
 const d=normalize({...defaults,type,enamelPanel:{technique,motif,metal,colors:Array.from({length:16},(_,i)=>Object.keys(enamel.palette)[i%8]),size:16,angle:-90,side:'both'}});
 const model=enamel.panel(d.enamelPanel),faces=meshFor(d),svg=render(d);
 assert.equal(model.fields.length,d.enamelPanel.colors.length);
 assert.ok(svg.includes('data-enamel-panel="'+technique+'"'));
 assert.equal((svg.match(/data-panel-cell="/g)||[]).length,model.fields.length*(type==='earrings'?2:1));
 assert.ok(model.fields.every(f=>faces.some(face=>face.c===f.color&&face.kind==='enamel')));
 assert.ok(faces.every(f=>f.v.every(v=>v.every(Number.isFinite))));
 assert.ok(!/NaN|Infinity|undefined/.test(render3d(d,25,20,1)));checks++;
}
const d=normalize({...defaults,type:'earrings',enamelPanel:{...enamel.defaults,technique:'plique',motif:'floral',size:21,angle:35,side:'left'}});
assert.deepEqual(portfolio.parse(portfolio.exportText([d],normalize),defaults,options,normalize).designs,[d]);checks++;
assert.deepEqual(brand.normalize({products:[{id:'e',design:d}]},normalize).products[0].design,d);checks++;
assert.ok(!/NaN|Infinity|undefined/.test(photo.render(d,{},meshFor,projectMesh)));checks++;
assert.equal((render(d).match(/data-enamel-panel="/g)||[]).length,1);checks++;
assert.equal((render({...d,enamelPanel:{...d.enamelPanel,side:'both'}}).match(/data-enamel-panel="/g)||[]).length,2);checks++;
assert.ok(JSON.stringify(meshFor(d))!==JSON.stringify(meshFor({...d,enamelPanel:{...d.enamelPanel,side:'right'}})));checks++;
assert.equal(enamel.panel(d.enamelPanel).backed,false);checks++;
assert.equal(enamel.panel({...d.enamelPanel,technique:'painted'}).divider,0);checks++;
for(const change of [{size:99},{angle:200},{side:'bad'},{colors:['blue']},{colors:Array(8).fill('bad')},{technique:'bad'},{metal:'bad'}]){
 const bad={...d,enamelPanel:{...d.enamelPanel,...change}};assert.equal(portfolio.parse(JSON.stringify({schema:portfolio.schema,version:1,designs:[bad]}),defaults,options,normalize).ok,false);checks++;
}
assert.deepEqual(normalize({...defaults,enamelPanel:null}),defaults);checks++;
assert.ok(JSON.stringify(meshFor(d))!==JSON.stringify(meshFor({...d,enamelPanel:{...d.enamelPanel,angle:-90}})));checks++;
assert.ok(JSON.stringify(meshFor(d))!==JSON.stringify(meshFor({...d,enamelPanel:{...d.enamelPanel,size:8}})));checks++;
return checks;
`)({getItem:()=>null},assert,portfolio,brand,photo,enamel);
assert.ok(html.includes('initEnamelBridge();'));
console.log({enamelBridgeChecks:enamelBridgeChecks+1});

const engravingSource=readFileSync(new URL('./engraving.js',import.meta.url),'utf8');
const engraving=new Function(engravingSource+';return globalThis.JewelryEngraving')();
let grChecks=0;
for(const technique of Object.keys(engraving.techniques))for(const motif of Object.keys(engraving.motifs))for(const metal of Object.keys(engraving.metals))for(const repeat of [1,5]){
 const d=engraving.normalize({technique,motif,metal,repeat,depth:5,rotation:45}),svg=engraving.render(d),lines=engraving.strokes(d);
 assert.ok(lines.length>0);assert.ok(lines.every(p=>p.length>1&&p.every(v=>v.every(Number.isFinite))));assert.equal((svg.match(/data-engraving-line="/g)||[]).length,lines.length);assert.ok(!/NaN|Infinity|undefined/.test(svg));grChecks++;
}
for(const initials of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'){assert.ok(engraving.strokes({motif:'monogram',initials}).length>0);grChecks++}
assert.equal(engraving.normalize({initials:'<a>b!cd'}).initials,'ABC');grChecks++;
assert.ok(engraving.strokes({motif:'monogram',initials:''}).length>0);grChecks++;
assert.deepEqual(engraving.normalize(JSON.parse(JSON.stringify(engraving.defaults))),engraving.defaults);grChecks++;
let grPassed=[];for(const l of engraving.lessons){for(let i=0;i<3;i++){const r=engraving.answer(grPassed,l.id,i);assert.equal(r.correct,i===l.answer);if(i!==l.answer)assert.deepEqual(r.passed,grPassed);grChecks++}grPassed=engraving.answer(grPassed,l.id,l.answer).passed}
for(const t of engraving.tasks){assert.ok(engraving.matches(t.match,t.id));assert.equal(engraving.matches({motif:'monogram'},t.id),false);grChecks++}
assert.equal(grPassed.length,8);grChecks++;
const grBridgeChecks=new Function('localStorage','assert','portfolio','brand','photo','engraving',prefix+`
let checks=0;
for(const type of Object.keys(options.type))for(const technique of Object.keys(engraving.techniques))for(const motif of Object.keys(engraving.motifs)){
 const d=normalize({...defaults,type,engraving:{technique,motif,metal:'gold',repeat:2,depth:3,rotation:45,size:16,angle:-90,side:'both'}});
 assert.ok(render(d).includes('data-engraving-panel="'+technique+'"'));assert.ok(meshFor(d).length>meshFor({...defaults,type}).length);assert.ok(!/NaN|Infinity|undefined/.test(render3d(d,25,20,1)));checks++;
}
const d=normalize({...defaults,type:'earrings',engraving:{...engraving.defaults,motif:'monogram',initials:'XYZ',size:19,angle:35,side:'left'}});
assert.deepEqual(portfolio.parse(portfolio.exportText([d],normalize),defaults,options,normalize).designs,[d]);checks++;
assert.deepEqual(brand.normalize({products:[{id:'g',design:d}]},normalize).products[0].design,d);checks++;
assert.ok(!/NaN|Infinity|undefined/.test(photo.render(d,{},meshFor,projectMesh)));checks++;
assert.equal((render(d).match(/data-engraving-panel="/g)||[]).length,1);checks++;
assert.equal((render({...d,engraving:{...d.engraving,side:'both'}}).match(/data-engraving-panel="/g)||[]).length,2);checks++;
for(const change of [{size:99},{angle:200},{side:'bad'},{initials:'<x>'},{technique:'bad'},{metal:'bad'},{repeat:2.5}]){
 const bad={...d,engraving:{...d.engraving,...change}};assert.equal(portfolio.parse(JSON.stringify({schema:portfolio.schema,version:1,designs:[bad]}),defaults,options,normalize).ok,false);checks++;
}
assert.deepEqual(normalize({...defaults,engraving:null}),defaults);checks++;
return checks;
`)({getItem:()=>null},assert,portfolio,brand,photo,engraving);
assert.ok(html.includes('initEngravingBridge();'));grChecks++;
console.log({engravingChecks:grChecks+grBridgeChecks,engravingLessons:8,engravingTasks:3});

const filSource=readFileSync(new URL('./filigree.js',import.meta.url),'utf8');
const fil=new Function(filSource+';return globalThis.JewelryFiligree')();
let filChecks=0;
for(const motif of Object.keys(fil.motifs))for(const metal of Object.keys(fil.metals))for(const repeat of [1,4])for(const rotation of [0,90]){
 const d=fil.normalize({motif,metal,repeat,rotation,wire:4,grain:4}),g=fil.geometry(d),svg=fil.render(d);
 assert.ok(g.paths.length+g.grains.length>0);
 assert.ok([...g.paths.flat(),...g.grains].every(p=>p.every(Number.isFinite)));
 assert.equal((svg.match(/data-wire="/g)||[]).length,g.paths.length);
 assert.equal((svg.match(/data-grain="/g)||[]).length,g.grains.length);assert.ok(!/NaN|Infinity|undefined/.test(svg));filChecks++;
}
let filPassed=[];for(const l of fil.lessons){for(let i=0;i<3;i++){const r=fil.answer(filPassed,l.id,i);assert.equal(r.correct,i===l.answer);if(i!==l.answer)assert.deepEqual(r.passed,filPassed);filChecks++}filPassed=fil.answer(filPassed,l.id,l.answer).passed}
for(const t of fil.tasks){assert.ok(fil.matches(t.match,t.id));assert.equal(fil.matches({motif:'border'},t.id),false);filChecks++}
assert.equal(filPassed.length,8);filChecks++;
assert.deepEqual(fil.normalize(JSON.parse(JSON.stringify(fil.defaults))),fil.defaults);filChecks++;
const filBridgeChecks=new Function('localStorage','assert','portfolio','brand','photo','fil',prefix+`
let checks=0;
for(const type of Object.keys(options.type))for(const motif of Object.keys(fil.motifs))for(const repeat of [1,4]){
 const d=normalize({...defaults,type,filigree:{motif,metal:'gold',repeat,wire:3,grain:3,rotation:45,size:16,angle:-90,side:'both'}});
 assert.ok(render(d).includes('data-filigree-panel="'+motif+'"'));assert.ok(meshFor(d).length>meshFor({...defaults,type}).length);assert.ok(!/NaN|Infinity|undefined/.test(render3d(d,25,20,1)));checks++;
}
const d=normalize({...defaults,type:'earrings',filigree:{...fil.defaults,motif:'rosette',size:19,angle:35,side:'left'}});
assert.deepEqual(portfolio.parse(portfolio.exportText([d],normalize),defaults,options,normalize).designs,[d]);checks++;
assert.deepEqual(brand.normalize({products:[{id:'f',design:d}]},normalize).products[0].design,d);checks++;
assert.ok(!/NaN|Infinity|undefined/.test(photo.render(d,{},meshFor,projectMesh)));checks++;
assert.equal((render(d).match(/data-filigree-panel="/g)||[]).length,1);checks++;
assert.equal((render({...d,filigree:{...d.filigree,side:'both'}}).match(/data-filigree-panel="/g)||[]).length,2);checks++;
for(const change of [{size:99},{angle:200},{side:'bad'},{motif:'bad'},{metal:'bad'},{repeat:2.5},{wire:5}]){
 const bad={...d,filigree:{...d.filigree,...change}};assert.equal(portfolio.parse(JSON.stringify({schema:portfolio.schema,version:1,designs:[bad]}),defaults,options,normalize).ok,false);checks++;
}
assert.deepEqual(normalize({...defaults,filigree:null}),defaults);checks++;
return checks;
`)({getItem:()=>null},assert,portfolio,brand,photo,fil);
const staticIds=[...html.split('<script')[0].matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(staticIds).size,staticIds.length);filChecks++;
assert.ok(html.includes('initFilBridge();'));filChecks++;
console.log({filigreeChecks:filChecks+filBridgeChecks,filigreeLessons:8,filigreeTasks:3});

const formSource=readFileSync(new URL('./forming.js',import.meta.url),'utf8');
const forming=new Function(formSource+';return globalThis.JewelryForming')();
let formChecks=0;
for(const motif of Object.keys(forming.motifs))for(const metal of Object.keys(forming.metals))for(const amplitude of [1,4])for(const rotation of [0,45]){
 const d=forming.normalize({motif,metal,amplitude,rotation,frequency:4,curvature:4}),g=forming.geometry(d),svg=forming.render(d);
 assert.equal(g.faces.length,512);assert.equal(g.edge.length,64);
 assert.ok(g.faces.every(f=>f.every(p=>p.every(Number.isFinite))));
 assert.equal((svg.match(/data-form-face="/g)||[]).length,512);
 assert.ok(!/NaN|Infinity|undefined/.test(svg));formChecks++;
}
assert.ok(forming.height({motif:'repousse',amplitude:4},0,0)>forming.height({motif:'repousse',amplitude:1},0,0));formChecks++;
assert.ok(forming.height({motif:'hammered',amplitude:4,curvature:1},0,0)<0);formChecks++;
assert.deepEqual(forming.normalize(JSON.parse(JSON.stringify(forming.defaults))),forming.defaults);formChecks++;
let formPassed=[];for(const l of forming.lessons){for(let i=0;i<3;i++){const r=forming.answer(formPassed,l.id,i);assert.equal(r.correct,i===l.answer);if(i!==l.answer)assert.deepEqual(r.passed,formPassed);formChecks++}formPassed=forming.answer(formPassed,l.id,l.answer).passed}
for(const t of forming.tasks){assert.ok(forming.matches(t.match,t.id));assert.equal(forming.matches({motif:'brushed'},t.id),false);formChecks++}
assert.equal(formPassed.length,8);formChecks++;
const formingBridgeChecks=new Function('localStorage','assert','portfolio','brand','photo','forming',prefix+`
let checks=0;
for(const type of Object.keys(options.type))for(const motif of Object.keys(forming.motifs))for(const amplitude of [1,4]){
 const d=normalize({...defaults,type,forming:{motif,metal:'gold',frequency:4,amplitude,curvature:3,rotation:45,size:16,angle:0,side:'both'}});
 assert.ok(render(d).includes('data-forming-panel="'+motif+'"'));assert.ok(meshFor(d).length>meshFor({...defaults,type}).length);assert.ok(!/NaN|Infinity|undefined/.test(render3d(d,25,20,1)));checks++;
}
const d=normalize({...defaults,type:'earrings',forming:{...forming.defaults,motif:'repousse',size:19,angle:35,side:'left'}});
assert.deepEqual(portfolio.parse(portfolio.exportText([d],normalize),defaults,options,normalize).designs,[d]);checks++;
assert.deepEqual(brand.normalize({products:[{id:'f',design:d}]},normalize).products[0].design,d);checks++;
assert.ok(!/NaN|Infinity|undefined/.test(photo.render(d,{},meshFor,projectMesh)));checks++;
assert.equal((render(d).match(/data-forming-panel="/g)||[]).length,1);checks++;
assert.equal((render({...d,forming:{...d.forming,side:'both'}}).match(/data-forming-panel="/g)||[]).length,2);checks++;
for(const change of [{size:99},{angle:200},{side:'bad'},{motif:'bad'},{metal:'bad'},{amplitude:2.5},{frequency:5}]){
 const bad={...d,forming:{...d.forming,...change}};assert.equal(portfolio.parse(JSON.stringify({schema:portfolio.schema,version:1,designs:[bad]}),defaults,options,normalize).ok,false);checks++;
}
assert.deepEqual(normalize({...defaults,forming:null}),defaults);checks++;
return checks;
`)({getItem:()=>null},assert,portfolio,brand,photo,forming);
assert.ok(html.includes('initFormBridge();'));formChecks++;
console.log({formingChecks:formChecks+formingBridgeChecks,formingLessons:8,formingTasks:3});

const castSource=readFileSync(new URL('./casting.js',import.meta.url),'utf8');
const casting=new Function(castSource+';return globalThis.JewelryCasting')();
let castChecks=0;
for(const motif of Object.keys(casting.motifs))for(const metal of Object.keys(casting.metals))for(const depth of [1,4])for(const rotation of [0,90]){
 const d=casting.normalize({motif,metal,depth,rotation,fullness:4,elongation:4}),g=casting.geometry(d);
 assert.equal(g.faces.length,288);assert.equal(g.edge.length,48);
 assert.ok(g.faces.every(f=>f.every(p=>p.every(Number.isFinite))));
 for(let stage=0;stage<6;stage++){const svg=casting.render(d,stage);assert.ok(svg.includes('data-cast-outline="'+motif+'"'));assert.ok(svg.includes(casting.stages[stage].name));assert.ok(!/NaN|Infinity|undefined/.test(svg));}
 castChecks++;
}
assert.ok(casting.geometry({depth:4}).height>casting.geometry({depth:1}).height);castChecks++;
assert.deepEqual(casting.normalize(JSON.parse(JSON.stringify(casting.defaults))),casting.defaults);castChecks++;
let castPassed=[];for(const l of casting.lessons){for(let i=0;i<3;i++){const r=casting.answer(castPassed,l.id,i);assert.equal(r.correct,i===l.answer);if(i!==l.answer)assert.deepEqual(r.passed,castPassed);castChecks++}castPassed=casting.answer(castPassed,l.id,l.answer).passed}
for(const t of casting.tasks){assert.ok(casting.matches(t.match,t.id));assert.equal(casting.matches({motif:'heart'},t.id),false);castChecks++}
assert.equal(castPassed.length,8);castChecks++;
const castBridgeChecks=new Function('localStorage','assert','portfolio','brand','photo','casting',prefix+`
let checks=0;
for(const type of Object.keys(options.type))for(const motif of Object.keys(casting.motifs))for(const depth of [1,4]){
 const d=normalize({...defaults,type,casting:{motif,metal:'gold',fullness:4,depth,elongation:3,rotation:45,size:16,angle:0,side:'both'}});
 assert.ok(render(d).includes('data-casting-panel="'+motif+'"'));assert.ok(meshFor(d).length>meshFor({...defaults,type}).length);assert.ok(!/NaN|Infinity|undefined/.test(render3d(d,25,20,1)));checks++;
}
const d=normalize({...defaults,type:'earrings',casting:{...casting.defaults,motif:'shell',size:19,angle:35,side:'left'}});
assert.deepEqual(portfolio.parse(portfolio.exportText([d],normalize),defaults,options,normalize).designs,[d]);checks++;
assert.deepEqual(brand.normalize({products:[{id:'c',design:d}]},normalize).products[0].design,d);checks++;
assert.ok(!/NaN|Infinity|undefined/.test(photo.render(d,{},meshFor,projectMesh)));checks++;
assert.equal((render(d).match(/data-casting-panel="/g)||[]).length,1);checks++;
assert.equal((render({...d,casting:{...d.casting,side:'both'}}).match(/data-casting-panel="/g)||[]).length,2);checks++;
for(const change of [{size:99},{angle:200},{side:'bad'},{motif:'bad'},{metal:'bad'},{depth:2.5},{fullness:5}]){
 const bad={...d,casting:{...d.casting,...change}};assert.equal(portfolio.parse(JSON.stringify({schema:portfolio.schema,version:1,designs:[bad]}),defaults,options,normalize).ok,false);checks++;
}
assert.deepEqual(normalize({...defaults,casting:null}),defaults);checks++;
return checks;
`)({getItem:()=>null},assert,portfolio,brand,photo,casting);
assert.ok(html.includes('initCastBridge();'));castChecks++;
console.log({castingChecks:castChecks+castBridgeChecks,castingLessons:8,castingTasks:3});

const chainSource=readFileSync(new URL('./chains.js',import.meta.url),'utf8');
const chains=new Function(chainSource+';return globalThis.JewelryChains')();
let chainChecks=0;
for(const type of Object.keys(chains.types))for(const metal of Object.keys(chains.metals))for(const layout of ['necklace','bracelet','straight'])for(const count of [12,32,64]){
 const d=chains.normalize({type,metal,layout,count,width:4,spacing:4}),g=chains.geometry(d),svg=chains.render(d);
 assert.equal(g.length,count);assert.equal((svg.match(/data-chain-link="/g)||[]).length,count);
 assert.ok(g.every(l=>[l.x,l.y,l.angle,l.major,l.minor,l.wire].every(Number.isFinite)&&l.major>0&&l.minor>0&&l.wire>0));
 assert.ok(!/NaN|Infinity|undefined/.test(svg));assert.equal(new Set(g.map(l=>l.x+','+l.y)).size,count);
 if(type==='figaro')assert.equal(g.filter(l=>l.span===1.75).length,Math.floor(count/4));
 if(type==='byzantine')assert.equal(g.reduce((n,l)=>n+l.cluster,0),count*2);
 if(type==='box')assert.ok(g.every(l=>l.box));
 chainChecks++;
}
assert.ok(chains.geometry({width:4})[0].wire>chains.geometry({width:1})[0].wire);chainChecks++;
assert.ok(chains.geometry({spacing:4})[0].major<chains.geometry({spacing:1})[0].major);chainChecks++;
assert.equal(chains.normalize({count:99}).count,64);chainChecks++;
assert.equal(chains.normalize({count:0}).count,12);chainChecks++;
assert.deepEqual(chains.normalize(JSON.parse(JSON.stringify(chains.defaults))),chains.defaults);chainChecks++;
let chainPassed=[];for(const l of chains.lessons){for(let i=0;i<3;i++){const r=chains.answer(chainPassed,l.id,i);assert.equal(r.correct,i===l.answer);if(i!==l.answer)assert.deepEqual(r.passed,chainPassed);chainChecks++}chainPassed=chains.answer(chainPassed,l.id,l.answer).passed}
for(const t of chains.tasks){assert.ok(chains.matches(t.match,t.id));assert.equal(chains.matches({type:'curb'},t.id),false);chainChecks++}
assert.equal(chainPassed.length,8);chainChecks++;
assert.ok(html.includes('initChains();'));chainChecks++;
const chainIds=[...html.split('<script')[0].matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(chainIds).size,chainIds.length);chainChecks++;
assert.equal(chainChecks,170);console.log({chainChecks,chainLessons:8,chainTasks:3});

const neckSource=readFileSync(new URL('./necklace.js',import.meta.url),'utf8');
const necklace=new Function(neckSource+';return globalThis.JewelryNecklace')();
const neckChecks=new Function('localStorage','assert','necklace','chains','beads',prefix+`
{
let checks=0;
const norm=raw=>necklace.normalize(raw,normalize),svg=raw=>necklace.render(raw,normalize,d=>render(d,true));
for(const type of Object.keys(chains.types))for(const metal of Object.keys(chains.metals))for(const count of [12,32,64])for(const clasp of Object.keys(beads.clasps)){
 const d=norm({chain:{type,metal,count,width:4,spacing:4,layout:'bracelet'},clasp,pendants:[{design:{...defaults,type:'pendant'},position:50,scale:1.4}],beads:[{material:'pearl',shape:'round',size:8,position:25}]});
 const s=svg(d);assert.equal(d.chain.layout,'necklace');assert.equal((s.match(/data-neck-link="/g)||[]).length,count);assert.equal((s.match(/data-neck-pendant="/g)||[]).length,1);assert.equal((s.match(/data-neck-bead="/g)||[]).length,1);
 assert.ok(s.includes('data-neck-clasp="'+clasp+'"'));assert.ok(!/NaN|Infinity|undefined/.test(s));assert.ok([0,50,100].every(p=>necklace.anchor(d,p).every(Number.isFinite)));checks++;
}
const sampleDesign=normalize({...defaults,type:'pendant',stone:'ruby',metal:'silver',casting:{motif:'shell',metal:'silver',size:18,depth:3,angle:35,side:'both'}}),d=norm({pendants:[{design:sampleDesign,position:50,scale:1}]});
assert.deepEqual(d.pendants[0].design,sampleDesign);checks++;
assert.ok(svg(d).includes('data-casting-panel="shell"'));checks++;
assert.ok(!svg(d).includes('M60 15 Q160 175 260 15'));checks++;
assert.ok(render(sampleDesign).includes('M60 15 Q160 175 260 15'));checks++;
assert.deepEqual(norm(JSON.parse(JSON.stringify(d))),d);checks++;
const original=JSON.stringify(d);sampleDesign.stone='emerald';assert.equal(JSON.stringify(d),original);checks++;
const imported=necklace.importBeads(d,{...beads.defaults,count:32,clasp:'toggle'},normalize);assert.equal(imported.beads.length,12);assert.equal(imported.clasp,'toggle');assert.deepEqual(imported.pendants,d.pendants);checks++;
assert.equal(norm({pendants:Array(20).fill({design:sampleDesign}),beads:Array(40).fill({material:'pearl'})}).pendants.length,6);checks++;
assert.equal(norm({beads:Array(40).fill({material:'pearl'})}).beads.length,24);checks++;
const limited=norm({pendants:[{design:sampleDesign,position:300,scale:5}],beads:[{material:'bad',shape:'bad',size:999,position:-9}]});assert.equal(limited.pendants[0].position,100);assert.equal(limited.pendants[0].scale,1.4);assert.equal(limited.beads[0].material,'pearl');assert.equal(limited.beads[0].size,14);assert.equal(limited.beads[0].position,0);checks++;
for(const shape of Object.keys(beads.shapes))for(const material of Object.keys(beads.materials)){assert.ok(svg({beads:[{shape,material,position:50,size:14}]}).includes('data-neck-bead="0"'));checks++}
assert.ok(necklace.matches(d,'neck-task1',normalize));checks++;
assert.equal(necklace.matches({},'neck-task1',normalize),false);checks++;
assert.ok(necklace.matches({...imported,chain:{type:'figaro'}},'neck-task2',normalize));checks++;
assert.equal(necklace.matches({chain:{type:'figaro'}},'neck-task2',normalize),false);checks++;
assert.ok(necklace.matches(d,'neck-task3',normalize));checks++;
assert.equal(necklace.matches({pendants:[{design:{...defaults,type:'pendant'}}]},'neck-task3',normalize),false);checks++;
let neckPassed=[];for(const l of necklace.lessons){for(let i=0;i<3;i++){const r=necklace.answer(neckPassed,l.id,i);assert.equal(r.correct,i===l.answer);if(i!==l.answer)assert.deepEqual(r.passed,neckPassed);checks++}neckPassed=necklace.answer(neckPassed,l.id,l.answer).passed}assert.equal(neckPassed.length,6);checks++;
return checks;
}
`)({getItem:()=>null},assert,necklace,chains,globalThis.JewelryBeads);
assert.ok(html.includes('initNecklace();'));
const nkIds=[...html.split('<script')[0].matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(nkIds).size,nkIds.length);
assert.equal(neckChecks+2,208);
console.log({necklaceChecks:neckChecks+2,necklaceLessons:6,necklaceTasks:3});

const setSource=readFileSync(new URL('./collection-set.js',import.meta.url),'utf8');
const sets=new Function(setSource+';return globalThis.JewelrySet')();
const setChecks=new Function('localStorage','assert','sets','necklace',prefix+`
{
let checks=0;
const norm=r=>sets.normalize(r,normalize),gen=(r,b)=>sets.generate(r,b,normalize),info=r=>sets.status(r,normalize),svg=r=>sets.render(r,normalize,render,d=>necklace.render(d,normalize,x=>render(x,true)));
for(const metal of Object.keys(sets.metals))for(const stone of Object.keys(sets.stones))for(const type of Object.keys(options.type)){
 const base=normalize({...defaults,type}),d=gen({metal,stone},base),s=info(d);
 assert.deepEqual(s,{pieces:4,metalCount:5,metalTotal:5,stoneCount:4,stoneTotal:4});
 assert.equal(d.pieces.ring.type,'ring');assert.equal(d.pieces.earrings.type,'earrings');assert.equal(d.pieces.bracelet.type,'bracelet');assert.equal(d.pieces.necklace.pendants[0].design.type,'pendant');
 assert.ok(Object.keys(sets.slots).every(k=>svg(d).includes('data-collection-slot="'+k+'"')));assert.ok(!/NaN|undefined|Infinity/.test(svg(d)));checks++;
}
const base=normalize({...defaults,metal:'silver',stone:'ruby'}),d=gen({metal:'silver',stone:'ruby',name:'Nordlys'},base),original=JSON.stringify(d);
base.metal='gold';assert.equal(JSON.stringify(d),original);checks++;
assert.deepEqual(norm(JSON.parse(original)),d);checks++;
const changed=sets.applyPalette({...d,metal:'gold',stone:'emerald'},normalize);
assert.equal(info(changed).metalCount,5);assert.equal(info(changed).stoneCount,4);assert.equal(JSON.stringify(d),original);checks++;
assert.equal(info(sets.setPiece(d,'ring',null,normalize)).pieces,3);checks++;
assert.deepEqual(sets.setPiece(d,'bad',base,normalize),d);checks++;
const empty=norm({});assert.equal(info(empty).pieces,0);assert.equal(info(empty).metalTotal,0);checks++;
const neck=necklace.normalize({chain:{metal:'silver',type:'figaro',count:48},beads:[{material:'pearl',position:20}],pendants:[{design:base,position:35}]},normalize);
const withNeck=sets.setPiece(d,'necklace',neck,normalize);
assert.deepEqual(withNeck.pieces.necklace,neck);checks++;
const recolored=sets.applyPalette({...withNeck,metal:'rose',stone:'diamond'},normalize);
assert.deepEqual(recolored.pieces.necklace.beads,neck.beads);assert.equal(recolored.pieces.necklace.chain.count,48);assert.equal(recolored.pieces.necklace.pendants[0].position,35);checks++;
assert.ok(svg({...d,name:'<script>&'}).includes('&lt;script&gt;&amp;'));checks++;
assert.equal(norm({name:'x'.repeat(100)}).name.length,60);checks++;
for(const t of sets.tasks){assert.ok(sets.matches(d,t.id,normalize));assert.equal(sets.matches(empty,t.id,normalize),false);checks++}
let progress=[];for(const l of sets.lessons){for(let i=0;i<3;i++){const r=sets.answer(progress,l.id,i);assert.equal(r.correct,i===l.answer);if(i!==l.answer)assert.deepEqual(r.passed,progress);checks++}progress=sets.answer(progress,l.id,l.answer).passed}assert.equal(progress.length,6);checks++;
return checks;
}
`)({getItem:()=>null},assert,sets,necklace);
assert.ok(html.includes('initCollectionSet();'));
const setIds=[...html.split('<script')[0].matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(setIds).size,setIds.length);
console.log({collectionSetChecks:setChecks+2,collectionSetLessons:6,collectionSetTasks:3});

const curriculumSource=readFileSync(new URL('./curriculum.js',import.meta.url),'utf8');
const curriculum=new Function(curriculumSource+';return globalThis.JewelryCurriculum')();
let curriculumChecks=0;
const allMetrics=Object.fromEntries(curriculum.modules.map(m=>[m.key,m.target]));
assert.equal(curriculum.modules.length,20);assert.equal(curriculum.overview(allMetrics).total,271);assert.equal(curriculum.overview(allMetrics).current,271);curriculumChecks++;
assert.equal(curriculum.overview({school:-1,lexicon:500,bench:3.9}).current,41);curriculumChecks++;
assert.equal(curriculum.status({},[]).filter(p=>p.ready).length,0);curriculumChecks++;
let cert=[];for(const l of curriculum.paths){
 const correct=l.questions.map(q=>q.answer);
 assert.equal(curriculum.submit({},cert,l.id,correct).status,'locked');curriculumChecks++;
 assert.equal(curriculum.submit({...allMetrics,school:5},cert,l.id,correct).status,'locked');curriculumChecks++;
 for(const key of l.keys){assert.equal(curriculum.submit({...allMetrics,[key]:allMetrics[key]-1},cert,l.id,correct).status,'locked');curriculumChecks++}
 assert.equal(curriculum.submit(allMetrics,cert,l.id,[]).status,'incomplete');curriculumChecks++;
 for(let i=0;i<correct.length;i++){const wrong=correct.map((v,j)=>i===j?(v+1)%3:v);const r=curriculum.submit(allMetrics,cert,l.id,wrong);assert.equal(r.status,'retry');assert.deepEqual(r.passed,cert);curriculumChecks++}
 const r=curriculum.submit(allMetrics,cert,l.id,correct);assert.equal(r.status,'passed');cert=r.passed;curriculumChecks++;
}
const finalAnswers=curriculum.final.questions.map(q=>q.answer);
assert.equal(curriculum.submit(allMetrics,cert.slice(0,3),'final',finalAnswers).status,'locked');curriculumChecks++;
for(const key of Object.keys(allMetrics)){assert.equal(curriculum.submit({...allMetrics,[key]:allMetrics[key]-1},cert,'final',finalAnswers).status,'locked');curriculumChecks++}
assert.equal(curriculum.submit(allMetrics,cert,'final',[]).status,'incomplete');curriculumChecks++;
for(let i=0;i<finalAnswers.length;i++){const r=curriculum.submit(allMetrics,cert,'final',finalAnswers.map((v,j)=>i===j?(v+1)%3:v));assert.equal(r.status,'retry');assert.deepEqual(r.passed,cert);curriculumChecks++}
const finalResult=curriculum.submit(allMetrics,cert,'final',finalAnswers);assert.equal(finalResult.status,'passed');assert.equal(curriculum.status(allMetrics,finalResult.passed).filter(s=>s.certified).length,5);curriculumChecks++;
assert.deepEqual(curriculum.normalize([...finalResult.passed,'unknown','final']),finalResult.passed);curriculumChecks++;
assert.equal(curriculum.paths.reduce((s,p)=>s+p.questions.length,0)+curriculum.final.questions.length,22);curriculumChecks++;
assert.ok(html.includes('initCurriculum();'));assert.ok(html.includes("read('curriculum.passed',[])"));curriculumChecks++;
console.log({curriculumChecks,learningPoints:293,paths:4,examQuestions:22});

const homeSource=readFileSync(new URL('./home.js',import.meta.url),'utf8');
const home=new Function(homeSource+';return globalThis.JewelryHome')();
let homeChecks=0;
assert.equal(home.entries.length,22);assert.equal(new Set(home.entries.map(e=>e.route)).size,22);assert.equal(home.groups.length,4);homeChecks++;
for(const e of home.entries){assert.ok(html.includes('data-tab="'+e.route+'"'));assert.ok(home.get(e.route));assert.ok(home.filter(e.title).some(g=>g.entries.some(v=>v.route===e.route)));homeChecks++}
for(const g of home.groups){assert.equal(home.filter('',g.id).length,1);assert.equal(home.filter('',g.id)[0].entries.length,g.entries.length);homeChecks++}
assert.ok(home.filter('smykkeokonomi').flatMap(g=>g.entries).some(e=>e.route==='economy'));homeChecks++;
assert.ok(home.filter('edelstein').flatMap(g=>g.entries).some(e=>e.route==='gemology'));homeChecks++;
assert.deepEqual(home.filter('no such workshop'),[]);homeChecks++;
assert.equal(home.filter('','bad').length,0);homeChecks++;
const emptyHome=home.overview({},[],{},[],'unknown');
assert.equal(emptyHome.current,0);assert.equal(emptyHome.total,293);assert.equal(emptyHome.badges.length,9);assert.equal(emptyHome.badges.filter(b=>b.earned).length,0);assert.equal(emptyHome.last,null);assert.equal(emptyHome.recommend.route,'school');homeChecks++;
const homeMetrics=Object.fromEntries(curriculum.modules.map(m=>[m.key,m.target]));
const homeCore=Object.fromEntries(Object.keys(globalThis.JewelryAcademy.labels).map(k=>[k,Math.max(...globalThis.JewelryAcademy.levels.map(l=>l.requirements[k]||0))]));
const homeCorePassed=globalThis.JewelryAcademy.levels.map(l=>l.id);
const homeCerts=curriculum.paths.map(l=>l.id);
const fullHome=home.overview(homeMetrics,[...homeCerts,'final'],homeCore,homeCorePassed,'enamel');
assert.equal(fullHome.current,293);assert.equal(fullHome.badges.filter(b=>b.earned).length,9);assert.equal(fullHome.last.route,'enamel');assert.equal(fullHome.recommend.route,'gallery');homeChecks++;
const partialHome=home.overview({...homeMetrics,school:5},[...homeCerts,'final'],{...homeCore,school:5},homeCorePassed,'design');
assert.equal(partialHome.badges.filter(b=>b.earned).length,0);assert.equal(partialHome.current,258);homeChecks++;
assert.equal(home.overview(homeMetrics,[],homeCore,homeCorePassed,'').recommend.route,'academy');homeChecks++;
assert.equal(emptyHome.byRoute.bench.total,46);assert.equal(emptyHome.byRoute.academy.total,12);homeChecks++;
assert.ok(html.includes("initHome();initBackup();initAtlas();initStudioMaterials();initOpticalLab();initHarmony();initOrnaments();initCustomOrnamentBridge();initComposition();initConstruction();initProduction();initCalculation();initAtelier();initBusiness();initOperations();initMaster();initArtLibrary();initGemLight();initGemCluster();initSettingAcademy();initMountStudio();tab('home');"));homeChecks++;
console.log({homeChecks,workshopEntries:22,badges:9});

const backupSource=readFileSync(new URL('./backup.js',import.meta.url),'utf8');
const backupModel=new Function(backupSource+';return globalThis.JewelryBackup')();
const backupChecks=new Function('localStorage','assert','backupModel',prefix+`
{
let checks=0;
const g=globalThis,r=backupModel.registry({defaults,options,normalize,lessonCount:lessons.length,challengeCount:challenges.length});
const d=normalize({...defaults,metal:'silver',stone:'ruby',type:'pendant',casting:{motif:'shell',metal:'silver',size:18,depth:3,angle:35,side:'both'}});
const nc=g.JewelryNecklace.normalize({pendants:[{design:d,position:50}],beads:[{material:'pearl',position:25}]},normalize);
const cs=g.JewelrySet.generate({name:'Nordlys'},d,normalize);
const data={'studio.draft':d,portfolio:[d],passed:[0,1],challenges:[0],'bench.progress':g.BenchModel.normalize({}),'lex.passed':[],'styles.passed':[],'economy.inputs':g.JewelryEconomy.normalize({}),'economy.passed':[],'academy.passed':[],'brand.profile':g.JewelryBrand.normalize({name:'Nordlys',products:[{id:'x',design:d}]},normalize),'brand.passed':[],'photo.settings':g.JewelryPhoto.normalize({}),'photo.passed':[],'gemology.passed':[],'curriculum.passed':[],'home.last':'necklace','notes.0':'Bevar meg','necklace.draft':nc,'necklace.saved':[nc],'necklace.passed':[],'sets.draft':cs,'sets.saved':[cs],'sets.passed':[]};
for(const [k,m,max] of [['beads',g.JewelryBeads,100],['lapidary',g.JewelryLapidary,0],['enamel',g.JewelryEnamel,100],['engraving',g.JewelryEngraving,100],['filigree',g.JewelryFiligree,100],['forming',g.JewelryForming,100],['casting',g.JewelryCasting,100],['chains',g.JewelryChains,100]]){data[k+'.draft']=m.normalize({});data[k+'.passed']=[];if(max)data[k+'.saved']=[m.normalize({})]}
const validated=backupModel.validate(data,r);assert.equal(validated.ok,true,validated.error);checks++;
const serialized=backupModel.serialize(data,r);assert.ok(serialized.ok);assert.deepEqual(backupModel.parse(serialized.text,r).data,data);checks++;
assert.deepEqual(backupModel.summarize(data),{keys:Object.keys(data).length,designs:1,necklaces:1,sets:1,notes:1});checks++;
const fixed=Object.keys(r).filter(k=>!backupModel.isOptional(k));assert.equal(fixed.length,Object.keys(data).length-1);checks++;
for(const k of fixed){const bad={...data};delete bad[k];assert.equal(backupModel.validate(bad,r).ok,false);checks++}
for(const k of fixed){assert.equal(backupModel.validate({...data,[k]:null},r).ok,false);checks++}
for(const k of ['notes.999','unknown','other-app.key','__proto__']){const bad=JSON.parse(JSON.stringify(data));Object.defineProperty(bad,k,{value:'x',enumerable:true});assert.equal(backupModel.validate(bad,r).ok,false);checks++}
for(const k of Object.keys(r).filter(backupModel.isNote)){assert.ok(backupModel.validate({...data,[k]:'Notat'},r).ok);assert.equal(backupModel.validate({...data,[k]:7},r).ok,false);checks++}
assert.equal(backupModel.parse('not json',r).ok,false);checks++;
assert.equal(backupModel.parse(JSON.stringify({schema:backupModel.schema,version:2,data}),r).ok,false);checks++;
assert.equal(backupModel.parse(' '.repeat(backupModel.maxBytes+1),r).ok,false);checks++;
assert.equal(backupModel.validate({...data,portfolio:[{...d,metal:'bad'}]},r).ok,false);checks++;
assert.equal(backupModel.validate({...data,'necklace.saved':[{...nc,pendants:[{...nc.pendants[0],design:{...d,metal:'bad'}}]}]},r).ok,false);checks++;
function memory(seed,failAt=0){const map=new Map(Object.entries(seed));let writes=0;return {map,getItem:k=>map.get(k)??null,setItem(k,v){if(++writes===failAt)throw Error('quota');map.set(k,v)},removeItem(k){if(++writes===failAt)throw Error('quota');map.delete(k)}}}
const seed={'unrelated.key':'keep',[backupModel.prefix+'notes.1']:JSON.stringify('old'),[backupModel.prefix+'passed']:'[0]'};
const qualityField='bench.quality.v1',qualityStore=backupModel.prefix+qualityField;
const qualitySample={'silver-band':{attempts:2,best:3,last:1},'bezel-pendant':{attempts:1,best:0,last:0}};
const withQuality={...data,[qualityField]:qualitySample};
const qualityCopy=backupModel.serialize(withQuality,r);
assert.equal(qualityCopy.ok,true);
const qualityRoundTrip=backupModel.parse(qualityCopy.text,r);
assert.deepEqual(qualityRoundTrip.data,withQuality);
const target=memory(seed);
assert.ok(backupModel.restore(target,qualityRoundTrip.data,r).ok);
assert.deepEqual(JSON.parse(target.getItem(qualityStore)),qualitySample);
assert.ok(backupModel.restore(target,data,r).ok);
assert.equal(target.getItem(qualityStore),null);
const failed=memory({[qualityStore]:'{}'},8);
assert.equal(backupModel.restore(failed,withQuality,r).rollback,true);
assert.equal(failed.getItem(qualityStore),'{}');
checks+=8;
for(const bad of [null,[],{unknown:qualitySample['silver-band']},...[
 {attempts:0,best:0,last:0},{attempts:1,best:3,last:0},{attempts:1,best:4,last:4},
 {attempts:2,best:1,last:2},{attempts:2,best:2,last:-1},{attempts:2.5,best:0,last:0},
 {attempts:1,best:1,last:1,answers:[0,1,2]},{attempts:2,best:1.5,last:1}
].map(item=>({'silver-band':item}))]){
 assert.equal(backupModel.validate({...data,[qualityField]:bad},r).ok,false);
 checks++;
}
const store=memory(seed),result=backupModel.restore(store,data,r);assert.ok(result.ok);assert.equal(store.getItem('unrelated.key'),'keep');assert.equal(store.getItem(backupModel.prefix+'notes.1'),null);for(const [k,v] of Object.entries(data))assert.deepEqual(JSON.parse(store.getItem(backupModel.prefix+k)),v);checks++;
for(const failAt of [1,3,10,25]){const failure=memory(seed,failAt),rollback=backupModel.restore(failure,data,r);assert.equal(rollback.ok,false);assert.equal(rollback.rollback,true);assert.deepEqual(Object.fromEntries(failure.map),seed);checks++}
const invalid=memory(seed);assert.equal(backupModel.restore(invalid,{...data,passed:[999]},r).ok,false);assert.deepEqual(Object.fromEntries(invalid.map),seed);checks++;
return {checks,fixed,notes:Object.keys(r).filter(backupModel.isNote).length};
}
`)({getItem:()=>null},assert,backupModel);
assert.ok(html.includes('initBackup();'));
const snapshotSource=html.slice(html.indexOf('function backupSnapshot('),html.indexOf('function backupClear('));
for(const key of backupChecks.fixed)assert.ok(snapshotSource.includes(key+':')||snapshotSource.includes("'"+key+"':"),'Missing backup snapshot field '+key);
console.log({backupChecks:backupChecks.checks+1+backupChecks.fixed.length,backupFields:backupChecks.fixed.length,noteFields:backupChecks.notes});

const materialProfiles=Object.entries(lex.profiles);
assert.equal(materialProfiles.length,13);
let materialChecks=0;
for(const [id,p] of materialProfiles){
 assert.deepEqual(lex.get(id).profile,p);
 assert.ok(p.heading&&p.facts&&p.design&&p.q&&p.why&&p.source.startsWith('https://'));
 assert.equal(p.choices.length,3);
 assert.equal(new Set(p.choices).size,3);
 materialChecks++;
 for(let i=0;i<3;i++){assert.deepEqual(lex.practice(id,i),{correct:i===p.answer,why:p.why});materialChecks++}
 for(const invalid of [-1,3,1.5,'1',null]){assert.equal(lex.practice(id,invalid),null);materialChecks++}
 const initial=lex.normalize([id]);lex.practice(id,p.answer);assert.deepEqual(initial,[id]);materialChecks++;
}
assert.equal(lex.practice('unknown',0),null);materialChecks++;
assert.equal(lex.entries.length,38);materialChecks++;
assert.deepEqual([0,1,2].map(i=>materialProfiles.filter(([,p])=>p.answer===i).length),[5,4,4]);materialChecks++;
assert.ok(lex.search('sprekkfylling').some(e=>e.id==='emerald'));materialChecks++;
assert.ok(lex.search('rhodiumbelegg').some(e=>e.id==='white-gold'));materialChecks++;
assert.ok(lex.search('demantoid').some(e=>e.id==='garnet'));materialChecks++;
assert.ok(html.includes('answers.dataset.materialPractice=e.id'));materialChecks++;
console.log({materialProfiles:13,materialPracticeChecks:materialChecks});

const materialAtlas=lex.atlas;
let atlasChecks=0;
assert.equal(materialAtlas.gems.length,8);assert.equal(materialAtlas.metals.length,6);assert.equal(materialAtlas.elements.length,4);atlasChecks++;
for(const g of materialAtlas.gems){assert.ok(lex.get(g.id));assert.deepEqual(materialAtlas.get('gem',g.id),g);assert.ok(g.mohs[0]>=1&&g.mohs[1]<=10&&g.mohs[0]<=g.mohs[1]);assert.ok(g.ri[0]>=1.3&&g.ri[1]<=2.5&&g.ri[0]<=g.ri[1]);assert.ok(g.source.startsWith('https://www.gia.edu/'));assert.ok(materialAtlas.swatch('gem',g.id).includes('<svg'));atlasChecks++}
for(const m of materialAtlas.metals){assert.ok(lex.get(m.id));assert.ok(!Object.hasOwn(m,'density'));assert.deepEqual(materialAtlas.get('metal',m.id),m);const swatches=Object.keys(materialAtlas.finishes).map(f=>materialAtlas.swatch('metal',m.id,f));assert.equal(new Set(swatches).size,3);atlasChecks++;
for(const f of Object.keys(materialAtlas.finishes)){const svg=materialAtlas.swatch('metal',m.id,f);assert.ok(svg.includes('<svg'));assert.doesNotMatch(svg,/NaN|undefined|Infinity/);atlasChecks++}}
for(const v of [0.1,0.5,1,2,100]){const mass=materialAtlas.mass(v);assert.equal(mass.length,4);for(const m of mass){assert.equal(m.mass,Math.round(m.density*v*1000)/1000);atlasChecks++}}
for(const v of [0,-1,101,Infinity,null,'','bad']){assert.deepEqual(materialAtlas.mass(v),[]);atlasChecks++}
for(const x of [['gem','unknown'],['metal','<script>'],['unknown','gold'],['element','Au']]){assert.equal(materialAtlas.swatch(...x),'');atlasChecks++}
assert.equal(materialAtlas.mass(.5).find(m=>m.id==='Pt').mass,10.75);atlasChecks++;
assert.equal(lex.entries.length,38);atlasChecks++;
assert.ok(html.includes('initAtlas();'));atlasChecks++;
for(const id of ['studioMaterialLibrary','studioMaterialKind','studioMaterialSearch','studioMaterialStatus','studioMaterialCards']){assert.ok(staticIds.includes(id),'Missing material library element: '+id);atlasChecks++;}
assert.ok(html.includes('initStudioMaterials();'));atlasChecks++;
console.log({materialAtlasChecks:atlasChecks,gemMaterials:8,metalMaterials:6,pureElements:4});

const opticalLab=lap.lab;
let opticalChecks=0,exitEnergy=0;
const normalInterface=opticalLab.interface([0,1],[0,-1],1,1.5);
assert.ok(Math.abs(normalInterface.reflectance-.04)<1e-12);assert.deepEqual(normalInterface.refracted,[0,1]);opticalChecks++;
const tir=opticalLab.interface([Math.sin(Math.PI/3),Math.cos(Math.PI/3)],[0,-1],1.5,1);
assert.equal(tir.total,true);assert.equal(tir.reflectance,1);assert.equal(tir.refracted,null);opticalChecks++;
const snell=opticalLab.interface([.5,Math.sqrt(.75)],[0,-1],1,1.5);
assert.ok(Math.abs(snell.refracted[0]-1/3)<1e-12);opticalChecks++;
for(const material of Object.keys(lap.materials))for(const pavilion of [20,35,41,60])for(const angle of [-50,-20,0,20,50])for(const absorption of [0,.01,.02]){
 const raw={material,pavilion,angle,absorption,mode:'bundle'},s=opticalLab.simulate(raw);
 assert.equal(s.traces.length,5);assert.ok(Math.abs(Object.values(s.budget).reduce((a,b)=>a+b,0)-1)<1e-8);
 assert.ok(Object.values(s.budget).every(v=>Number.isFinite(v)&&v>=-1e-10&&v<=1+1e-10));
 assert.ok(s.traces.every(t=>t.profile.every(p=>p.every(Number.isFinite))&&t.events.length<=19&&t.rays.every(r=>r.from.concat(r.to).every(Number.isFinite)&&r.power>=0)));
 assert.doesNotMatch(opticalLab.render(raw),/NaN|Infinity|undefined/);exitEnergy+=s.budget.top+s.budget.side;opticalChecks++;
}
assert.ok(exitEnergy>0);opticalChecks++;
for(const material of Object.keys(lap.materials)){
 const raw={material,offset:.4,angle:10,mode:'single'},clear=opticalLab.simulate(raw),dark=opticalLab.simulate({...raw,absorption:.02});
 assert.equal(clear.budget.absorption,0);assert.ok(dark.budget.absorption>0);assert.equal(clear.traces.length,1);opticalChecks++;
}
assert.equal(opticalLab.trace({}).events.at(-1).kind,'corner');opticalChecks++;
assert.equal(opticalLab.normalize({material:'bad',pavilion:500,offset:-5}).pavilion,60);opticalChecks++;
assert.equal(opticalLab.normalize({offset:-5}).offset,-.9);opticalChecks++;
assert.equal(lap.lessons.length,8);assert.equal(lap.challenges.length,3);opticalChecks++;
assert.ok(html.includes('initOpticalLab();'));opticalChecks++;
console.log({opticalChecks,materials:4,maxFacetEncounters:18});

const harmony=lex.harmony;
let harmonyChecks=0;
assert.equal(harmony.presets.length,6);assert.equal(new Set(harmony.presets.map(p=>p.id)).size,6);harmonyChecks++;
for(const p of harmony.presets){const d=harmony.normalize(p);assert.equal(d.metal,p.metal);assert.equal(d.a,p.a);assert.equal(harmony.swatches(d).length,5);harmonyChecks++}
for(const a of Object.keys(globalThis.JewelryEnamel.palette))for(const b of Object.keys(globalThis.JewelryEnamel.palette))for(const pattern of Object.keys(harmony.patterns)){
 const d=harmony.normalize({a,b,pattern}),c=harmony.compare(d),rev=harmony.compare({...d,a:b,b:a});
 assert.equal(c.distance,rev.distance);assert.equal(c.lightness,rev.lightness);
 assert.ok(c.distance===null||Number.isFinite(c.distance)&&c.distance>=0&&c.distance<=180);
 assert.ok(c.lightness>=0&&c.lightness<=1);
 for(const motif of Object.keys(globalThis.JewelryEnamel.motifs)){
  const base=globalThis.JewelryEnamel.normalize({motif,metal:'silver',technique:'champleve'}),copy=JSON.stringify(base),next=harmony.enamel(d,base);
  assert.equal(next.colors.length,base.colors.length);assert.ok(next.colors.every(v=>v===a||v===b));
  assert.equal(next.technique,base.technique);assert.equal(next.motif,motif);assert.equal(next.metal,base.metal);assert.equal(JSON.stringify(base),copy);
  if(pattern==='alternate')assert.equal(next.colors[1],b);
  if(pattern==='pairs')assert.equal(next.colors[2],b);
  if(pattern==='border'&&motif==='mosaic'){assert.equal(next.colors[0],b);assert.equal(next.colors[5],a)}
  assert.doesNotMatch(globalThis.JewelryEnamel.render(next),/NaN|Infinity|undefined/);
 }
 harmonyChecks++;
}
assert.deepEqual(harmony.hsl('#ff0000'),{h:0,s:1,l:.5});harmonyChecks++;
assert.deepEqual(harmony.hsl('#000000'),{h:0,s:0,l:0});harmonyChecks++;
assert.equal(harmony.compare({a:'black',b:'ivory'}).distance,null);harmonyChecks++;
const harmonyBridgeChecks=new Function('localStorage','assert','harmony',prefix+`
{
let checks=0;
for(const type of Object.keys(options.type))for(const metal of Object.keys(harmony.metals))for(const stone of Object.keys(harmony.stones)){
 const base=normalize({...defaults,type,metal:'silver',stone:'ruby',inscription:'AB',enamel:'blue',casting:{motif:'shell',metal:'silver',size:18,depth:3,angle:35,side:'both'}}),copy=JSON.stringify(base),d=harmony.design({metal,stone,accent:'diamond'},base,normalize);
 assert.equal(d.metal,metal);assert.equal(d.stone,stone);assert.equal(d.accent,'diamond');assert.equal(d.type,type);assert.equal(d.enamel,'blue');assert.equal(d.inscription,'AB');assert.deepEqual(d.casting,base.casting);assert.equal(JSON.stringify(base),copy);checks++;
}
return checks;
}
`)({getItem:()=>null},assert,harmony);
assert.equal(lex.entries.length,38);harmonyChecks++;
assert.ok(html.includes('initHarmony();'));harmonyChecks++;
console.log({harmonyChecks:harmonyChecks+harmonyBridgeChecks,presets:6,formalLearningPoints:293});

const ornaments=lex.ornaments;
let ornamentChecks=0;
for(const motif of Object.keys(ornaments.motifs))for(const layout of Object.keys(ornaments.layouts))for(const count of [2,3,8,15,16])for(const rotation of [-180,0,73,180]){
 const raw={motif,layout,count,rotation,points:[[0,0],[-1,.4],[0,1],[1,.4]],length:80,width:60,inner:20},g=ornaments.geometry(raw),svg=ornaments.render(raw);
 assert.equal(g.length,layout==='mirror'?Math.floor(count/2)*2:count);
 assert.ok(g.every(s=>s.points.every(p=>p.every(Number.isFinite))));
 assert.equal((svg.match(/data-ornament-unit="/g)||[]).length,g.length);
 assert.doesNotMatch(svg,/NaN|Infinity|undefined/);
 if(layout==='mirror')for(let i=0;i<g.length;i+=2)for(let j=0;j<g[i].points.length;j++){const a=g[i].points[j],b=g[i+1].points[j];assert.ok(Math.abs(a[0]+b[0])<1e-9);assert.ok(Math.abs(a[1]-b[1])<1e-9)}
 if(layout==='radial')for(let i=1;i<g.length;i++)for(let j=0;j<g[i].points.length;j++){const a=g[0].points[j],b=g[i].points[j];assert.ok(Math.abs(Math.hypot(...a)-Math.hypot(...b))<1e-8)}
 ornamentChecks++;
}
const custom=ornaments.normalize({motif:'custom',points:[[0,0],[-.5,.5],[0,1]]});
assert.deepEqual(ornaments.base(custom).points,custom.points);ornamentChecks++;
assert.equal(ornaments.base({motif:'custom',points:[[0,0]]}).points.length,4);ornamentChecks++;
assert.deepEqual(ornaments.normalize({points:[[2,2],[-3,-1],[NaN,0],['0',0]]}).points,[[1,1],[-1,0]]);ornamentChecks++;
assert.equal(ornaments.normalize({points:Array.from({length:40},()=>[0,0])}).points.length,32);ornamentChecks++;
assert.equal(ornaments.normalize({count:100,rotation:-300}).count,16);ornamentChecks++;
assert.equal(ornaments.normalize({rotation:-300}).rotation,-180);ornamentChecks++;
for(const motif of ['spiral','arc']){assert.equal(ornaments.base({motif}).closed,false);ornamentChecks++}
for(const l of ornaments.lessons)for(let i=0;i<3;i++){assert.equal(ornaments.answer(l.id,i).correct,i===l.answer);ornamentChecks++}
assert.equal(ornaments.answer('unknown',0),null);ornamentChecks++;
assert.equal(lex.entries.length,38);ornamentChecks++;
assert.ok(html.includes('initOrnaments();'));ornamentChecks++;
console.log({ornamentChecks,motifs:7,layouts:3,optionalLessons:6});

const customOrnamentChecks=new Function('localStorage','assert','ornaments','portfolio',prefix+`
{
let checks=0;
for(const type of Object.keys(options.type))for(const motif of Object.keys(ornaments.motifs))for(const side of ['left','right','both']){
 const p={...ornaments.defaults,motif,side,count:5,points:[[0,0],[-.6,.5],[0,1],[.6,.5]],size:16,angle:45},d=normalize({...defaults,type,customOrnament:p});
 assert.ok(d.customOrnament);assert.equal(d.customOrnament.side,side);
 const n=type==='earrings'&&side==='both'?2:1,s=render(d);
 assert.equal((s.match(/data-custom-ornament="/g)||[]).length,n);
 const plain=normalize({...d,customOrnament:null}),mesh=meshFor(d);
 assert.ok(mesh.length>meshFor(plain).length);
 assert.ok(mesh.every(f=>f.v.every(v=>v.every(Number.isFinite))));
 assert.doesNotMatch(render3d(d,25,20,1),/NaN|Infinity|undefined/);
 assert.deepEqual(portfolio.parse(portfolio.exportText([d],normalize),defaults,options,normalize).designs,[d]);
 checks++;
}
const d=normalize({...defaults,customOrnament:{...ornaments.defaults,motif:'custom',points:[[0,0],[-1,.5],[0,1],[1,.5]],size:25,angle:-90}});
const snapshot=JSON.stringify(d),p=d.customOrnament;
for(const [key,val] of [['size',99],['angle',181],['count',2.5],['layout','bad'],['metal','bad'],['color','bad'],['fill','yes'],['points',[[0,2]]],['points',Array(33).fill([0,0])],['side','bad']]){
 assert.equal(portfolio.validateDesign({...d,customOrnament:{...p,[key]:val}},defaults,options),false);checks++;
}
const clipped=normalize({...d,customOrnament:{...p,size:100,angle:200}});assert.equal(clipped.customOrnament.size,25);assert.equal(clipped.customOrnament.angle,180);assert.equal(JSON.stringify(d),snapshot);checks++;
assert.ok(!Object.hasOwn(normalize(defaults),'customOrnament'));checks++;
assert.equal(customOrnamentPositions({...d,type:'earrings',customOrnament:{...p,side:'left'}},decorativeBands('earrings')).length,1);checks++;
return checks;
}
`)({getItem:()=>null},assert,ornaments,portfolio);
assert.ok(html.includes('initCustomOrnamentBridge();'));
console.log({customOrnamentChecks:customOrnamentChecks+1,designTypes:4});

const multiOrnamentChecks=new Function('localStorage','assert','ornaments','portfolio',prefix+`
{
let checks=0;
const p=normalizeCustomOrnament({...ornaments.defaults,motif:'custom',points:[[0,0],[-1,.5],[0,1],[1,.5]],size:15,angle:45,side:'left',count:3}),q=normalizeCustomOrnament({...ornaments.defaults,motif:'leaf',size:12,angle:-90,side:'right',count:3});
for(const type of Object.keys(options.type))for(const count of [1,2,3,4])for(const side of ['left','right','both']){
 const list=Array.from({length:count},(_,i)=>({...i%2?p:q,side,angle:-90+i*90})),raw={...defaults,type,customOrnament:list[0],extraOrnaments:list.slice(1)},d=normalize(raw);
 assert.equal(allCustomOrnaments(d).length,count);
 const copies=type==='earrings'&&side==='both'?count*2:count;
 assert.equal((render(d).match(/data-custom-ornament="/g)||[]).length,copies);
 assert.ok(meshFor(d).length>meshFor(defaults).length||meshFor(d).length>meshFor(normalize({...d,customOrnament:null,extraOrnaments:[]})).length);
 assert.doesNotMatch(render3d(d,25,20,1),/NaN|Infinity|undefined/);
 assert.deepEqual(portfolio.parse(portfolio.exportText([d],normalize),defaults,options,normalize).designs,[d]);checks++;
}
const d=normalize({...defaults,customOrnament:p,extraOrnaments:[q]});const json=JSON.stringify(d);
const next=normalize({...d,extraOrnaments:[{...q,size:25}]});assert.equal(next.extraOrnaments[0].size,25);assert.equal(JSON.stringify(d),json);checks++;
assert.deepEqual(normalize({...defaults,extraOrnaments:[p,q]}).customOrnament,p);checks++;
assert.equal(allCustomOrnaments(normalize({...defaults,customOrnament:p,extraOrnaments:[q,q,q,q]})).length,4);checks++;
for(const extraOrnaments of [null,[],[q,q,q,q],[{...q,points:[[0,3]]}],[{...q,side:'bad'}]]){assert.equal(portfolio.validateDesign({...d,extraOrnaments},defaults,options),false);checks++}
assert.equal(portfolio.validateDesign({...defaults,extraOrnaments:[q]},defaults,options),false);checks++;
assert.deepEqual(normalize({...defaults,customOrnament:p}).customOrnament,p);checks++;
assert.ok(!Object.hasOwn(normalize({...defaults,customOrnament:p}),'extraOrnaments'));checks++;
return checks;
}
`)({getItem:()=>null},assert,ornaments,portfolio);
assert.ok(backupModel.isOptional('ornament.library'));assert.ok(!backupModel.isNote('ornament.library'));
assert.ok(html.includes("'ornament.library':ornLibrary"));
console.log({multiOrnamentChecks:multiOrnamentChecks+3,maxOrnaments:4,libraryLimit:50});

const composition=lex.composition;
let compositionChecks=0;
for(const type of ['ring','pendant','earrings','bracelet'])for(const stone of ['none','emerald','ruby','sapphire','diamond'])for(const metal of ['gold','silver','rose'])for(const width of [5,18]){
 const d={type,stone,metal,width,size:24},s=composition.study(d);
 assert.equal(s.features.length,stone==='none'?0:type==='bracelet'?3:type==='earrings'?2:1);
 assert.equal(s.center===null,stone==='none');
 if(s.center){assert.ok(Math.abs(s.center.x-160)<1e-8);assert.equal(s.left,.5);assert.equal(s.right,.5);assert.equal(s.ratio,48/width);assert.ok(s.contrast.ratio>=1&&s.contrast.ratio<=21)}else{assert.equal(s.ratio,null);assert.equal(s.contrast,null)}
 compositionChecks++;
}
for(const side of ['left','right','both'])for(const angle of [-180,-90,0,90,180]){
 const d={type:'earrings',stone:'none',metal:'gold',width:10,size:24,customOrnament:{size:15,angle,side},extraOrnaments:[{size:15,angle:angle+90,side}]},s=composition.study(d);
 assert.equal(s.features.length,side==='both'?4:2);
 if(side==='left')assert.equal(s.left,1);if(side==='right')assert.equal(s.right,1);
 for(const r of s.rhythm)if(r.count===2){assert.equal(r.gaps.reduce((a,b)=>a+b,0),360);assert.ok(r.gaps.includes(90));assert.ok(r.gaps.includes(270))}
 assert.ok(s.features.every(p=>[p.x,p.y,p.r].every(Number.isFinite)));compositionChecks++;
}
const compositionD={type:'ring',metal:'gold',stone:'ruby',width:10,size:24,customOrnament:{size:15,angle:90,side:'both'},extraOrnaments:[{size:15,angle:-90,side:'both'}]};
const compositionSvg='<svg viewBox="0 0 320 240"><circle cx="160" cy="66" r="24"/></svg>';
const compositionBefore=JSON.stringify(compositionD);
for(const guide of Object.keys(composition.guides)){const s=composition.overlay(compositionD,compositionSvg,guide);assert.equal(s.includes('data-composition-guide="axis"'),guide==='axis'||guide==='all');assert.equal(s.includes('data-composition-guide="thirds"'),guide==='thirds'||guide==='all');assert.equal(s.includes('data-composition-guide="focal"'),guide==='focal'||guide==='all');assert.doesNotMatch(s,/NaN|Infinity|undefined/);assert.equal(JSON.stringify(compositionD),compositionBefore);compositionChecks++}
assert.equal(composition.study(compositionD).left,.5);compositionChecks++;
assert.equal(composition.study(compositionD).rhythm[0].gaps[0],180);compositionChecks++;
for(const l of composition.lessons)for(let i=0;i<3;i++){assert.equal(composition.answer(l.id,i).correct,i===l.answer);compositionChecks++}
assert.equal(composition.answer('bad',0),null);compositionChecks++;
assert.ok(html.includes('initComposition();'));compositionChecks++;
console.log({compositionChecks,optionalLessons:8,guideModes:5});

const construction=lex.construction;
let constructionChecks=0;
const testNormalize=d=>JSON.parse(JSON.stringify(d));
for(const type of ['ring','pendant','earrings','bracelet'])for(const side of ['left','right','both'])for(const angle of [-180,-90,0,90,180]){
 const p={kind:'charm',size:8,angle,side},d={type,stone:'none',parts:[p],components:[{stone:'ruby',size:10,angle,side}]},s=construction.study(d,2);
 const copies=type==='earrings'&&side==='both'?2:1;
 assert.equal(s.zones.length,2*copies);assert.equal(s.tested,copies);assert.equal(s.pairs.length,copies);assert.ok(s.pairs.every(p=>p.status==='overlap'));
 assert.ok(s.zones.every(z=>Number.isFinite(z.x)&&Number.isFinite(z.y)&&z.r>0));const before=JSON.stringify(d);
 const next=construction.adjust(d,s.zones[0].id,45,100,testNormalize);assert.equal(next.components[0].angle,45);assert.equal(next.components[0].size,20);assert.equal(JSON.stringify(d),before);
 const best=construction.suggest(d,s.zones[0].id,2,testNormalize);assert.ok(best);assert.ok(best.after<=best.before);assert.equal(JSON.stringify(d),before);constructionChecks++;
}
const noElements={type:'ring',stone:'none'};
assert.equal(construction.study(noElements).tested,0);constructionChecks++;
assert.equal(construction.suggest(noElements,'bad',2,testNormalize),null);constructionChecks++;
assert.equal(construction.adjust(noElements,'bad',0,8,testNormalize),null);constructionChecks++;
const separate={type:'earrings',stone:'none',components:[{size:10,angle:0,side:'left'},{size:10,angle:0,side:'right'}]};
assert.equal(construction.study(separate).tested,0);constructionChecks++;
const ring={type:'ring',stone:'none',components:[{size:10,angle:0,side:'both'},{size:10,angle:25,side:'both'}]};
const ringStudy=construction.study(ring,12);assert.equal(ringStudy.pairs.length,1);assert.equal(ringStudy.pairs[0].status,'near');assert.equal(construction.study(ring,0).pairs.length,0);constructionChecks++;
assert.equal(construction.study(ring,100).threshold,12);constructionChecks++;
assert.equal(construction.study(ring,-1).threshold,0);constructionChecks++;
const everything={type:'ring',stone:'ruby',size:24,components:[{size:10,angle:0,side:'both'}],parts:[{kind:'chain',size:8,angle:0,side:'both'}],...Object.fromEntries(['enamelPanel','engraving','filigree','forming','casting','customOrnament'].map(k=>[k,{size:12,angle:0,side:'both'}])),extraOrnaments:[{size:15,angle:0,side:'both'}]};
assert.equal(construction.zones(everything).length,10);constructionChecks++;
const conSvg=construction.overlay(everything,'<svg viewBox="0 0 320 240"></svg>',2);
assert.equal((conSvg.match(/data-construction-zone="/g)||[]).length,10);assert.doesNotMatch(conSvg,/NaN|Infinity|undefined/);constructionChecks++;
for(const l of construction.lessons)for(let i=0;i<3;i++){assert.equal(construction.answer(l.id,i).correct,i===l.answer);constructionChecks++}
assert.equal(construction.answer('bad',0),null);constructionChecks++;
assert.ok(html.includes('initConstruction();'));constructionChecks++;
console.log({constructionChecks,optionalLessons:6,checkedComponentGroups:10});

const production=lex.production;let productionChecks=0;
for(const type of ['ring','pendant','earrings','bracelet'])for(const side of ['left','right','both'])for(const stone of ['none','ruby','diamond']){
 const d={type,metal:'silver',stone,setting:'bezel',components:[{stone:'emerald',setting:'prong',side}],parts:[{kind:'link',side,metal:'gold'}],customOrnament:{side},extraOrnaments:[{side}]},before=JSON.stringify(d),p=production.plan(d),n=type==='earrings'&&side==='both'?2:1;
 assert.equal(p.materials.find(x=>x.label==='Smaragd').count,n);
 assert.equal(p.materials.find(x=>x.label==='Egendesignet ornament').count,n*2);
 assert.equal(p.steps[0].id,'measure');assert.equal(p.steps.at(-1).id,'review');
 assert.equal(JSON.stringify(d),before);assert.ok(p.materials.every(x=>x.count===null||x.count>0));
 assert.equal(new Set(p.steps.map(s=>s.id)).size,p.steps.length);
 productionChecks+=7;
}
for(const l of production.lessons)for(let i=0;i<3;i++){assert.equal(production.answer(l.id,i).correct,i===l.answer);productionChecks++}
assert.equal(production.answer('invalid',0),null);productionChecks++;
assert.equal(production.plan({type:'ring',stone:'none',metal:'gold'}).steps.some(x=>x.id==='setting'),false);productionChecks++;
assert.equal(production.plan({type:'earrings',stone:'ruby',metal:'gold',setting:'bezel'}).materials.find(x=>x.label==='Rubin').count,2);productionChecks++;
assert.ok(html.includes('initProduction();'));productionChecks++;
console.log({productionChecks,optionalLessons:production.lessons.length});

const calc=lex.calculation;let calcChecks=0;
const calcPlan={type:'Ring',materials:[{label:'Sølv'},{label:'Stein',count:2},{label:'Emalje',count:null}]};
const calcBase={mode:'ring',diameter:18,width:4,thickness:1,density:10,allowance:10,metalPrice:10,hours:2,rate:300,overhead:50,margin:20,tax:25,prices:[100,20],quantities:[null,3],extras:0,confirmExtras:true};
for(const diameter of [10,18,30])for(const width of [1,4,8])for(const thickness of [.5,1,2]){
 const r=calc.calculate(calcPlan,{...calcBase,diameter,width,thickness});
 assert.ok(Math.abs(r.volume-Math.PI*thickness*(diameter+thickness)*width)<1e-9);
 assert.ok(Math.abs(r.purchaseMass-r.mass*1.1)<1e-9);
 assert.notEqual(r.cost,null);assert.ok(Math.abs(r.net-r.cost/.8)<1e-8);
 assert.ok(Math.abs(r.gross-r.net*1.25)<1e-8);assert.equal(r.rows[0].cost,200);assert.equal(r.rows[1].cost,60);calcChecks+=7;
}
for(const k of ['diameter','width','thickness','density','allowance','metalPrice','hours','rate','overhead','extras']){
 assert.equal(calc.calculate(calcPlan,{...calcBase,[k]:''}).cost,null);calcChecks++;
}
assert.equal(calc.calculate(calcPlan,{...calcBase,prices:[0,'']}).cost,null);
assert.notEqual(calc.calculate(calcPlan,{...calcBase,prices:[0,0]}).cost,null);
assert.equal(calc.calculate(calcPlan,{...calcBase,confirmExtras:false}).cost,null);
assert.equal(calc.calculate({...calcPlan,type:'Anheng'},{...calcBase,volume:200}).volume,200);
assert.equal(calc.calculate(calcPlan,{...calcBase,margin:100}).net,null);
assert.equal(calc.calculate(calcPlan,{...calcBase,tax:''}).gross,null);
assert.equal(calc.calculate(calcPlan,{...calcBase,quantities:[null,'']}).cost,null);
assert.equal(calc.calculate(calcPlan,{...calcBase,density:-1}).mass,null);
assert.ok(html.includes('initCalculation();'));calcChecks+=9;
for(const l of calc.lessons)for(let i=0;i<3;i++){assert.equal(calc.answer(l.id,i).correct,i===l.answer);calcChecks++}
assert.equal(calc.answer('invalid',0),null);calcChecks++;
console.log({calcChecks,optionalLessons:calc.lessons.length});

const atelier=lex.atelier;let atelierChecks=0;
const atelierNorm=d=>JSON.parse(JSON.stringify(d));
const atelierInputs={mode:'volume',volume:100,density:10,allowance:10,metalPrice:20,extras:0,hours:1,rate:100,overhead:0,margin:20,tax:0,confirmExtras:true,prices:[]};
for(const quantity of [1,2,5,1000])for(const amount of [0,1,10,10000])for(const complete of [true,false]){
 const x=atelier.normalize({projects:[{id:'p',name:'Ring',quantity,design:{type:'ring',metal:'silver',stone:'none'},inputs:{...atelierInputs,confirmExtras:complete},mappings:['s']}],stock:[{id:'s',name:'Sølv 925',unit:'g',quantity:amount}],suppliers:[]},atelierNorm),s=atelier.summary(x);
 assert.equal(s.units,quantity);assert.ok(Math.abs(s.inventory[0].required-1.1*quantity)<1e-8);
 assert.ok(Math.abs(s.inventory[0].shortage-Math.max(0,1.1*quantity-amount))<1e-8);
 assert.equal(s.cost!==null,complete);assert.deepEqual(atelier.normalize(x,atelierNorm),x);assert.equal(s.unmapped,0);atelierChecks+=6;
}
const atelierExample=atelier.normalize({suppliers:[{id:'a',name:'Leverandør'}],stock:[{id:'s',name:'Sølv 925',unit:'g',quantity:2,supplier:'a'},{id:'x',name:'Stein',unit:'stk',quantity:10}],projects:[{id:'p',collection:'A',quantity:3,design:{type:'ring',metal:'silver',stone:'none'},inputs:atelierInputs,mappings:['s']},{id:'q',collection:'B',quantity:2,design:{type:'ring',metal:'silver',stone:'none'},inputs:{...atelierInputs,volume:''},mappings:['s']}]},atelierNorm);
const atelierBefore=JSON.stringify(atelierExample),allAtelier=atelier.summary(atelierExample);
assert.equal(allAtelier.units,5);assert.equal(allAtelier.cost,null);assert.equal(allAtelier.inventory[0].required,null);assert.equal(allAtelier.inventory[0].shortage,null);assert.equal(allAtelier.unmapped,1);
assert.equal(atelier.summary(atelierExample,'A').units,3);assert.ok(Math.abs(atelier.summary(atelierExample,'A').inventory[0].shortage-1.3)<1e-8);assert.equal(JSON.stringify(atelierExample),atelierBefore);
assert.equal(atelier.normalize({...atelierExample,stock:[]},atelierNorm).projects[0].mappings[0],'');
assert.equal(atelier.normalize({...atelierExample,suppliers:[]},atelierNorm).stock[0].supplier,'');
assert.equal(atelier.normalize({...atelierExample,projects:[{...atelierExample.projects[0],mappings:['x']}]},atelierNorm).projects[0].mappings[0],'');
assert.equal(atelier.normalize({stock:[{id:123,name:'X',unit:'g',quantity:2}]},atelierNorm).stock.length,0);
assert.ok(backupModel.isOptional('atelier.state'));assert.ok(html.includes("'atelier.state':atelierState"));assert.ok(html.includes('initAtelier();'));atelierChecks+=15;
for(const l of atelier.lessons)for(let i=0;i<3;i++){assert.equal(atelier.answer(l.id,i).correct,i===l.answer);atelierChecks++}
assert.equal(atelier.answer('invalid',0),null);atelierChecks++;
console.log({atelierChecks,optionalLessons:atelier.lessons.length});

const business=lex.business;let businessChecks=0;
const businessNorm=d=>JSON.parse(JSON.stringify(d));
const businessProject={id:'p',name:'Ring',collection:'A',design:{type:'ring',metal:'silver',stone:'none'},inputs:{mode:'volume',volume:100,density:10,allowance:0,metalPrice:20,extras:0,hours:1,rate:100,overhead:0,margin:20,tax:25,confirmExtras:true,prices:[]}};
for(const q of [1,2,10,1000])for(const due of ['2026-12-13','2027-01-05','2028-02-29']){
 const p=business.product(businessProject,'p1',{},businessNorm),o=business.quote(p,'o1','Kunde A',q,due),s=business.normalize({products:[p],orders:[o]},businessNorm);
 assert.deepEqual([p.cost,p.net,p.gross],[12000,15000,18750]);assert.equal(business.summary(s).quotedNet,15000*q);
 assert.equal(business.transition(s,'o1','delivered'),null);
 const a=business.transition(s,'o1','accepted'),b=business.transition(a,'o1','production'),c=business.transition(b,'o1','delivered');
 assert.equal(business.summary(a).openNet,15000*q);assert.equal(business.summary(b).calendar.length,1);
 assert.equal(business.summary(c).result,3000*q);assert.equal(business.summary(c).deliveredGross,18750*q);
 assert.equal(business.transition(c,'o1','accepted'),null);assert.deepEqual(business.normalize(s,businessNorm),s);assert.equal(s.orders[0].status,'quote');
 assert.equal(business.summary(business.transition(s,'o1','cancelled')).quotedNet,0);businessChecks+=11;
}
const bp=business.product(businessProject,'p1',{},businessNorm);
assert.equal(business.quote(bp,'o','K',1,'2027-02-29'),null);assert.equal(business.quote({...bp,net:null},'o','K',1,'2027-02-28'),null);
const q1=business.quote(bp,'q1','K1',2,'2027-03-01'),q2=business.quote(bp,'q2','K2',1,'2027-01-01');
const bz=business.normalize({products:[],orders:[{...q1,status:'accepted'},{...q2,status:'production'}]},businessNorm);
assert.deepEqual(business.summary(bz).calendar.map(o=>o.id),['q2','q1']);assert.equal(business.summary(bz).openNet,45000);
assert.equal(business.normalize({orders:[{...q1,net:1e12}]},businessNorm).orders.length,0);
assert.ok(backupModel.isOptional('business.state'));assert.ok(html.includes("'business.state':businessState"));assert.ok(html.includes('initBusiness();'));businessChecks+=8;
for(const l of business.lessons)for(let i=0;i<3;i++){assert.equal(business.answer(l.id,i).correct,i===l.answer);businessChecks++}
console.log({businessChecks,optionalLessons:business.lessons.length});

const operations=lex.operations;let operationsChecks=0;
for(const opening of [0,10000,100000])for(const q of [1,5,10])for(const month of ['2026-12','2027-01']){
 let s=operations.normalize({opening,periods:[{month,income:10000,expense:5000,capacity:8}],stock:[{id:'s',name:'Sølv',unit:'g',opening:2}],capacity:[{id:'c',order:'a',month,hours:10}]});
 const b={orders:[{id:'a',status:'production',due:month+'-10'},{id:'o',status:'delivered',title:'Ring',gross:12500,net:10000,quantity:q}]};
 s=operations.add(s,{id:'p',kind:'purchase',date:month+'-01',item:'s',quantity:q,amount:500},b);
 s=operations.add(s,{id:'u',kind:'use',date:month+'-02',item:'s',quantity:2,amount:0},b);
 s=operations.add(s,{id:'r',kind:'receipt',date:month+'-03',order:'o'},b);
 const v=operations.summary(s,b,month);
 assert.equal(v.stock[0].balance,q);assert.equal(v.closing,opening+12500*q-500);assert.equal(v.sales,10000*q);assert.equal(v.remaining,-2);
 assert.equal(operations.add(s,{id:'r2',kind:'receipt',date:month+'-04',order:'o'},b),null);
 assert.equal(operations.add(s,{id:'u2',kind:'use',date:month+'-04',item:'s',quantity:q+1,amount:0},b),null);
 assert.deepEqual(operations.normalize(s),s);operationsChecks+=7;
}
const opsB={orders:[]},opsS=operations.normalize({opening:10000,periods:[{month:'2027-01',income:1000,expense:5000,capacity:20}]});
const opsPrior=operations.add(opsS,{id:'e1',date:'2026-12-31',kind:'expense',amount:2000},opsB);
const opsNext=operations.add(opsPrior,{id:'e2',date:'2027-01-01',kind:'income',amount:3000},opsB);
const opsReport=operations.summary(opsNext,opsB,'2027-01');
assert.equal(opsReport.opening,8000);assert.equal(opsReport.closing,11000);assert.equal(opsReport.incomeVariance,2000);assert.equal(opsReport.expenseVariance,5000);
assert.equal(operations.add(opsNext,{id:'e3',date:'2027-02-29',kind:'income',amount:1},opsB),null);
assert.equal(operations.add(opsNext,{id:'e3',date:'2027-01-01',kind:'receipt',order:'x'},opsB),null);
assert.equal(operations.summary(operations.normalize({}),opsB,'2027-01').closing,null);
assert.ok(backupModel.isOptional('operations.state'));assert.ok(html.includes("'operations.state':operationsState"));assert.ok(html.includes('initOperations();'));operationsChecks+=10;
for(const l of operations.lessons)for(let i=0;i<3;i++){assert.equal(operations.answer(l.id,i).correct,i===l.answer);operationsChecks++}
console.log({operationsChecks,optionalLessons:operations.lessons.length});

const master=lex.master;let masterChecks=0;
const masterDesign={type:'ring',metal:'silver',stone:'none',customOrnament:{side:'both'},parts:[{kind:'link',side:'both',metal:'silver'}]};
const masterInputs={mode:'volume',volume:100,density:10,allowance:0,metalPrice:20,extras:0,hours:1,rate:100,overhead:0,margin:20,tax:25,confirmExtras:true,prices:[]};
const masterProject={design:{type:'ring',metal:'silver',stone:'none'},inputs:masterInputs,collection:'A',mappings:['s']};
const masterCtx={foundation:true,legacyFinal:true,saved:[masterDesign],atelier:{projects:[masterProject,{...masterProject,design:{...masterProject.design,type:'bracelet'}}],stock:[{id:'s',unit:'g'}]},business:{orders:[{id:'o',status:'delivered',gross:125,net:100,quantity:1}]},operations:{opening:0,periods:[{income:0,expense:0,capacity:1}],events:[{kind:'purchase',item:'s'},{kind:'use',item:'s'},{kind:'receipt',order:'o',amount:125,net:100}],capacity:[{order:'o'}]}};
assert.ok(Object.values(master.evidence(masterCtx)).every(Boolean));assert.equal(master.overview(masterCtx,[]).total,62);masterChecks+=2;
let masterProgress=[];
for(const s of [...master.stages,master.final]){
 assert.ok(master.status(masterCtx,masterProgress).find(r=>r.id===s.id).ready);
 assert.equal(master.submit(masterCtx,masterProgress,s.id,[]).status,'incomplete');masterChecks+=2;
 const correct=s.questions.map(q=>q.answer);
 for(let i=0;i<correct.length;i++){const wrong=correct.map((v,j)=>i===j?(v+1)%3:v),r=master.submit(masterCtx,masterProgress,s.id,wrong);assert.equal(r.status,'retry');assert.deepEqual(r.passed,masterProgress);masterChecks+=2}
 const r=master.submit(masterCtx,masterProgress,s.id,correct);assert.equal(r.status,'passed');masterProgress=r.passed;masterChecks++;
}
assert.equal(master.overview(masterCtx,masterProgress).current,62);assert.equal(master.overview(masterCtx,masterProgress).badges,5);
assert.equal(master.submit({...masterCtx,legacyFinal:false},masterProgress.slice(0,4),'final',master.final.questions.map(q=>q.answer)).status,'locked');
assert.deepEqual(master.normalize(['final']),[]);assert.deepEqual(master.normalize(['design','commerce']),['design']);masterChecks+=5;
assert.equal(master.evidence({...masterCtx,saved:[]}).design,false);
assert.equal(master.evidence({...masterCtx,atelier:{...masterCtx.atelier,projects:[masterProject]}}).commerce,false);
assert.equal(master.evidence({...masterCtx,operations:{...masterCtx.operations,events:[]}}).operations,false);
assert.equal(master.status({...masterCtx,foundation:false},[])[0].ready,false);
assert.equal(master.status(masterCtx,[])[1].ready,false);
assert.ok(backupModel.isOptional('master.passed'));assert.ok(html.includes("'master.passed':masterPassed"));assert.ok(html.includes('initMaster();'));masterChecks+=8;
{
 const p=master.practice,day=86400000,t=1700000000000,id='design:0',profile={design:master.stages[0].questions.map((_,i)=>i!==0)};
 assert.equal(p.queue(profile,{},t).length,1);
 assert.equal(p.queue(profile,{},t)[0].due,true);
 let history=p.record({},id,false,t);
 assert.deepEqual(history[id],{attempts:1,correct:0,streak:0,last:t,due:t});
 assert.equal(p.question(p.queue(profile,history,t)[0]).q,p.variants[id].q);
 const intervals=[1,3,7,14,30,30];let now=t;
 for(const interval of intervals){history=p.record(history,id,true,now);assert.equal(history[id].due,now+interval*day);assert.equal(p.queue({},history,now)[0].due,false);assert.equal(p.queue({},history,history[id].due)[0].due,true);now=history[id].due}
 const early=p.record(history,id,true,history[id].last+1000);assert.equal(early[id].streak,history[id].streak);assert.equal(early[id].due,history[id].due);
 const reset=p.record(early,id,false,early[id].last+1000);assert.equal(reset[id].streak,0);assert.equal(reset[id].last,reset[id].due);
 assert.deepEqual(p.record(history,'invalid',true,now),history);
 assert.deepEqual(p.record(history,id,true,t),history);
 assert.deepEqual(p.normalize({'invalid':history[id],[id]:{...history[id],correct:10000}}),{});
 assert.deepEqual(p.normalize(history),history);
 const allStages=[...master.stages,master.final],canonical=allStages.flatMap(s=>s.questions.map((q,i)=>({id:s.id+':'+i,s,q,i})));
 assert.equal(Object.keys(p.variants).length,58);
 assert.deepEqual(Object.keys(p.variants).sort(),canonical.map(x=>x.id).sort());
 assert.equal(new Set(Object.values(p.variants).map(v=>v.q)).size,58);
 for(const item of canonical){const v=p.variants[item.id];assert.notEqual(v.q,item.q.q);assert.equal(v.choices.length,3);assert.equal(new Set(v.choices).size,3);assert.ok(Number.isInteger(v.answer)&&v.answer>=0&&v.answer<3&&v.why);
  assert.deepEqual(p.question(item),item.q);
  const history=p.record({},item.id,true,t),next=p.queue({},history,t)[0];assert.equal(next.id,item.id);assert.deepEqual(p.question(next),v);
 }
 assert.ok(backupModel.isOptional('master.practice'));
 console.log({masterPracticeIntervals:intervals.length,masterPracticeVariants:Object.keys(p.variants).length});
}
{
 const j=master.journal,t=1700000000000,day=86400000;
 const e1={kind:'exam',at:t,stage:'design',score:19,total:20},e2={kind:'practice',at:t+1,id:'design:0',correct:false},e3={kind:'practice',at:t+2,id:'design:0',correct:true},e4={kind:'exam',at:t+3,stage:'design',score:20,total:20};
 let journal=[];for(const e of [e1,e2,e3,e4])journal=j.record(journal,e);
 assert.deepEqual(journal,[e1,e2,e3,e4]);
 const o=j.overview(journal);assert.equal(o.exams,2);assert.equal(o.practice,2);assert.equal(o.practiceCorrect,1);assert.equal(o.stages.length,5);
 assert.deepEqual(o.stages[0],{id:'design',title:master.stages[0].title,attempts:2,first:19,latest:20,best:20,total:20});
 assert.equal(o.stages[1].latest,null);assert.deepEqual(o.entries,[e4,e3,e2,e1]);
 assert.deepEqual(j.normalize([e1,{...e1,score:21},{...e1,total:19},{...e2,id:'invalid'},{...e3,correct:1},{...e1,at:-1}]),[e1]);
 assert.equal(j.record(Array.from({length:j.limit},(_,i)=>({...e1,at:t+i})),{...e4,at:t+j.limit}).length,j.limit);
 const profile={design:master.stages[0].questions.map((_,i)=>i>=2)},h=master.practice.record({},'design:0',true,t);
 const cal=j.calendar(profile,h,t);
 assert.equal(cal.length,2);assert.equal(cal[0].key,'due');assert.equal(cal[0].count,1);assert.equal(cal[1].at,t+day);assert.equal(cal[1].count,1);
 assert.equal(j.calendar(profile,h,t+day)[0].count,2);
 assert.ok(backupModel.isOptional('master.journal'));assert.ok(html.includes("'master.journal':masterJournal"));
 console.log({masterJournalLimit:j.limit,masterJournalStages:o.stages.length});
}
console.log({masterChecks,masterPoints:62,existingPoints:293});

const artLibrary=globalThis.JewelryStyles.library;let artLibraryChecks=0;
assert.equal(globalThis.JewelryStyles.entries.length,9);assert.equal(artLibrary.entries.length,32);assert.equal(new Set(artLibrary.entries.map(e=>e.id)).size,32);artLibraryChecks+=3;
for(const e of artLibrary.entries){
 assert.equal(globalThis.JewelryStyles.get(e.id),null);assert.ok(e.sources.every(s=>s[1].startsWith('https://')));
 assert.ok(artLibrary.search(e.title).includes(e));assert.ok(artLibrary.search('',e.group).includes(e));assert.equal(artLibrary.submit([],e.id,[]).status,'incomplete');artLibraryChecks+=5;
 const correct=e.questions.map(q=>q.answer);
 for(let i=0;i<correct.length;i++){assert.equal(artLibrary.submit([],e.id,correct.map((v,j)=>i===j?(v+1)%3:v)).status,'retry');assert.equal(artLibrary.submit([],e.id,correct.map((v,j)=>i===j?-1:v)).status,'incomplete');artLibraryChecks+=2}
 assert.deepEqual(artLibrary.submit([],e.id,correct).passed,[e.id]);assert.notEqual(artLibrary.template(e.id),e.design);assert.deepEqual(artLibrary.normalize([e.id,e.id,'bad']),[e.id]);artLibraryChecks+=3;
}
assert.equal(artLibrary.search('','Kunstnere','I').length,2);assert.equal(artLibrary.search('','Tradisjoner','I').length,6);assert.equal(artLibrary.search('zzzz').length,0);
assert.ok(backupModel.isOptional('artLibrary.passed'));assert.ok(html.includes("'artLibrary.passed':artLibraryPassed"));assert.ok(html.includes('initArtLibrary();'));artLibraryChecks+=6;
for(const v of artLibrary.volumes){
 assert.equal(artLibrary.search('','all',v.id).length,8);
 assert.equal(artLibrary.status(v.ids).find(x=>x.id===v.id).earned,true);
 assert.ok(artLibrary.status(v.ids).filter(x=>x.id!==v.id).every(x=>!x.earned));
 assert.equal(artLibrary.record(v.ids,v.id).points,16);
 assert.equal(artLibrary.record(v.ids.slice(1),v.id),null);
 assert.deepEqual(artLibrary.record(v.ids,v.id).passed,v.ids);
 artLibraryChecks+=6;
}
assert.equal(artLibrary.record(artLibrary.entries.map(e=>e.id),'all'),null);
assert.equal(artLibrary.status(artLibrary.volumes[0].ids).find(v=>v.id==='I').earnedPoints,16);
assert.equal(artLibrary.search('samisk','all','II').some(e=>e.id==='sami-risku'),true);
artLibraryChecks+=3;
assert.equal(artLibrary.search('','Ornamentikk','III').length,8);
assert.equal(artLibrary.search('','Ornamentikk','I').length,0);
const atlasOrnaments=artLibrary.search('','all','III').filter(e=>e.design.customOrnament);
assert.equal(atlasOrnaments.length,6);
for(const e of atlasOrnaments){const copy=artLibrary.template(e.id);assert.deepEqual(copy,e.design);assert.notEqual(copy.customOrnament,e.design.customOrnament);copy.customOrnament.size=8;assert.notEqual(copy.customOrnament.size,e.design.customOrnament.size);artLibraryChecks+=3}
assert.equal(artLibrary.status(artLibrary.volumes[0].ids).filter(v=>v.earned).length,1);
assert.equal(artLibrary.record(artLibrary.volumes[0].ids,'I').points,16);artLibraryChecks+=5;
const gemArt=artLibrary.search('','Edelsteinestetikk','IV');
assert.equal(gemArt.length,8);assert.equal(gemArt.reduce((n,e)=>n+e.palette.length,0),27);assert.equal(artLibrary.search('','Edelsteinestetikk','I').length,0);
for(const e of gemArt){assert.ok(e.palette.length>=3);assert.ok(e.palette.every(([name,hex])=>name&&/^#[0-9a-f]{6}$/i.test(hex)));assert.equal(e.sources.length,2);assert.ok(e.sources.every(([name,url])=>name&&url.startsWith('https://')));artLibraryChecks+=4;}
assert.equal(artLibrary.volumes.length,4);assert.equal(artLibrary.status(artLibrary.volumes[2].ids).filter(v=>v.earned).length,1);artLibraryChecks+=5;
console.log({artLibraryChecks,articles:32,questions:64,volumes:4});

const expandedGemChecks=new Function('localStorage','assert','portfolio','lex',prefix+`
let checks=0;
assert.equal(Object.keys(options.stone).length,17);assert.equal(Object.keys(options.accent).length,17);checks+=2;
for(const [id,g] of Object.entries(lex.studioGems)){
 assert.equal(options.stone[id],g.name);assert.equal(lex.harmony.stones[id].name,g.name);checks+=2;
 const plan=lex.production.plan({type:'earrings',metal:'silver',stone:id,setting:'bezel',components:[{stone:id,setting:'prong',side:'left'}]});
 assert.equal(plan.materials.filter(x=>x.label===g.name).reduce((n,x)=>n+x.count,0),3);checks++;
 for(const type of Object.keys(options.type))for(const cut of ['round','oval']){
  const d=normalize({...defaults,type,stone:id,cut,accent:id,components:[{stone:id,cut,setting:'bezel',size:10,angle:45,side:'left'}]});
  assert.equal(d.stone,id);assert.equal(d.components[0].stone,id);assert.equal(d.accent,id);
  assert.ok(portfolio.validateDesign(d,defaults,options));
  assert.deepEqual(portfolio.parse(portfolio.exportText([d],normalize),defaults,options,normalize).designs,[d]);
  const f=meshFor(d);assert.ok(f.length&&f.every(x=>x.v.every(v=>v.every(Number.isFinite))));
  const two=render(d);assert.doesNotMatch(two,/NaN|undefined|Infinity/);assert.doesNotMatch(render3d(d,35,25,1),/NaN|undefined|Infinity/);
  if(g.shape==='cabochon')assert.ok(two.includes('data-slip="cabochon"'));
  if(!['none','change'].includes(g.effect))assert.ok(two.includes('data-gem-effect="'+g.effect+'"'));
  checks+=8+Number(g.shape==='cabochon')+Number(!['none','change'].includes(g.effect));
 }
}
return checks;
`)({getItem:()=>null},assert,portfolio,lex);
console.log({expandedGemChecks,studioMaterials:16,newMaterials:12});

const gemLight=lex.gemLight;let gemLightChecks=0;
for(const stone of Object.keys(gemLight.materials))for(const source of ['day','warm'])for(const angle of [-60,0,60])for(const cut of ['facet','cabochon']){
 const raw={stone,source,angle,light:35,strength:75},x=gemLight.sample(raw,cut);
 assert.ok(Number.isFinite(x.shift)&&Math.abs(x.shift)<=43);assert.doesNotMatch(gemLight.render(raw,cut),/NaN|undefined|Infinity/);assert.ok(x.visibility>=0&&x.visibility<=1);gemLightChecks+=3;
}
assert.notEqual(gemLight.sample({stone:'alexandrite',source:'day'},'facet').colors[0],gemLight.sample({stone:'alexandrite',source:'warm'},'facet').colors[0]);
assert.notEqual(gemLight.sample({stone:'cat-eye',angle:60},'cabochon').shift,gemLight.sample({stone:'cat-eye',angle:-60},'cabochon').shift);
assert.ok(gemLight.sample({strength:100},'facet').visibility<gemLight.sample({strength:100},'cabochon').visibility);
const glAnswers=gemLight.questions.map(q=>q.answer);
assert.equal(gemLight.submit([],glAnswers).passed.length,8);
for(let i=0;i<8;i++)assert.equal(gemLight.submit([],glAnswers.map((v,j)=>i===j?(v+1)%3:v)).status,'retry');
assert.equal(gemLight.submit([],[]).status,'incomplete');assert.equal(gemLight.passed(['star']).length,0);gemLightChecks+=14;
assert.ok(backupModel.isOptional('gemLight.state'));assert.ok(backupModel.isOptional('gemLight.passed'));assert.ok(html.includes("'gemLight.state':gemLightState"));assert.ok(html.includes("'gemLight.passed':gemLightPassed"));gemLightChecks+=4;
console.log({gemLightChecks,studyMaterials:12,questions:8});

const gemCluster=lex.gemCluster;let clusterChecks=0;
for(const layout of Object.keys(gemCluster.layouts))for(const count of [3,5,7,12]){
 const c=gemCluster.generate(layout,count,'opal','ruby'),r=gemCluster.report(c);
 assert.equal(c.stones.length,count);assert.equal(r.count,count);assert.equal(Object.values(r.materials).reduce((a,b)=>a+b,0),count);assert.doesNotMatch(gemCluster.render(c),/NaN|undefined|Infinity/);clusterChecks+=4;
 for(const angle of [-180,0,90]){assert.ok(gemCluster.positions({...c,angle}).every(x=>[x.x,x.y,x.size].every(Number.isFinite)));assert.equal(gemCluster.report({...c,angle}).overlaps.length,r.overlaps.length);clusterChecks+=2}
 for(const side of ['left','right','both']){const plan=lex.production.plan({type:'earrings',metal:'silver',stone:'none',gemCluster:{...c,side}});assert.equal(plan.materials.filter(x=>x.detail.startsWith('Komposisjonsstein')).reduce((n,x)=>n+x.count,0),count*(side==='both'?2:1));clusterChecks++}
}
const gcAnswers=gemCluster.questions.map(q=>q.answer);
assert.equal(gemCluster.submit([],gcAnswers).passed.length,6);assert.equal(gemCluster.passed(['focus']).length,0);clusterChecks+=2;
for(let i=0;i<6;i++){assert.equal(gemCluster.submit([],gcAnswers.map((a,j)=>i===j?(a+1)%3:a)).status,'retry');clusterChecks++}
assert.equal(gemCluster.report({stones:[{stone:'opal',x:0,y:0,size:5},{stone:'ruby',x:0,y:0,size:5}]}).overlaps.length,1);clusterChecks++;
const clusterStudioChecks=new Function('localStorage','assert','portfolio','g',prefix+`
let checks=0;
for(const layout of Object.keys(g.layouts))for(const type of ['ring','pendant','earrings','bracelet'])for(const side of ['left','right','both']){
 const d=normalize({...defaults,type,stone:'none',gemCluster:{...g.generate(layout,7,'opal','ruby'),side}});
 assert.equal(d.gemCluster.stones.length,7);assert.ok(portfolio.validateDesign(d,defaults,options));assert.deepEqual(portfolio.parse(portfolio.exportText([d],normalize),defaults,options,normalize).designs,[d]);
 const svg=render(d);assert.doesNotMatch(svg,/NaN|undefined|Infinity/);assert.equal((svg.match(/data-gem-cluster=/g)||[]).length,type==='earrings'&&side==='both'?2:1);
 assert.ok(meshFor(d).every(x=>x.v.every(v=>v.every(Number.isFinite))));assert.doesNotMatch(render3d(d,35,25,1),/NaN|undefined|Infinity/);checks+=7;
}
return checks;
`)({getItem:()=>null},assert,portfolio,gemCluster);
assert.ok(backupModel.isOptional('gemCluster.state'));assert.ok(backupModel.isOptional('gemCluster.passed'));assert.ok(html.includes("'gemCluster.state':gemClusterState"));assert.ok(html.includes("'gemCluster.passed':gemClusterPassed"));
console.log({clusterChecks,clusterStudioChecks,layouts:6,questions:6});

const clusterFitChecks=new Function('localStorage','assert','m',prefix+`
let checks=0;
for(const type of Object.keys(options.type))for(const side of ['left','right','both'])for(const layout of Object.keys(m.gemCluster.layouts)){
 const d=normalize({...defaults,type,gemCluster:{...m.gemCluster.generate(layout,7,'opal','ruby'),side}}),r=m.construction.clusterReport(d,2),copy=JSON.stringify(d);
 assert.equal(r.clusterCount,type==='earrings'&&side==='both'?14:7);
 assert.ok(r.external.length>0);
 assert.ok(r.internal.every(p=>p.a.startsWith('gemCluster:')&&p.b.startsWith('gemCluster:')));
 assert.ok(r.external.every(p=>p.a.startsWith('gemCluster:')!==p.b.startsWith('gemCluster:')));
 assert.ok(r.pairs.every(p=>r.zones.find(z=>z.id===p.a).side===r.zones.find(z=>z.id===p.b).side));
 const svg=m.construction.overlay(d,render(d),2);
 assert.equal((svg.match(/data-construction-zone="gemCluster:/g)||[]).length,r.clusterCount);assert.doesNotMatch(svg,/NaN|undefined|Infinity/);
 const next=m.construction.clusterSuggest(d,2,normalize);assert.equal(JSON.stringify(d),copy);
 if(next){assert.deepEqual({...next.design,gemCluster:null},{...d,gemCluster:null});assert.ok(next.after.external+next.after.outside<=next.before.external+next.before.outside);checks+=2}
 checks+=8;
}
const out=m.construction.clusterReport(normalize({...defaults,stone:'none',gemCluster:{stones:[{stone:'opal',x:50,y:50,size:20}],scale:1.2}}),2);
assert.equal(out.outside.length,1);
assert.equal(m.construction.clusterReport(normalize(defaults),2).clusterCount,0);
assert.equal(m.construction.clusterSuggest(normalize(defaults),2,normalize),null);
return checks+3;
`)({getItem:()=>null},assert,lex);
console.log({clusterFitChecks});

const settingAcademy=lex.settingAcademy;
let settingChecks=0;
assert.equal(Object.keys(settingAcademy.types).length,7);assert.equal(settingAcademy.questions.length,8);settingChecks+=2;
for(const type of Object.keys(settingAcademy.types))for(const count of [3,7,12])for(const radius of [10,24])for(const gap of [0,8]){
 const d=settingAcademy.normalize({type,count,radius,gap}),g=settingAcademy.geometry(d),copy=JSON.stringify(d);
 assert.deepEqual(settingAcademy.normalize(d),d);
 assert.ok(g.stones.every(p=>[p.x,p.y,p.r].every(Number.isFinite)));
 assert.equal(g.stones.length,type==='halo'?d.count+1:['prong','bezel','tension'].includes(type)?1:d.count);
 assert.equal(g.prongs.length,type==='prong'?d.count:0);
 for(const view of ['top','side']){const svg=settingAcademy.render(d,view);assert.ok(svg.includes('<svg'));assert.doesNotMatch(svg,/NaN|undefined|Infinity/)}
 assert.equal(JSON.stringify(d),copy);settingChecks+=7;
}
const settingAnswers=settingAcademy.questions.map(q=>q.answer),settingEarned=settingAcademy.questions.map(q=>q.id);
assert.deepEqual(settingAcademy.submit([],settingAnswers).passed,settingEarned);
assert.equal(settingAcademy.submit([],[]).status,'incomplete');settingChecks+=2;
for(let i=0;i<8;i++){const wrong=settingAnswers.map((v,j)=>i===j?(v+1)%3:v);assert.equal(settingAcademy.submit([],wrong).status,'retry');assert.deepEqual(settingAcademy.submit(settingEarned,wrong).passed,settingEarned);settingChecks+=2}
assert.ok(backupModel.isOptional('settingAcademy.state'));assert.ok(backupModel.isOptional('settingAcademy.passed'));
assert.ok(html.includes("'settingAcademy.state':settingStudyState"));assert.ok(html.includes("'settingAcademy.passed':settingStudyPassed"));settingChecks+=4;
console.log({settingChecks,settingTypes:7,questions:8});

const mountChecks=new Function('localStorage','assert','portfolio','lex',prefix+`
let checks=0;
const m=lex.mountStudio;
for(const type of Object.keys(options.type))for(const stone of ['ruby','opal'])for(const setting of ['prong','bezel'])for(const count of [3,6,8]){
 const mount=m.normalize({count,wall:.2,height:.4,angle:30}),d=normalize({...defaults,type,stone,setting,mount,components:[{stone:'ruby',cut:'round',setting,mount}],gemCluster:{stones:[{stone:'opal',setting,mount}]}});
 assert.deepEqual(normalize(d),d);assert.ok(portfolio.validateDesign(d,defaults,options));assert.deepEqual(portfolio.parse(portfolio.exportText([d],normalize),defaults,options,normalize).designs,[d]);
 const svg=render(d);assert.ok(svg.includes('data-custom-mount="'+setting+'"'));assert.doesNotMatch(svg,/NaN|undefined|Infinity/);
 assert.ok(meshFor(d).every(x=>x.v.every(v=>v.every(Number.isFinite))));assert.doesNotMatch(render3d(d,35,25,1),/NaN|undefined|Infinity/);
 assert.ok(lex.construction.zones(d).some(z=>z.key==='stone'&&Math.abs(z.r-m.radius(d))<1e-8));
 assert.equal(portfolio.validateDesign({...d,mount:{...mount,count:99}},defaults,options),false);
 const legacy=normalize({...defaults,type,stone,setting});assert.ok(!Object.hasOwn(legacy,'mount'));assert.ok(!render(legacy).includes('data-custom-mount'));
 checks+=11;
}
return checks;
`)({getItem:()=>null},assert,portfolio,lex);
console.log({mountChecks});

const illustratedArticles=artLibrary.images;
assert.equal(illustratedArticles.length>=34,true);
assert.equal(new Set(illustratedArticles.map(x=>x.image)).size,illustratedArticles.length);
for(const p of illustratedArticles){assert.ok(artLibrary.get(p.article));assert.ok(p.alt&&p.accession&&p.creator&&p.institution&&p.rights);assert.ok(p.image.startsWith('https://'));assert.ok(p.source.startsWith('https://'));assert.ok(artLibrary.imagesFor(p.article).some(x=>x.image===p.image));}
assert.equal(artLibrary.imagesFor('qing').length>=2,true);
assert.ok(html.includes('dataset.artImageGallery'));assert.ok(html.includes('img.onerror'));assert.ok(html.includes('img.alt=p.alt'));
console.log({museumPhotographs:illustratedArticles.length,illustratedArticles:new Set(illustratedArticles.map(x=>x.article)).size});

assert.ok(artLibrary.imagesFor('mughal').some(x=>x.objectId===56226&&x.rights.startsWith('Public Domain')));
assert.ok(artLibrary.imagesFor('rene-lalique').some(x=>x.accession==='57.936'&&x.rights.startsWith('CC0')));
assert.ok(artLibrary.imagesFor('faberge').filter(x=>x.institution==='The Walters Art Museum').length>=2);
assert.ok(artLibrary.imagesFor('islamic-geometry').some(x=>x.objectId===447085));
for(const p of illustratedArticles){assert.ok(p.rights.startsWith('Public Domain')||p.rights.startsWith('CC0')||/^CC BY(?:-SA)? (?:2\.[05]|3\.0|4\.0)$/.test(p.rights));if(/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(p.image)){assert.ok(p.photographer&&p.licenseUrl&&p.changes);assert.ok(p.source.startsWith('https://commons.wikimedia.org/wiki/File:'));}}

for(const id of ['georg-jensen','david-andersen','bunadssolv','labradorite-flash','moonstone-glow','star-sapphire','ametrine-zones'])assert.ok(artLibrary.imagesFor(id).length>0);
assert.ok(html.includes('license.href=p.licenseUrl'));assert.ok(html.includes("'Foto: '+p.photographer"));

for(const id of ['opal-play','cat-eye','alexandrite-light','sami-risku','norwegian-rosemaling','japanese-seigaiha','celtic-interlace','art-deco-geometry'])assert.ok(artLibrary.imagesFor(id).length>0);
assert.ok(artLibrary.imagesFor('japanese-seigaiha').some(p=>p.kind==='illustrasjon'&&p.photographer.includes('Shisma')));
assert.ok(artLibrary.imagesFor('sami-risku').some(p=>p.accession==='NF.06725-057'));
assert.ok(artLibrary.imagesFor('alexandrite-light').some(p=>p.alt.includes('ikke et kontrollert')));
assert.ok(artLibrary.volumes.find(v=>v.id==='IV').ids.every(id=>artLibrary.imagesFor(id).length>0));

assert.ok(artLibrary.entries.every(e=>artLibrary.imagesFor(e.id).length>0));
for(const id of ['asante','art-smith','arts-crafts','maori-pattern','calder','gijs-bakker'])assert.ok(artLibrary.imagesFor(id).length>0);
assert.ok(artLibrary.imagesFor('art-smith').some(p=>p.accession==='2007.61.8'&&p.rightsSource));
assert.ok(artLibrary.imagesFor('asante').some(p=>p.accession==='1935.310'&&p.rights.startsWith('CC0')));
assert.ok(artLibrary.imagesFor('arts-crafts').some(p=>p.accession==='1996.290'));
for(const id of ['calder','gijs-bakker'])assert.ok(artLibrary.imagesFor(id).some(p=>p.role==='biografisk'));
assert.ok(html.includes('Biografisk referanse. Fotografiet dokumenterer ikke et smykkearbeid'));


 // Individual illustration registry: coverage and integrity, independent of network.
 const extractRegistry=name=>{
  const marker='const '+name+'=Object.freeze(';
  const start=html.indexOf(marker)+marker.length;
  const end=html.indexOf(');\n',start);
  assert.ok(start>=marker.length&&end>start);
  return JSON.parse(html.slice(start,end));
 };
 const individualFigures=extractRegistry('individualStudyFigures');
 const individualPhotos=extractRegistry('individualMaterialPhotos');
 const lexKeys=new Set(lex.entries.map(e=>'lex:'+e.id));
 assert.equal(lexKeys.size,38);
 assert.equal(Object.keys(individualFigures).length,30);
 assert.equal(Object.keys(individualPhotos).length,14);
 for(const e of lex.entries)assert.ok(individualFigures['lex:'+e.id]||individualPhotos['lex:'+e.id],e.id+' missing individual illustration');
 for(const [key,figure] of Object.entries(individualFigures)){
  assert.ok(lexKeys.has(key)||/^practice:[0-3]$/.test(key));
  assert.ok(figure.title&&figure.caption);
  assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);
  assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 for(const [key,p] of Object.entries(individualPhotos)){
  assert.ok(lexKeys.has(key));
  assert.ok(p.title&&p.alt&&p.credit&&p.rights&&p.caption&&p.changes);
  assert.match(p.image,/^https:\/\/upload\.wikimedia\.org\//);
  assert.match(p.source,/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
  assert.match(p.license,/^https:\/\/creativecommons\.org\//);
 }
 assert.equal(new Set(Object.values(individualPhotos).map(p=>p.image)).size,14);
 for(const k of ['setting','technique','material','learning'])assert.equal((html.match(new RegExp('<figure[^>]+data-'+k+'-illustration=','g'))||[]).length,7);
 for(let i=0;i<4;i++)assert.ok(individualFigures['practice:'+i]);
 assert.equal(artLibrary.images.length,34);
 const uniquePhotos=new Set([...artLibrary.images.map(p=>p.image),...Object.values(individualPhotos).map(p=>p.image)]);
 assert.equal(uniquePhotos.size,46);
 console.log({illustrationRegistryChecks:true,lexiconCoverage:38,practiceCoverage:4,uniqueImages:uniquePhotos.size+58,imagePlacements:106});


 // Grundkurs: the mapping is title-guarded, and all sources must resolve.
 const schoolFigures=extractRegistry('schoolStudyFigures');
 const schoolMap=extractRegistry('schoolStudyMap');
 const schoolLessons=JSON.parse(html.slice(html.indexOf('const lessons=')+14,html.indexOf('];',html.indexOf('const lessons='))+1));
 assert.equal(schoolMap.length,18);
 assert.equal(Object.keys(schoolFigures).length,6);
 assert.equal(schoolMap.reduce((n,m)=>n+m.keys.length,0),22);
 for(const [i,m] of schoolMap.entries()){
  assert.equal(m.title,schoolLessons[i].title);
  assert.ok(m.keys.length);
  for(const key of m.keys){
   if(key.startsWith('lex:'))assert.ok(individualFigures[key]);
   else if(key.startsWith('new:'))assert.ok(schoolFigures[key.slice(4)]);
   else {assert.ok(key.startsWith('fixed:'));assert.ok(html.includes('data-material-illustration="'+key.slice(6)+'"'));}
  }
 }
 for(const figure of Object.values(schoolFigures)){assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);}
 console.log({schoolIllustrated:18,newSchoolFigures:6,schoolSourceBindings:22,uniqueImages:110,imagePlacements:130});

 // Gemmology illustrations: every canonical module ID resolves to a source.
 const gemFigures=extractRegistry('gemStudyFigures');
 const gemMap=extractRegistry('gemStudyMap');
 const gemSourceText=readFileSync(new URL('./gemology.js',import.meta.url),'utf8');
 const gemModuleRows=JSON.parse(gemSourceText.slice(gemSourceText.indexOf('const modules=')+14,gemSourceText.indexOf('];',gemSourceText.indexOf('const modules='))+1));
 assert.equal(Object.keys(gemMap).length,18);
 assert.equal(Object.keys(gemFigures).length,13);
 assert.equal(Object.values(gemMap).reduce((n,m)=>n+m.keys.length,0),21);
 for(const module of gemModuleRows){
  const item=gemMap[module.id];assert.ok(item);assert.equal(item.title,module.title);
  assert.ok(item.keys.length);
  for(const key of item.keys){
   if(key.startsWith('new:'))assert.ok(gemFigures[key.slice(4)]);
   else if(key.startsWith('school:'))assert.ok(schoolFigures[key.slice(7)]);
   else if(key.startsWith('lex:'))assert.ok(individualFigures[key]||individualPhotos[key]);
   else {assert.ok(key.startsWith('fixed:'));assert.ok(html.includes('<figure')&&html.includes('data-material-illustration="'+key.slice(6)+'"'));}
  }
 }
 for(const figure of Object.values(gemFigures)){assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);}
 const schoolPlacements=schoolMap.reduce((n,m)=>n+m.keys.reduce((sum,key)=>sum+(key.startsWith('lex:')?Number(!!individualFigures[key])+Number(!!individualPhotos[key]):1),0),0);
 const gemPlacements=Object.values(gemMap).reduce((n,m)=>n+m.keys.reduce((sum,key)=>sum+(key.startsWith('lex:')?Number(!!individualFigures[key])+Number(!!individualPhotos[key]):1),0),0);
 assert.equal(schoolPlacements,24);
 assert.equal(gemPlacements,21);
 console.log({gemStudyCoverage:18,newGemFigures:13,gemPlacements,uniqueImages:123,imagePlacements:106+schoolPlacements+gemPlacements});


 // Case and lapidary illustration coverage.
 const caseFigures=extractRegistry('caseStudyFigures');
 const lapFigures=extractRegistry('lapStudyFigures');
 const lapMap=extractRegistry('lapStudyMap');
 const readJsonArray=(source,name)=>{const marker='const '+name+'=',start=source.indexOf(marker)+marker.length;return JSON.parse(source.slice(start,source.indexOf('];',start)+1))};
 const caseRows=readJsonArray(gemSourceText,'cases');
 const lapRows=readJsonArray(readFileSync(new URL('./lapidary.js',import.meta.url),'utf8'),'lessons');
 assert.equal(caseRows.length,9);assert.equal(Object.keys(caseFigures).length,9);
 assert.equal(lapRows.length,8);assert.equal(Object.keys(lapMap).length,8);assert.equal(Object.keys(lapFigures).length,4);
 for(const row of caseRows)assert.equal(caseFigures[row.id].title,row.title);
 for(const row of lapRows){const key=lapMap[row.id];assert.ok(key);if(key.startsWith('new:'))assert.equal(lapFigures[key.slice(4)].title,row.title);else if(key.startsWith('fixed:'))assert.ok(html.includes('data-material-illustration="'+key.slice(6)+'"'));else assert.ok(['model:brilliant','model:step','model:ray'].includes(key));}
 for(const figure of [...Object.values(caseFigures),...Object.values(lapFigures)]){assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);}
 console.log({caseCoverage:9,lapidaryCoverage:8,newAuthoredFigures:13,uniqueAuthoredAssets:136,placements:168});


 // Emaljeverksted: canonical lesson coverage and original accessible figures.
 const enamelFigures=extractRegistry('enamelStudyFigures');
 const enamelStudyModel=new Function(readFileSync(new URL('./enamel.js',import.meta.url),'utf8')+';return globalThis.JewelryEnamel')();
 assert.equal(enamelStudyModel.lessons.length,8);
 assert.equal(Object.keys(enamelFigures).length,8);
 for(const lesson of enamelStudyModel.lessons){
  const figure=enamelFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.title);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({enamelStudyCoverage:8,uniqueAuthoredAssets:144,placements:176,illustratedLearningUnits:103});


 // Graveringsverksted: all canonical lesson IDs and accessible original figures.
 const engravingFigures=extractRegistry('engravingStudyFigures');
 const engravingStudyModel=new Function(readFileSync(new URL('./engraving.js',import.meta.url),'utf8')+';return globalThis.JewelryEngraving')();
 assert.equal(engravingStudyModel.lessons.length,8);
 assert.equal(Object.keys(engravingFigures).length,8);
 for(const lesson of engravingStudyModel.lessons){
  const figure=engravingFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.title);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({engravingStudyCoverage:8,uniqueAuthoredAssets:152,placements:184,illustratedLearningUnits:111});

 // Filigranverksted: all canonical lesson IDs and accessible original figures.
 const filigreeFigures=extractRegistry('filigreeStudyFigures');
 const filigreeStudyModel=new Function(readFileSync(new URL('./filigree.js',import.meta.url),'utf8')+';return globalThis.JewelryFiligree')();
 assert.equal(filigreeStudyModel.lessons.length,8);
 assert.equal(Object.keys(filigreeFigures).length,8);
 for(const lesson of filigreeStudyModel.lessons){
  const figure=filigreeFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.title);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({filigreeStudyCoverage:8,uniqueAuthoredAssets:160,placements:192,illustratedLearningUnits:119});

 // Metallformingsverksted: all canonical lesson IDs and accessible original figures.
 const formingFigures=extractRegistry('formingStudyFigures');
 const formingStudyModel=new Function(readFileSync(new URL('./forming.js',import.meta.url),'utf8')+';return globalThis.JewelryForming')();
 assert.equal(formingStudyModel.lessons.length,8);
 assert.equal(Object.keys(formingFigures).length,8);
 for(const lesson of formingStudyModel.lessons){
  const figure=formingFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.title);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({formingStudyCoverage:8,uniqueAuthoredAssets:168,placements:200,illustratedLearningUnits:127});

 // Støpeverksted: all canonical lesson IDs and accessible original figures.
 const castingFigures=extractRegistry('castingStudyFigures');
 const castingStudyModel=new Function(readFileSync(new URL('./casting.js',import.meta.url),'utf8')+';return globalThis.JewelryCasting')();
 assert.equal(castingStudyModel.lessons.length,8);
 assert.equal(Object.keys(castingFigures).length,8);
 for(const lesson of castingStudyModel.lessons){
  const figure=castingFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.title);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({castingStudyCoverage:8,uniqueAuthoredAssets:176,placements:208,illustratedLearningUnits:135});

 // Kjede- og lenkeverksted: all canonical lesson IDs and accessible original figures.
 const chainsFigures=extractRegistry('chainsStudyFigures');
 const chainsStudyModel=new Function(readFileSync(new URL('./chains.js',import.meta.url),'utf8')+';return globalThis.JewelryChains')();
 assert.equal(chainsStudyModel.lessons.length,8);
 assert.equal(Object.keys(chainsFigures).length,8);
 for(const lesson of chainsStudyModel.lessons){
  const figure=chainsFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.title);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({chainsStudyCoverage:8,uniqueAuthoredAssets:184,placements:216,illustratedLearningUnits:143});

 // Perleverksted: all canonical lesson IDs and accessible original figures.
 const beadFigures=extractRegistry('beadStudyFigures');
 const beadStudyModel=new Function(readFileSync(new URL('./beads.js',import.meta.url),'utf8')+';return globalThis.JewelryBeads')();
 assert.equal(beadStudyModel.lessons.length,6);
 assert.equal(Object.keys(beadFigures).length,6);
 for(const lesson of beadStudyModel.lessons){
  const figure=beadFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.title);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({beadStudyCoverage:6,uniqueAuthoredAssets:190,placements:222,illustratedLearningUnits:149});

 // Halskjedestudio: all canonical lesson IDs and accessible original figures.
 const necklaceFigures=extractRegistry('necklaceStudyFigures');
 const necklaceStudyModel=new Function(readFileSync(new URL('./necklace.js',import.meta.url),'utf8')+';return globalThis.JewelryNecklace')();
 assert.equal(necklaceStudyModel.lessons.length,6);
 assert.equal(Object.keys(necklaceFigures).length,6);
 for(const lesson of necklaceStudyModel.lessons){
  const figure=necklaceFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.title);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({necklaceStudyCoverage:6,uniqueAuthoredAssets:196,placements:228,illustratedLearningUnits:155});

 // Kolleksjonsverksted: all canonical lesson IDs and accessible original figures.
 const collectionFigures=extractRegistry('collectionStudyFigures');
 const collectionStudyModel=new Function(readFileSync(new URL('./collection-set.js',import.meta.url),'utf8')+';return globalThis.JewelrySet')();
 assert.equal(collectionStudyModel.lessons.length,6);
 assert.equal(Object.keys(collectionFigures).length,6);
 for(const lesson of collectionStudyModel.lessons){
  const figure=collectionFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.title);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({collectionStudyCoverage:6,uniqueAuthoredAssets:202,placements:234,illustratedLearningUnits:161});

 // Ornamentverksted: canonical question IDs and accessible original figures.
 const ornamentFigures=extractRegistry('ornamentStudyFigures');
 const ornamentStudyLessons=lex.ornaments.lessons;
 assert.equal(ornamentStudyLessons.length,6);
 assert.equal(Object.keys(ornamentFigures).length,6);
 assert.equal(new Set(Object.values(ornamentFigures).map(f=>f.svg)).size,6);
 for(const lesson of ornamentStudyLessons){
  const figure=ornamentFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.q);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({ornamentStudyCoverage:6,uniqueAuthoredAssets:208,placements:240,illustratedLearningUnits:167});

 // Komposisjonsakademi: canonical question IDs and accessible original figures.
 const compositionFigures=extractRegistry('compositionStudyFigures');
 const compositionStudyLessons=lex.composition.lessons;
 assert.equal(compositionStudyLessons.length,8);
 assert.equal(Object.keys(compositionFigures).length,8);
 assert.equal(new Set(Object.values(compositionFigures).map(f=>f.svg)).size,8);
 for(const lesson of compositionStudyLessons){
  const figure=compositionFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.q);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({compositionStudyCoverage:8,uniqueAuthoredAssets:216,placements:248,illustratedLearningUnits:175});

 // Konstruksjonsakademi: canonical question IDs and accessible original figures.
 const constructionFigures=extractRegistry('constructionStudyFigures');
 const constructionStudyLessons=lex.construction.lessons;
 assert.equal(constructionStudyLessons.length,6);
 assert.equal(Object.keys(constructionFigures).length,6);
 assert.equal(new Set(Object.values(constructionFigures).map(f=>f.svg)).size,6);
 for(const lesson of constructionStudyLessons){
  const figure=constructionFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.q);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({constructionStudyCoverage:6,uniqueAuthoredAssets:222,placements:254,illustratedLearningUnits:181});

 // Produksjonsakademi: canonical question IDs and accessible original figures.
 const productionFigures=extractRegistry('productionStudyFigures');
 const productionStudyLessons=lex.production.lessons;
 assert.equal(productionStudyLessons.length,6);
 assert.equal(Object.keys(productionFigures).length,6);
 assert.equal(new Set(Object.values(productionFigures).map(f=>f.svg)).size,6);
 for(const lesson of productionStudyLessons){
  const figure=productionFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.q);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({productionStudyCoverage:6,uniqueAuthoredAssets:228,placements:260,illustratedLearningUnits:187});

 // Kalkulasjonsakademi: canonical question IDs and accessible original figures.
 const calculationFigures=extractRegistry('calculationStudyFigures');
 const calculationStudyLessons=lex.calculation.lessons;
 assert.equal(calculationStudyLessons.length,6);
 assert.equal(Object.keys(calculationFigures).length,6);
 assert.equal(new Set(Object.values(calculationFigures).map(f=>f.svg)).size,6);
 for(const lesson of calculationStudyLessons){
  const figure=calculationFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.q);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({calculationStudyCoverage:6,uniqueAuthoredAssets:234,placements:266,illustratedLearningUnits:193});

 // Atelierakademi: canonical question IDs and accessible original figures.
 const atelierFigures=extractRegistry('atelierStudyFigures');
 const atelierStudyLessons=lex.atelier.lessons;
 assert.equal(atelierStudyLessons.length,6);
 assert.equal(Object.keys(atelierFigures).length,6);
 assert.equal(new Set(Object.values(atelierFigures).map(f=>f.svg)).size,6);
 for(const lesson of atelierStudyLessons){
  const figure=atelierFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.q);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({atelierStudyCoverage:6,uniqueAuthoredAssets:240,placements:272,illustratedLearningUnits:199});

 // Smykkebedrift: canonical question IDs and accessible original figures.
 const businessFigures=extractRegistry('businessStudyFigures');
 const businessStudyLessons=lex.business.lessons;
 assert.equal(businessStudyLessons.length,6);
 assert.equal(Object.keys(businessFigures).length,6);
 assert.equal(new Set(Object.values(businessFigures).map(f=>f.svg)).size,6);
 for(const lesson of businessStudyLessons){
  const figure=businessFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.q);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({businessStudyCoverage:6,uniqueAuthoredAssets:246,placements:278,illustratedLearningUnits:205});


 // Driftsakademi: canonical question IDs and accessible original figures.
 const operationsFigures=extractRegistry('operationsStudyFigures');
 const operationsStudyLessons=lex.operations.lessons;
 assert.equal(operationsStudyLessons.length,6);
 assert.equal(Object.keys(operationsFigures).length,6);
 assert.equal(new Set(Object.values(operationsFigures).map(f=>f.svg)).size,6);
 for(const lesson of operationsStudyLessons){
  const figure=operationsFigures[lesson.id];
  assert.ok(figure);assert.equal(figure.title,lesson.q);
  assert.ok(figure.caption);assert.match(figure.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.match(figure.svg,/<\/svg>$/);assert.doesNotMatch(figure.svg,/<script|<image\b|\bon\w+=/i);
 }
 console.log({operationsStudyCoverage:6,uniqueAuthoredAssets:252,placements:284,illustratedLearningUnits:211});

 // Master exam review: reuse specialist assets; new figures for the final exam only.
 const masterFinalFigures=extractRegistry('masterFinalStudyFigures');
 const masterStudyBanks={ornaments:extractRegistry('ornamentStudyFigures'),composition:extractRegistry('compositionStudyFigures'),construction:extractRegistry('constructionStudyFigures'),production:extractRegistry('productionStudyFigures'),calculation:extractRegistry('calculationStudyFigures'),atelier:extractRegistry('atelierStudyFigures'),business:extractRegistry('businessStudyFigures'),operations:extractRegistry('operationsStudyFigures')};
 let masterReuse=0;
 for(const stage of lex.master.stages)for(const q of stage.questions){const [bank,id]=q.id.split(':');assert.equal(masterStudyBanks[bank][id].title,q.q);masterReuse++}
 assert.equal(masterReuse,50);
 assert.equal(Object.keys(masterFinalFigures).length,8);
 assert.equal(new Set(Object.values(masterFinalFigures).map(f=>f.svg)).size,8);
 for(const [i,q] of lex.master.final.questions.entries()){const f=masterFinalFigures[i];assert.equal(f.title,q.q);assert.ok(f.caption);assert.match(f.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);assert.match(f.svg,/<\/svg>$/);assert.doesNotMatch(f.svg,/<script|<image\b|\bon\w+=/i)}
 assert.ok(html.includes('appendMasterStudyFigure(feedback,s.id,q,i)'));
 console.log({masterStudyCoverage:58,reusedAssets:50,newAssets:8,uniqueAuthoredAssets:260,placements:342,illustratedLearningUnits:269});
 const scenarioFigures=extractRegistry('masterVariantStudyFigures');
 assert.equal(Object.keys(scenarioFigures).length,23);
 assert.equal(new Set(Object.values(scenarioFigures).map(f=>f.svg)).size,23);
 const variantRows=[...lex.master.stages,lex.master.final];
 let variantCoverage=0;
 for(const s of variantRows)for(const [i,q] of s.questions.entries()){
  const key=s.id+':'+i,v=lex.master.practice.variants[key],f=scenarioFigures[key];
  assert.ok(v);
  if(f){assert.equal(f.title,v.q);assert.ok(f.caption);assert.match(f.svg,/<svg[^>]*role="img" aria-label="[^"]+"/);assert.match(f.svg,/<\/svg>$/);assert.doesNotMatch(f.svg,/<script|<image\b|\bon\w+=/i)}
  else if(s.id==='final')assert.equal(masterFinalFigures[i].title,q.q);
  else {const [bank,id]=q.id.split(':');assert.equal(masterStudyBanks[bank][id].title,q.q)}
  variantCoverage++;
 }
 assert.equal(variantCoverage,58);
 assert.ok(html.includes('appendMasterStudyFigure(feedback,item.s.id,item.q,item.i,\'practice-\',q)'));
 console.log({variantCoverage,newScenarioAssets:23,reusedVariantAssets:35});


 // Pulje 105: graphical journal is derived from existing data, including empty state.
 {
 const begin=script.indexOf('function journalDashboard('),end=script.indexOf('function renderMasterJournal(){',begin);
 assert.ok(begin>=0&&end>begin);
 const render=new Function(script.slice(begin,end)+';return journalDashboard')();
 const doc={createElement(tag){return {tag,dataset:{},children:[],attrs:{},append(...c){this.children.push(...c)},setAttribute(k,v){this.attrs[k]=v}}}};
 const flat=n=>[n,...n.children.flatMap(flat)];
 const empty=flat(render(doc,{exams:0,practice:0,practiceCorrect:0,stages:[{id:'x',title:'Prøve',attempts:0}]},[]));
 const full=flat(render(doc,{exams:3,practice:4,practiceCorrect:3,stages:[{id:'x',title:'Prøve',attempts:3,total:8,first:2,latest:6,best:7}]},[{due:true,count:2},{due:false,count:5,at:Date.UTC(2026,11,15)}]));
 assert.ok(empty.some(n=>n.textContent==='–'));
 assert.ok(empty.some(n=>n.textContent==='Ingen oppgaver planlagt.'));
 assert.equal(empty.filter(n=>n.tag==='progress').length,0);
 assert.ok(full.some(n=>n.textContent==='75 %'));
 assert.ok(full.some(n=>n.textContent==='2'));
 assert.deepEqual(full.filter(n=>n.tag==='progress').map(n=>n.value),[2,6,7,2,5]);
 assert.ok(full.filter(n=>n.tag==='progress').every(n=>n.attrs['aria-label']&&n.value<=n.max));
 assert.deepEqual(full.filter(n=>n.tag==='progress').map(n=>n.max),[8,8,8,5,5]);
 console.log({masterDashboardScenarios:8});
 }

 // Pulje 106: journal filters preserve event order and stored history.
 {
 const begin=script.indexOf('function filterMasterJournal('),end=script.indexOf('function renderMasterJournal(){',begin);
 assert.ok(begin>=0&&end>begin);
 const filter=new Function(script.slice(begin,end)+';return filterMasterJournal')();
 const now=1700000000000,d=86400000,events=[{kind:'exam',stage:'a',at:now},{kind:'practice',id:'b:1',at:now-d},{kind:'practice',id:'a:0',at:now-8*d},{kind:'exam',stage:'b',at:now-31*d},{kind:'exam',stage:'a',at:now-7*d},{kind:'practice',id:'b:0',at:now+1}];
 const f=(kind,stage,days)=>filter(events,{kind,stage,days},now);
 assert.deepEqual(f('all','all','all'),events);
 assert.equal(f('exam','all','all').length,3);
 assert.equal(f('practice','a','all').length,1);
 assert.equal(f('all','a','all').length,3);
 assert.equal(f('all','all','7').length,3);
 assert.equal(f('all','all','30').length,4);
 assert.equal(f('exam','a','7').length,2);
 assert.equal(f('exam','b','7').length,0);
 assert.equal(filter([],{},now).length,0);
 assert.equal(events.length,6);
 console.log({masterHistoryFilterScenarios:10});
 }

 // Pulje 107: subject statistics distinguish exams, practice and scheduling.
 {
 const begin=script.indexOf('function masterSubjectStatistics('),end=script.indexOf('function renderMasterProfile(){',begin);
 assert.ok(begin>=0&&end>begin);
 const stats=new Function(script.slice(begin,end)+';return masterSubjectStatistics')();
 const stages=[{id:'design',questions:[{id:'ornaments:a'},{id:'ornaments:b'},{id:'composition:a'}]},{id:'final',questions:[{}]}];
 const profile={design:[true,false,false]},queue=[{s:stages[0],q:stages[0].questions[1],id:'design:1',due:true,record:{attempts:3,correct:2}},{s:stages[0],q:stages[0].questions[2],id:'design:2',due:false,record:{attempts:1,correct:1}},{s:stages[1],q:{},id:'final:0',due:true}];
 const x=stats(stages,profile,queue,new Set(['final:0'])),empty=stats(stages,{},[],new Set());
 assert.equal(Object.keys(x).length,3);
 assert.equal(x.ornaments.total,2);
 assert.equal(x.ornaments.attempted,2);
 assert.equal(x.ornaments.correct,1);
 assert.equal(x.ornaments.gaps,1);
 assert.equal(x.ornaments.practiceAttempts,3);
 assert.equal(x.ornaments.practiceCorrect,2);
 assert.equal(x.ornaments.due,1);
 assert.equal(x.composition.scheduled,1);
 assert.equal(x.composition.gaps,1);
 assert.equal(x.final.attempted,0);
 assert.equal(x.final.doneToday,1);
 assert.equal(x.final.due,0);
 assert.equal(empty.ornaments.attempted,0);
 assert.equal(empty.ornaments.practiceAttempts,0);
 assert.equal(empty.final.total,1);
 const all=stats([...lex.master.stages,lex.master.final],{},[],new Set());
 assert.equal(Object.keys(all).length,9);
 assert.equal(Object.values(all).reduce((n,r)=>n+r.total,0),58);
 console.log({masterSubjectStatisticsScenarios:18});
 }

 // Pulje 108: subject selection retains order, schedule and session completion.
 {
 const begin=script.indexOf('function masterSubjectQueue('),end=script.indexOf('function renderMasterPlan(){',begin);
 assert.ok(begin>=0&&end>begin);
 const select=new Function(script.slice(begin,end)+';return masterSubjectQueue')();
 const rows=[{id:'design:0',s:{id:'design'},q:{id:'ornaments:a'},due:true},{id:'design:1',s:{id:'design'},q:{id:'composition:a'},due:true},{id:'design:2',s:{id:'design'},q:{id:'ornaments:b'},due:false},{id:'final:0',s:{id:'final'},q:{},due:true}];
 const done=new Set(['design:0']);
 assert.equal(select(rows,'all',done).rows.length,4);
 assert.deepEqual(select(rows,'all',done).pending.map(x=>x.id),['design:1','final:0']);
 assert.equal(select(rows,'ornaments',done).rows.length,2);
 assert.equal(select(rows,'ornaments',done).pending.length,0);
 assert.equal(select(rows,'ornaments',new Set()).pending[0].id,'design:0');
 assert.equal(select(rows,'composition',done).pending[0].id,'design:1');
 assert.equal(select(rows,'final',done).pending[0].id,'final:0');
 assert.equal(select(rows,'business',done).rows.length,0);
 assert.equal(select([],'all',done).pending.length,0);
 assert.equal(rows.length,4);assert.equal(done.size,1);
 const stages=[...lex.master.stages,lex.master.final],profile=Object.fromEntries(stages.map(s=>[s.id,s.questions.map(()=>false)]));
 const queue=lex.master.practice.queue(profile,{},1700000000000);
 assert.equal(select(queue,'all',new Set()).pending.length,58);
 assert.deepEqual(['ornaments','composition','construction','production','calculation','atelier','business','operations','final'].map(id=>select(queue,id,new Set()).pending.length),[6,8,6,6,6,6,6,6,8]);
 console.log({masterSubjectQueueScenarios:12});
 }

 // Pulje 109: free training is a separate in-memory learning activity.
 {
 const begin=script.indexOf('function masterFreeTrainingBank('),end=script.indexOf('let masterFreeSubject=',begin);
 assert.ok(begin>=0&&end>begin);
 const {bank,result}=new Function(script.slice(begin,end)+';return {bank:masterFreeTrainingBank,result:masterFreeTrainingResult}')();
 const stages=[{id:'design',questions:[{id:'ornaments:a',answer:1},{id:'composition:b',answer:2}]},{id:'final',questions:[{answer:0}]}],v={'design:0':{answer:2}},all=bank(stages,'all',v),a={'design:0':2,'final:0':1,unknown:0};
 assert.equal(all.length,3);
 assert.equal(all[0].question,v['design:0']);
 assert.equal(all[1].question,stages[0].questions[1]);
 assert.equal(bank(stages,'ornaments',{}).length,1);
 assert.equal(bank(stages,'final',v)[0].id,'final:0');
 assert.equal(bank(stages,'business',v).length,0);
 assert.deepEqual(result(all,a),{total:3,answered:2,correct:1});
 assert.equal(result(all,{}).answered,0);
 assert.equal(result([],a).correct,0);
 assert.equal(Object.keys(a).length,3);
 const actual=[...lex.master.stages,lex.master.final],original=bank(actual,'all',null),alternate=bank(actual,'all',lex.master.practice.variants);
 assert.equal(original.length,58);
 assert.equal(alternate.length,58);
 assert.equal(new Set(original.map(x=>x.id)).size,58);
 assert.deepEqual(['ornaments','composition','construction','production','calculation','atelier','business','operations','final'].map(id=>bank(actual,id,null).length),[6,8,6,6,6,6,6,6,8]);
 assert.deepEqual(result(original,Object.fromEntries(original.map(x=>[x.id,x.question.answer]))),{total:58,answered:58,correct:58});
 const ui=script.slice(end,script.indexOf('function renderMasterPlan(){',end));
 assert.doesNotMatch(ui,/\b(?:write|recordMasterJournal)\s*\(|masterPracticeHistory|masterPracticeDone|masterPassed|masterProfile/);
 console.log({masterFreeTrainingScenarios:16});
 }

 // Pulje 110: completed free-training sessions have independent local records.
 {
 const begin=script.indexOf('function masterFreeTrainingBank('),end=script.indexOf('function persistMasterTraining(',begin);
 assert.ok(begin>=0&&end>begin);
 const {bank,normalize,stats,record}=new Function(script.slice(begin,end)+';return {bank:masterFreeTrainingBank,normalize:masterTrainingNormalize,stats:masterTrainingStatistics,record:masterTrainingRecord}')();
 const stages=[{id:'design',questions:[{id:'ornaments:a',answer:0},{id:'composition:a',answer:1}]},{id:'final',questions:[{answer:2}]}],items=bank(stages,'all',null),answers={'design:0':0,'design:1':1,'final:0':0};
 const r=record([],stages,'all',false,items,answers,100),s=stats(r,'all',false),empty=stats(r,'all',true),rec=record(r,stages,'all',false,items,{'design:0':0,'design:1':1,'final:0':2},200);
 assert.equal(r.length,1);assert.equal(r[0].correct,2);
 assert.deepEqual(s,{sessions:1,answered:3,correct:2,best:2,last:2,total:3});
 assert.equal(empty.best,null);assert.equal(empty.sessions,0);
 assert.equal(record(r,stages,'all',false,items,{},200),null);
 assert.equal(record(r,stages,'all',false,items,answers,-1),null);
 assert.equal(normalize([{...r[0],total:4}],stages).length,0);
 assert.equal(normalize([{...r[0],subject:'wrong'}],stages).length,0);
 assert.equal(normalize(Array(301).fill(r[0]),stages).length,300);
 assert.equal(stats(rec,'all',false).best,3);assert.equal(stats(rec,'all',false).last,3);assert.equal(stats(rec,'all',false).sessions,2);assert.equal(r.length,1);
 const actual=[...lex.master.stages,lex.master.final],a=bank(actual,'all',null),b=bank(actual,'ornaments',lex.master.practice.variants),aAnswers=Object.fromEntries(a.map(x=>[x.id,x.question.answer])),bAnswers=Object.fromEntries(b.map(x=>[x.id,x.question.answer]));
 const aa=record([],actual,'all',false,a,aAnswers,300),bb=record(aa,actual,'ornaments',true,b,bAnswers,400);
 assert.equal(stats(bb,'all',false).best,58);assert.equal(stats(bb,'ornaments',true).best,6);assert.equal(stats(bb,'ornaments',false).sessions,0);
 const persist=script.slice(end,script.indexOf('let masterFreeSubject=',end));
 assert.ok(persist.includes("write('master.freeTraining',next)"));
 assert.doesNotMatch(persist,/masterPracticeHistory|masterPracticeDone|masterPassed|masterProfile|recordMasterJournal/);
 assert.ok(script.includes("masterTrainingNormalize(read('master.freeTraining',[]),[...m.stages,m.final])"));
 console.log({masterTrainingRecordChecks:20});
 }

 // Pulje 111: adaptive priority, legacy sessions and validated backup.
 {
 const begin=script.indexOf('function masterFreeTrainingBank('),end=script.indexOf('function persistMasterTraining(',begin);
 const {bank,normalize,record,stats,order}=new Function(script.slice(begin,end)+';return {bank:masterFreeTrainingBank,normalize:masterTrainingNormalize,record:masterTrainingRecord,stats:masterTrainingQuestionStats,order:masterAdaptiveOrder}')();
 const stages=[{id:'design',questions:[{id:'ornaments:a',answer:0},{id:'ornaments:b',answer:1},{id:'composition:c',answer:2}]}],items=bank(stages,'all',null),answers={'design:0':0,'design:1':0,'design:2':2};
 const legacy={subject:'all',variants:false,at:1,total:3,correct:2},r=record([legacy],stages,'all',false,[...items].reverse(),answers,2),st=stats(r,false);
 assert.equal(r.length,2);assert.ok(!Object.hasOwn(r[0],'answers'));
 assert.equal(r[1].answers['design:1'],false);
 assert.equal(st['design:0'].attempts,1);assert.equal(st['design:1'].last,false);
 assert.equal(order(items,st)[0].id,'design:1');assert.equal(items[0].id,'design:0');
 assert.deepEqual(stats(r,true),{});
 assert.equal(normalize([{...r[1],correct:3}],stages).length,0);
 assert.equal(normalize([{...r[1],answers:{'design:0':true}}],stages).length,0);
 assert.equal(record([],stages,'all',false,[items[0],items[0],items[2]],answers,2),null);
 assert.equal(record([],stages,'all',false,items,{'design:0':0,'design:1':0,'design:2':99},2),null);
 assert.equal(order(items,{'design:0':{last:true,attempts:1,correct:1}})[0].id,'design:1');
 const bs=backupSource.indexOf('function validTrainingHistory('),be=backupSource.indexOf('function registry(ctx)',bs);
 const valid=new Function(backupSource.slice(bs,be)+';return validTrainingHistory')();
 assert.ok(valid(r,stages));assert.ok(valid([],stages));assert.ok(!valid([null],stages));
 assert.ok(!valid([{...r[1],correct:3}],stages));assert.ok(!valid([{...r[1],answers:{'design:0':true,'unknown':false,'design:2':true}}],stages));
 assert.ok(!valid([{...r[1],extra:1}],stages));assert.ok(!valid(Array(301).fill(legacy),stages));assert.ok(!valid([{...legacy,subject:'bad'}],stages));
 const registry={'master.freeTraining':v=>valid(v,stages)},data={'master.freeTraining':r};
 assert.ok(backupModel.isOptional('master.freeTraining'));
 const serialized=backupModel.serialize(data,registry);assert.ok(serialized.ok);
 assert.deepEqual(backupModel.parse(serialized.text,registry).data,data);
 assert.ok(backupModel.validate({},registry).ok);
 const map=new Map(),store={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
 assert.ok(backupModel.restore(store,data,registry).ok);assert.deepEqual(JSON.parse(map.get(backupModel.prefix+'master.freeTraining')),r);
 assert.ok(html.includes("'master.freeTraining':masterTrainingHistory"));
 console.log({masterAdaptiveAndBackupChecks:28});
 }

 // Pulje 112: the knowledge atlas distinguishes question modes and last answers.
 {
 const begin=script.indexOf('function masterFreeTrainingBank('),end=script.indexOf('function persistMasterTraining(',begin);
 assert.ok(begin>=0&&end>begin);
 const atlas=new Function(script.slice(begin,end)+';return masterKnowledgeAtlas')();
 const stages=[{id:'design',questions:[{id:'ornaments:a',q:'A'},{id:'ornaments:b',q:'B'},{id:'composition:c',q:'C'}]},{id:'final',questions:[{q:'D'}]}],variants={'design:0':{q:'A2'},'design:1':{q:'B2'},'final:0':{q:'D2'}},records=[{variants:false,answers:{'design:0':true,'design:1':true}},{variants:false,answers:{'design:1':false}},{variants:true,answers:{'design:0':false,'final:0':true}},{variants:false,correct:2}],g=atlas(stages,records,variants),empty=atlas(stages,[],variants);
 assert.equal(g.length,3);
 assert.equal(g[0].standard.correct,1);assert.equal(g[0].standard.incorrect,1);
 assert.equal(g[0].alternate.incorrect,1);assert.equal(g[0].alternate.unseen,1);
 assert.equal(g[0].questions[1].standard.attempts,2);assert.equal(g[0].questions[1].standard.correct,1);assert.equal(g[0].questions[1].standard.state,'incorrect');
 assert.equal(g[1].standard.unseen,1);assert.equal(g[1].questions[0].alternate,null);
 assert.equal(g[2].alternate.correct,1);assert.equal(g[2].standard.unseen,1);
 assert.equal(empty[0].standard.unseen,2);assert.equal(empty[0].alternate.unseen,2);assert.equal(records.length,4);
 const actual=atlas([...lex.master.stages,lex.master.final],[],lex.master.practice.variants);
 assert.equal(actual.length,9);
 assert.equal(actual.flatMap(x=>x.questions).length,58);
 assert.equal(actual.reduce((n,x)=>n+x.standard.unseen+x.alternate.unseen,0),116);
 assert.equal(new Set(actual.flatMap(x=>x.questions.map(q=>q.id))).size,58);
 assert.ok(html.includes('renderMasterKnowledgeAtlas(atlas,stages,masterTrainingHistory,m.practice.variants,names)'));
 assert.ok(html.includes('renderHistory();renderAtlas();return true'));
 console.log({masterKnowledgeAtlasChecks:21});
 }

 // Pulje 113: question-specific learning journeys and verified resource targets.
 {
 const begin=script.indexOf('function masterFreeTrainingBank('),end=script.indexOf('function persistMasterTraining(',begin);
 assert.ok(begin>=0&&end>begin);
 const {bank,resource}=new Function(script.slice(begin,end)+';return {bank:masterFreeTrainingBank,resource:masterJourneyResource}')();
 const stages=[...lex.master.stages,lex.master.final],variants=lex.master.practice.variants,items=bank(stages,'all',null),resources=items.flatMap(x=>['standard','alternate'].map(mode=>resource(stages,variants,x.id,mode)));
 assert.equal(resources.length,116);assert.ok(resources.every(Boolean));
 assert.equal(new Set(resources.map(x=>x.id+':'+x.mode)).size,116);
 for(const r of resources){
  assert.ok(r.question.q&&r.question.why&&r.question.choices.length===3);
  assert.ok(html.includes('id="'+r.panel+'"'));
  if(r.lessons){assert.ok(html.includes('id="'+r.lessons+'"'));assert.ok(r.lessonTitle);assert.ok(stages.flatMap(s=>s.questions).some(q=>q.q===r.lessonTitle))}
  assert.equal(r.question,r.mode==='alternate'?variants[r.id]:r.q);
 }
 assert.equal(resource(stages,variants,'final:0','standard').panel,'constructionLab');
 assert.equal(resource(stages,variants,'final:7','standard').panel,'masterAcademy');
 assert.equal(resource(stages,{},'design:0','alternate'),null);
 assert.equal(resource(stages,variants,'missing','standard'),null);
 assert.equal(resource(stages,variants,'design:0','invalid'),null);
 const ui=script.slice(script.indexOf('function appendMasterJourney('),script.indexOf('function renderMasterKnowledgeAtlas('));
 assert.ok(ui.includes('appendMasterStudyFigure('));
 assert.doesNotMatch(ui,/\b(?:write|recordMasterJournal|persistMasterTraining)\s*\(|masterPracticeHistory|masterPassed|masterProfile/);
 console.log({masterJourneyResources:resources.length,masterJourneyTargets:new Set(resources.map(x=>x.panel)).size});
 }

 // Pulje 114: advisor recommendations are based on evidence and never unlock exams.
 {
 const begin=script.indexOf('function masterAdvisorRecommendations('),end=script.indexOf('function persistMasterTraining(',begin);
 assert.ok(begin>=0&&end>begin);
 const recommend=new Function(script.slice(begin,end)+';return masterAdvisorRecommendations')();
 const atlas=[{id:'ornaments',questions:[{id:'design:0',standard:{state:'incorrect',attempts:4,correct:1},alternate:{state:'unseen'}},{id:'design:1',standard:{state:'incorrect',attempts:2,correct:1},alternate:{state:'correct'}}]}],due=[{id:'design:0',s:{id:'design'},q:{id:'ornaments:a'},due:true}],row={id:'design',title:'Design',task:'Oppgave',route:'design',panel:'',certified:false,evidence:false,ready:false},ctx={foundation:false,legacyFinal:false};
 const fn=(a=atlas,q=due,d=new Set(),r=[row],c=ctx)=>recommend(a,q,d,r,c);
 assert.deepEqual(fn().map(x=>x.kind),['repetition','gap','foundation']);
 assert.equal(fn()[1].id,'design:0');assert.equal(fn()[0].subject,'ornaments');assert.equal(fn()[0].count,1);
 assert.equal(fn(atlas,due,new Set(['design:0']))[0].kind,'gap');
 assert.equal(fn([],[],new Set(),[{...row,ready:true,evidence:true}],ctx)[0].kind,'exam');
 assert.equal(fn([],[],new Set(),[row],{foundation:true})[0].kind,'task');
 assert.equal(fn([],[],new Set(),[{...row,id:'final'}],ctx)[0].kind,'legacy');
 assert.equal(fn([],[],new Set(),[{...row,certified:true}],ctx)[0].kind,'review');
 assert.equal(fn([{id:'ornaments',questions:[{id:'design:0',standard:{state:'unseen'},alternate:null}]}],[],new Set(),[],ctx)[0].kind,'explore');
 assert.equal(fn([],[],new Set(),[{...row,certified:true,ready:true}],ctx)[0].kind,'review');
 assert.equal(fn(atlas,[{...due[0],due:false}],new Set(),[],ctx)[0].kind,'gap');
 assert.equal(fn(atlas,[],new Set(),[],ctx).length,1);
 assert.equal(fn([],[],new Set(),[],ctx)[0].kind,'review');
 const actual=lex.master.overview({foundation:false,legacyFinal:false},[]).rows;
 assert.equal(recommend([],[],new Set(),actual,ctx)[0].kind,'foundation');
 assert.ok(html.includes('id="masterAdvisor"'));
 assert.ok(html.includes('id="curriculumPaths"'));
 assert.ok(html.includes('renderMasterJournal();renderMasterProfile();renderMasterAdvisor();'));
 assert.ok(html.includes('if(!current?.ready){renderMasterAdvisor();return}'));
 console.log({masterAdvisorChecks:19});
 }

 // Pulje 115: adaptive daily study plan, local date and self-reported completion.
 {
 const begin=script.indexOf('function masterStudyDayPlan('),end=script.indexOf('function persistMasterTraining(',begin);
 assert.ok(begin>=0&&end>begin);
 const {plan,normalize,dateKey}=new Function(script.slice(begin,end)+';return {plan:masterStudyDayPlan,normalize:masterStudyDayNormalize,dateKey:masterStudyDayDate}')();
 const atlas=[{id:'ornaments',questions:[{id:'design:0'}]}],gap={kind:'gap',subject:'composition',id:'design:6',mode:'alternate'},rep={kind:'repetition',subject:'ornaments'},task={kind:'task',stage:'production',route:'design',panel:'atelierLab',task:'Lag mappe'},blocks=plan([gap,rep,task],atlas),empty=plan([],atlas),date='2026-12-14';
 assert.equal(blocks.length,4);assert.equal(blocks.reduce((n,x)=>n+x.minutes,0),50);
 assert.equal(blocks[0].key,'repeat:ornaments');assert.equal(blocks[1].id,'design:6');assert.equal(blocks[2].mode,'alternate');
 assert.equal(blocks[3].panel,'atelierLab');assert.equal(blocks[3].task,'Lag mappe');
 assert.equal(empty[0].key,'free');assert.equal(empty[1].id,'design:0');assert.equal(empty[3].panel,'ornamentAcademy');
 assert.equal(plan([],[]).length,2);
 assert.deepEqual(normalize({date,done:['a','a',2,'b']},date).done,['a','b']);
 assert.equal(normalize({date:'2026-12-13',done:['a']},date).done.length,0);
 assert.equal(normalize({date,done:Array.from({length:201},(_,i)=>String(i))},date).done.length,200);
 assert.equal(dateKey(new Date(2026,11,14,12)),date);
 const ui=script.slice(script.indexOf('function renderMasterStudyDay('),script.indexOf('function renderMasterAdvisor(){'));
 assert.ok(ui.includes("write('master.studyWeek',next)"));
 assert.doesNotMatch(ui,/masterPassed\s*=|masterProfile\s*=|recordMasterJournal\s*\(/);
 assert.ok(html.includes('id="masterStudyDay"'));
 assert.ok(html.includes('renderMasterStudyDay(m,actions,atlas);'));
 assert.ok(html.includes("appendMasterJourney(card,r,'studyday-')"));
 console.log({masterStudyDayChecks:20});
 }

 // Pulje 116: Monday-based week, rotating topic, migration and historical study goals.
 {
 const begin=script.indexOf('function masterStudyDayDate('),end=script.indexOf('function persistMasterTraining(',begin);
 assert.ok(begin>=0&&end>begin);
 const {normalize,calendar,focus}=new Function(script.slice(begin,end)+';return {normalize:masterStudyWeekNormalize,calendar:masterStudyWeekCalendar,focus:masterStudyWeekFocus}')();
 const date='2026-12-14',now=new Date(2026,11,14,12),raw={goal:200,days:{'2026-12-13':{'free':10},[date]:{'free':10,'workshop:design':20,'bad':20},'2026-02-30':{'free':10},'2026-12-15':{'free':10}}},state=normalize(raw,null,date),week=calendar(state,now),migrated=normalize(null,{date,done:['free','free','workshop:design','bad']},date),atlas=[{id:'a',questions:[{id:'design:0',standard:{state:'unseen'}}]},{id:'b',questions:[{id:'design:1',standard:{state:'unseen'}}]}],selected=focus([],atlas,now),gap={kind:'gap',id:'design:0'};
 assert.equal(state.goal,200);assert.equal(Object.keys(state.days[date]).length,2);assert.ok(!state.days['2026-02-30']);
 assert.equal(week.days.length,7);assert.equal(week.days[0].date,date);assert.equal(week.days[6].date,'2026-12-20');
 assert.equal(week.minutes,30);assert.equal(week.active,1);assert.ok(week.days[1].future);assert.equal(week.days[1].minutes,0);
 assert.equal(migrated.goal,150);assert.equal(Object.keys(migrated.days[date]).length,2);assert.equal(migrated.days[date]['workshop:design'],20);
 assert.equal(normalize({days:{[date]:{}}},{date,done:['free']},date).days[date].free,undefined);
 assert.equal(selected[0].kind,'explore');assert.equal(focus([gap],atlas,now)[0],gap);
 assert.notEqual(focus([],atlas,new Date(2026,11,15,12))[0].id,selected[0].id);
 assert.equal(calendar(state,new Date(2026,11,13,12)).days[0].date,'2026-12-07');
 assert.ok(html.includes('id="masterStudyWeek"'));
 assert.ok(html.includes("read('master.studyWeek',null),read('master.studyDay',null)"));
 assert.ok(html.includes("write('master.studyWeek',next)"));
 assert.ok(html.includes('masterStudyWeekFocus(actions,atlas,now)'));
 console.log({masterStudyWeekChecks:22});
 }

 // Pulje 117: monthly activity, goals, streaks and optional backup fields.
 {
 const m=globalThis.JewelryStudyProgress,now=new Date(2026,11,14,12),state={goal:150,days:{'2026-11-30':{free:10},'2026-12-12':{free:10},'2026-12-13':{'workshop:design':20},'2026-12-14':{free:10},'2026-12-15':{free:10}}};
 const dec=m.month(state,now),nov=m.month(state,now,-1);
 assert.equal(dec.days.length,31);assert.equal(dec.leading,1);assert.equal(dec.minutes,40);assert.equal(dec.active,3);assert.equal(dec.activities,3);
 assert.equal(dec.days[14].future,true);assert.equal(dec.days[14].minutes,0);assert.equal(nov.minutes,10);
 assert.equal(m.month(state,new Date(2024,1,1,12)).days.length,29);
 assert.deepEqual(m.habits(state,now),{current:3,longest:3,last28:4});
 assert.equal(m.habits(state,new Date(2026,11,16,12)).current,4);
 assert.deepEqual(m.normalize(null),{minutes:600,days:12,goal:'',deadline:''});
 assert.equal(m.normalize({minutes:1,days:100,deadline:'2026-02-30'}).deadline,'');
 assert.equal(m.normalize({goal:'a'.repeat(241)}).goal.length,240);
 assert.ok(m.validGoals({minutes:900,days:16,goal:'Innfatning',deadline:'2027-02-01'}));assert.ok(!m.validGoals({minutes:10,days:16,goal:'',deadline:''}));
 assert.ok(m.validWeek(state));assert.ok(!m.validWeek({goal:150,days:{'2026-12-14':{free:100}}}));assert.ok(!m.validWeek({goal:150,days:{'2026-02-30':{free:10}}}));
 assert.ok(m.validLegacy({date:'2026-12-14',done:['free']}));assert.ok(!m.validLegacy({date:'2026-12-14',done:['bad']}));
 for(const k of ['master.studyWeek','master.studyDay','master.studyGoals'])assert.ok(backupModel.isOptional(k));
 assert.ok(html.includes('id="masterStudyProgress"'));assert.ok(html.includes("data['master.studyWeek']=masterStudyWeekNormalize"));assert.ok(html.includes("data['master.studyGoals']=studyModel.normalize"));
 console.log({masterStudyProgressChecks:27});
 }

 // Pulje 118: semester scheduling is independent of existing certification gates.
 {
 const m=globalThis.JewelrySemester,now=new Date(2026,11,14,12),today='2026-12-14',c=m.normalize(null,now),rows=[{id:'design',certified:true,ready:true,evidence:true},{id:'production',certified:false,ready:true,evidence:true}],history={days:{'2026-12-13':{free:10},'2026-12-14':{free:10,'workshop:design':20},'2026-12-15':{free:10}}},p=m.plan(c,rows,history,today);
 assert.deepEqual(c,{start:today,weeks:16,focus:'balanced'});
 assert.ok(m.valid(c));assert.ok(!m.valid({...c,weeks:8}));assert.ok(!m.valid({...c,start:'2026-02-30'}));assert.ok(!m.valid({...c,focus:'bad'}));assert.ok(!m.valid({...c,extra:true}));
 assert.equal(p.end,'2027-04-04');assert.equal(p.elapsed,1);assert.equal(p.milestones.length,5);assert.deepEqual(p.milestones.map(x=>x.week),[4,7,10,13,16]);
 assert.equal(p.milestones[0].date,'2027-01-10');assert.equal(p.certified,1);assert.equal(p.milestones[1].ready,true);assert.equal(p.milestones[4].ready,false);
 assert.equal(p.minutes,30);assert.equal(p.days,1);assert.equal(p.activity.length,16);assert.equal(p.activity[0].activities,2);
 assert.equal(m.plan(c,rows,history,'2026-12-13').elapsed,0);assert.equal(m.plan(c,rows,history,'2027-04-05').elapsed,16);
 assert.equal(m.plan(c,rows,history,'2027-02-01').milestones[1].overdue,true);
 assert.equal(m.plan({...c,focus:'production'},rows,history,today).milestones[1].focus,true);
 for(const weeks of [12,16,20]){const x=m.plan({...c,weeks},rows,history,today);assert.equal(x.activity.length,weeks);assert.equal(x.milestones[4].date,x.end);assert.equal(x.certified,1)}
 assert.equal(m.shift('2024-02-28',1),'2024-02-29');assert.ok(backupModel.isOptional('master.semester'));
 assert.ok(html.includes('id="masterSemester"'));assert.ok(html.includes("write('master.semester',next)"));assert.ok(html.includes("data['master.semester']=globalThis.JewelrySemester.normalize"));
 console.log({masterSemesterChecks:36});
 }

 // Pulje 119: multi-year plans, non-overlapping terms and canonical competence dossier.
 {
 const m=globalThis.JewelryStudy,now=new Date(2026,11,14,12),today='2026-12-14',c=m.normalize(null,{start:today,weeks:12,focus:'design'},now),history={days:{[today]:{free:10},'2026-12-15':{free:10},'2027-04-01':{free:10}}},p=m.plan(c,{foundation:true,design:true},history,today);
 assert.deepEqual(c,{start:today,years:2,weeks:12,direction:'balanced'});
 assert.ok(m.valid(c));assert.ok(!m.valid({...c,years:4}));assert.ok(!m.valid({...c,direction:'unknown'}));assert.ok(!m.valid({...c,start:'2026-02-30'}));assert.ok(!m.valid({...c,extra:true}));
 assert.equal(p.terms.length,4);assert.equal(p.terms[0].start,today);assert.equal(p.terms[0].state,'active');assert.equal(p.terms[1].state,'future');
 assert.equal(p.terms[0].minutes,10);assert.equal(p.terms[0].days,1);assert.equal(p.terms[1].minutes,0);
 assert.equal(p.milestones.length,7);assert.equal(p.completed,2);assert.equal(p.milestones.at(-1).date,p.end);
 assert.equal(new Set(p.milestones.map(x=>x.id)).size,7);
 for(const years of m.years)for(const weeks of globalThis.JewelrySemester.lengths){const x=m.plan({...c,years,weeks},{},history,today);assert.equal(x.terms.length,years*2);assert.equal(x.completed,0);assert.ok(x.terms.slice(1).every((t,i)=>t.start>x.terms[i].end));assert.ok(x.milestones.every(a=>a.date>=x.terms[a.term-1].start&&a.date<=x.terms[a.term-1].end))}
 const d=m.dossier({current:2,total:293,badges:0},{current:0,total:62,badges:0,rows:[{id:'design',title:'Design',questions:[{},{}],certified:false,evidence:true,ready:true}]},{design:[true,false]},{designs:2,projects:1,collections:1,deliveredOrders:0});
 assert.equal(d.master.exams[0].correct,1);assert.equal(d.master.exams[0].attempted,2);assert.equal(d.master.exams[0].certified,false);assert.equal(d.publicQualification,false);assert.equal(d.physicallyApproved,false);assert.equal(d.curriculum.total,293);
 assert.equal(m.dossier({},{rows:[{id:'design',questions:[{}]}]},{design:[true,false]},{}).master.exams[0].attempted,0);
 assert.ok(backupModel.isOptional('master.studyProgram'));assert.ok(html.includes('id="masterStudyProgram"'));assert.ok(html.includes("data['master.studyProgram']=globalThis.JewelryStudy.normalize"));
 const cm=globalThis.JewelryCurriculum,all=cm.overview({}).rows;assert.equal(m.modulesFor('balanced',cm.paths,all).length,20);
 for(const direction of m.directions.filter(d=>d!=='balanced')){const path=cm.paths.find(p=>p.id===(direction==='enterprise'?'business':direction));assert.ok(path);assert.deepEqual(m.modulesFor(direction,cm.paths,all).map(r=>r.key).sort(),path.keys.slice().sort())}
 console.log({masterStudyProgramChecks:72});
 }

 // Pulje 120: linked term uses canonical program dates; activity and milestone status are read-only.
 {
 const m=globalThis.JewelryStudy,c={start:'2026-12-14',years:2,weeks:12,direction:'gem'},today='2027-06-16',history={days:{'2026-12-13':{free:10},'2026-12-14':{free:10},'2026-12-20':{'workshop:design':20},'2026-12-21':{free:10},'2027-06-14':{free:10},'2027-06-17':{free:10}}},evidence={foundation:true};
 const original=JSON.stringify({c,history,evidence}),plan=m.plan(c,evidence,history,today),first=m.termDetail(c,evidence,history,today,1),second=m.termDetail(c,evidence,history,today,2);
 assert.equal(first.index,1);assert.equal(first.activity.length,12);assert.equal(first.minutes,40);assert.equal(first.days,3);assert.equal(first.activity[0].minutes,30);assert.equal(first.activity[1].minutes,10);
 assert.equal(second.start,'2027-06-14');assert.equal(second.minutes,10);assert.equal(second.activity[0].days,1);
 assert.deepEqual(first.milestones,plan.terms[0].milestones);assert.deepEqual(first.activity.flatMap(w=>w.milestones),first.milestones);
 assert.equal(first.completed,first.milestones.filter(x=>x.complete).length);
 assert.equal(m.termDetail(c,evidence,history,today,0),null);assert.equal(m.termDetail(c,evidence,history,today,5),null);assert.equal(m.termDetail(c,evidence,history,today,1.5),null);assert.equal(m.termDetail({...c,weeks:1},evidence,history,today,1),null);
 for(const years of m.years)for(const weeks of globalThis.JewelrySemester.lengths){const cfg={...c,years,weeks},p=m.plan(cfg,evidence,history,today);for(const t of p.terms){const d=m.termDetail(cfg,evidence,history,today,t.index);assert.equal(d.activity.length,weeks);assert.equal(d.activity.reduce((n,w)=>n+w.minutes,0),t.minutes);assert.equal(d.activity.reduce((n,w)=>n+w.days,0),t.days);assert.deepEqual(d.activity.flatMap(w=>w.milestones),t.milestones)}}
 assert.equal(JSON.stringify({c,history,evidence}),original);assert.ok(html.includes('data')&&html.includes('card.dataset.linkedTermMilestone=item.id'));assert.ok(html.includes('masterLinkedTerm=term.index'));
 console.log({linkedStudyTermConfigurations:9});
 }

 // Pulje 121: one subject plan for each canonical subject and no new certification gates.
 {
 const m=globalThis.JewelrySubjectPlan,lex=globalThis.JewelryLexicon.master,stages=[...lex.stages,lex.final],rows=lex.status({},[]),subjects=m.build(stages,rows,{},{},[]);
 assert.equal(subjects.length,9);assert.equal(subjects.reduce((n,s)=>n+s.total,0),58);assert.equal(new Set(subjects.flatMap(s=>s.questions.map(q=>q.id))).size,58);
 assert.ok(subjects.every(s=>s.attempted===0&&s.correct===0&&!s.stageCertified));assert.ok(subjects.every(s=>s.goal&&s.task&&s.panel&&html.includes('id="'+s.panel+'"')));
 const stage=stages[0],profile={[stage.id]:stage.questions.map((_,i)=>i===0)},first=subjects[0],id=first.questions[0].id;
 const atlas=[{id:first.id,questions:[{id,standard:{state:'incorrect'},alternate:{state:'correct'}}]}],s=m.build(stages,rows,profile,{[first.id]:{due:2,doneToday:1,practiceAttempts:3,practiceCorrect:2}},atlas)[0];
 assert.equal(s.correct,1);assert.equal(s.attempted,s.total);assert.equal(s.due,2);assert.equal(s.modeTotal,2);assert.equal(s.seen,2);assert.equal(s.incorrect,1);assert.equal(s.practiceCorrect,2);assert.equal(s.stageCertified,false);
 const goal={ornaments:'Mestre rytme'};assert.ok(m.validGoals(goal));assert.deepEqual(m.normalizeGoals({...goal,unknown:'x',final:'  '}),goal);assert.deepEqual(m.normalizeGoals({ornaments:' x '}),{ornaments:'x'});assert.ok(!m.validGoals({unknown:'x'}));assert.ok(!m.validGoals({ornaments:' x '}));assert.ok(!m.validGoals({ornaments:'x'.repeat(241)}));assert.ok(m.validGoals({}));assert.ok(backupModel.isOptional('master.subjectGoals'));
 console.log({subjectPlanSubjects:subjects.length,subjectPlanQuestions:58,subjectPlanChecks:23});
 }

 // Pulje 122: chapter coverage, independent reading and quiz results.
 {
 const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,stages=[...lex.stages,lex.final],books=m.advancedCatalog(stages),chapters=books.flatMap(b=>b.chapters.slice(0,2)),questions=chapters.flatMap(c=>c.questions);
 assert.equal(books.length,9);assert.equal(chapters.length,18);assert.equal(questions.length,58);assert.equal(new Set(questions.map(q=>q.id)).size,58);
 assert.ok(chapters.every(c=>c.text.length>180&&c.terms&&c.task&&c.questions.length>=3));
 const c=chapters[0],answers=c.questions.map(x=>x.q.answer),read=m.mark({},c.id,true),pass=m.submit(read,c,answers);
 assert.ok(m.valid(read));assert.equal(read[c.id].attempts,0);assert.equal(pass.score,3);assert.equal(pass.state[c.id].best,3);assert.equal(pass.state[c.id].read,true);
 const retry=m.submit(pass.state,c,answers.map((a,i)=>(a+1)%c.questions[i].q.choices.length));
 assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,3);assert.equal(retry.state[c.id].last,0);assert.equal(retry.state[c.id].attempts,2);
 assert.equal(m.submit({},c,[]),null);assert.equal(m.submit({},c,[-1,-1,-1]),null);assert.deepEqual(m.mark({},'unknown',true),{});
 assert.ok(!m.valid({[c.id]:{read:true,attempts:0,best:3,last:3}}));assert.ok(!m.valid({unknown:read[c.id]}));assert.ok(m.valid(retry.state));assert.deepEqual(m.normalize({...read,unknown:read[c.id]}),read);
 assert.ok(backupModel.isOptional('master.books'));assert.ok(html.includes('id="masterBooks"'));
 for(const ch of chapters){const r=m.submit({},ch,ch.questions.map(x=>x.q.answer));assert.equal(r.score,ch.questions.length);assert.ok(m.valid(r.state))}
 console.log({books:9,chapters:18,canonicalQuestions:58});
 }

 // Pulje 123: independent foundation books, distinct chapter and question IDs.
 {
 const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,stages=[...lex.stages,lex.final],books=m.catalog(stages),base=m.foundationCatalog(),chapters=books.flatMap(b=>b.chapters),qs=chapters.flatMap(c=>c.questions);
 assert.equal(books.length,29);assert.equal(base.length,20);assert.equal(chapters.length,290);assert.equal(qs.length,1338);
 assert.equal(new Set(chapters.map(c=>c.id)).size,290);assert.equal(new Set(qs.map(q=>q.id)).size,1338);
 const modules=globalThis.JewelryCurriculum.overview({}).rows;
 for(const b of base){assert.ok(modules.some(r=>b.id==='foundation-'+r.key&&b.route===r.route));assert.equal(b.chapters.length,['foundation-gemology','foundation-lapidary','foundation-styles','foundation-bench','foundation-enamel','foundation-engraving','foundation-filigree','foundation-forming','foundation-casting','foundation-beads','foundation-chains','foundation-necklace','foundation-sets','foundation-design','foundation-economy','foundation-school','foundation-lexicon','foundation-brand','foundation-photo','foundation-foundationExams'].includes(b.id)?10:2);for(const c of b.chapters.slice(0,2)){assert.ok(c.text.length>400&&c.task&&c.terms);assert.equal(c.questions.length,3);assert.ok(c.questions.every(x=>x.q.choices.length===3&&x.q.answer>=0&&x.q.answer<3&&x.q.why));const read=m.mark({},c.id,true),r=m.submit(read,c,c.questions.map(x=>x.q.answer));assert.ok(m.valid(r.state));assert.equal(r.score,3);assert.equal(r.state[c.id].read,true)}}
 const old=m.mark({},'ornaments-1',true),combined=m.mark(old,'foundation-gemology-1',true);assert.deepEqual(m.normalize(combined),combined);assert.deepEqual(combined['ornaments-1'],old['ornaments-1']);
 console.log({foundationBooks:20,foundationChapters:200,foundationQuestions:920,totalBooks:29});
 }

 // Pulje 124: technical foundation volumes extend the existing registry.
 {
 const m=globalThis.JewelryBooks,ids=['enamel','engraving','filigree','forming','casting'],volumes=m.foundationCatalog().filter(b=>ids.includes(b.route));
 assert.equal(volumes.length,5);const chapters=volumes.flatMap(b=>b.chapters.slice(0,2));assert.equal(chapters.length,10);assert.equal(chapters.flatMap(c=>c.questions).length,30);
 for(const c of chapters){assert.ok(c.id.startsWith('foundation-'));assert.ok(c.text.length>400);assert.equal(new Set(c.questions.map(x=>x.q.answer)).size,3);const first=m.submit({},c,c.questions.map(x=>x.q.answer));assert.equal(first.score,3);const retry=m.submit(first.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,3);assert.equal(retry.state[c.id].attempts,2);assert.ok(m.valid(retry.state));}
 const prior=m.mark({},'foundation-gemology-1',true),next=m.mark(prior,'foundation-enamel-1',true);assert.deepEqual(next['foundation-gemology-1'],prior['foundation-gemology-1']);assert.ok(m.valid(next));
 console.log({technicalVolumes:5,newChapters:10,newQuestions:30});
 }

 // Pulje 125: composition and design volumes cover five more curriculum modules.
 {
 const m=globalThis.JewelryBooks,ids=['beads','chains','necklace','sets','design'],volumes=m.foundationCatalog().filter(b=>ids.includes(b.id.replace('foundation-','')));
 assert.equal(volumes.length,5);const chapters=volumes.flatMap(b=>b.chapters.slice(0,2));assert.equal(chapters.length,10);assert.equal(chapters.flatMap(c=>c.questions).length,30);
 for(const c of chapters){assert.ok(c.text.length>400&&c.task&&c.terms);assert.equal(new Set(c.questions.map(x=>x.q.answer)).size,3);const first=m.submit({},c,c.questions.map(x=>x.q.answer));assert.equal(first.score,3);const retry=m.submit(first.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,3);assert.equal(retry.state[c.id].attempts,2);assert.ok(m.valid(retry.state));}
 const prior=m.mark({},'foundation-enamel-1',true),next=m.mark(prior,'foundation-beads-1',true);assert.deepEqual(next['foundation-enamel-1'],prior['foundation-enamel-1']);assert.ok(m.valid(next));
 console.log({designVolumes:5,newChapters:10,newQuestions:30});
 }

 // Pulje 126: full correspondence between the academic curriculum and book registry.
 {
 const m=globalThis.JewelryBooks,base=m.foundationCatalog(),modules=globalThis.JewelryCurriculum.overview({}).rows;
 assert.deepEqual(base.map(b=>b.id).sort(),modules.map(r=>'foundation-'+r.key).sort());
 const ids=['school','lexicon','foundationExams','brand','photo'],volumes=base.filter(b=>ids.includes(b.id.replace('foundation-','')));
 assert.equal(volumes.length,5);const chapters=volumes.flatMap(b=>b.chapters.slice(0,2));assert.equal(chapters.length,10);assert.equal(chapters.flatMap(c=>c.questions).length,30);
 for(const c of chapters){assert.ok(c.text.length>400&&c.task&&c.terms);assert.equal(new Set(c.questions.map(x=>x.q.answer)).size,3);const first=m.submit({},c,c.questions.map(x=>x.q.answer));assert.equal(first.score,3);const retry=m.submit(first.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,3);assert.equal(retry.state[c.id].attempts,2);assert.ok(m.valid(retry.state));}
 const prior=m.mark({},'foundation-beads-1',true),next=m.mark(prior,'foundation-school-1',true);assert.deepEqual(next['foundation-beads-1'],prior['foundation-beads-1']);assert.ok(m.valid(next));
 console.log({curriculumCoverage:20,advancedBooks:9,totalBooks:29,newChapters:10,newQuestions:30});
 }

 // Pulje 127: gemology expansion with stable introductory records.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-gemology'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 assert.equal(book.chapters[0].questions.length,3);assert.equal(book.chapters[1].questions.length,3);
 const old=m.mark({},book.chapters[0].id,true);const prior=m.submit(old,book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=prior;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length>0&&r.sources.every(x=>x[1].startsWith('https://')));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],prior[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 assert.equal(m.chapterResources('unknown').diagram,null);
 console.log({gemologyChapters:10,gemologyQuestions:46,newQuestions:40});
 }

 // Pulje 128: expanded lapidary book, stable introductory records and independent chapter results.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-lapidary'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length&&r.sources.every(x=>x[1].startsWith('https://www.gia.edu/')));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({lapidaryChapters:10,lapidaryQuestions:46,newQuestions:40});
 }

 // Pulje 129: chronological style history, documented resources and separate assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-styles'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/www\.(vam\.ac\.uk|metmuseum\.org)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({styleHistoryChapters:10,styleHistoryQuestions:46,newQuestions:40});
 }

// Pulje 130: bench techniques, documented resources and separate assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-bench'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/www\.(udir\.no|gia\.edu)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({benchChapters:10,benchQuestions:46,newQuestions:40});
 }

// Pulje 131: enamel techniques, verified resources and separate assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-enamel'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/www\.(vam\.ac\.uk|metmuseum\.org|ganoksin\.com)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({enamelChapters:10,enamelQuestions:46,newQuestions:40});
 }

// Pulje 132: engraving techniques and separate assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-engraving'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/www\.(vam\.ac\.uk|metmuseum\.org|ganoksin\.com)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({engravingChapters:10,engravingQuestions:46,newQuestions:40});
 }

// Pulje 133: filigree and granulation with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-filigree'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/(www\.)?(vam\.ac\.uk|metmuseum\.org|snl\.no)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({filigreeChapters:10,filigreeQuestions:46,newQuestions:40});
 }

// Pulje 134: metal forming with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-forming'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/(www\.)?(vam\.ac\.uk|metmuseum\.org|ganoksin\.com)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({formingChapters:10,formingQuestions:46,newQuestions:40});
 }

// Pulje 135: casting techniques with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-casting'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/(www\.)?(gia\.edu|metmuseum\.org|ganoksin\.com)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({castingChapters:10,castingQuestions:46,newQuestions:40});
 }

// Pulje 136: pearl and bead art with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-beads'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/(www\.)?(gia\.edu|metmuseum\.org)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({beadsChapters:10,beadsQuestions:46,newQuestions:40});
 }

// Pulje 137: chains and links with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-chains'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/(www\.)?(ganoksin\.com|metmuseum\.org)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({chainsChapters:10,chainsQuestions:46,newQuestions:40});
 }

// Pulje 138: necklace design with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-necklace'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/(www\.|origin\.prod\.gemkids\.)?(gia\.edu|vam\.ac\.uk|metmuseum\.org)\//.test(x[1])||(c.id==='foundation-necklace-4'&&x[1]==='https://jesk.or.kr/archive/detail/22')||(c.id==='foundation-necklace-8'&&x[1]==='https://glasscollection.cmog.org/objects/20761/neck-collar-ensemble')));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({necklaceChapters:10,necklaceQuestions:46,newQuestions:40});
 }

// Pulje 139: sets expansion with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-sets'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/(www\.|archive\.)?(gia\.edu|vam\.ac\.uk|designcouncil\.org\.uk|cooperhewitt\.org)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({setsChapters:10,setsQuestions:46,newQuestions:40});
 }

// Pulje 140: design expansion with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-design'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/(www\.|archive\.)?(gia\.edu|vam\.ac\.uk|designcouncil\.org\.uk|cooperhewitt\.org)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({designChapters:10,designQuestions:46,newQuestions:40});
 }

// Pulje 141: material economics expansion with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-economy'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/(www\.|info\.|info\.tt02\.)?(gia\.edu|altinn\.no|justervesenet\.no|ganoksin\.com)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({economyChapters:10,economyQuestions:46,newQuestions:40});
 }

// Pulje 142: school expansion with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-school'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/(www\.|gemkids\.|blog\.|business\.)?(vam\.ac\.uk|cibjo\.org|gia\.edu|patentstyret\.no|adobe\.com)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({schoolChapters:10,schoolQuestions:46,newQuestions:40});
 }

// Pulje 143: lexicon expansion with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-lexicon'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/(www\.|gemkids\.|blog\.|business\.)?(vam\.ac\.uk|cibjo\.org|gia\.edu|patentstyret\.no|adobe\.com)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({lexiconChapters:10,lexiconQuestions:46,newQuestions:40});
 }

// Pulje 144: brand expansion with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-brand'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/(www\.|gemkids\.|blog\.|business\.)?(vam\.ac\.uk|cibjo\.org|gia\.edu|patentstyret\.no|adobe\.com)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({brandChapters:10,brandQuestions:46,newQuestions:40});
 }

// Pulje 145: photo expansion with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-photo'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/(www\.|gemkids\.|blog\.|business\.)?(vam\.ac\.uk|cibjo\.org|gia\.edu|patentstyret\.no|adobe\.com)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({photoChapters:10,photoQuestions:46,newQuestions:40});
 }

// Pulje 146: foundationExams expansion with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.foundationCatalog().find(b=>b.id==='foundation-foundationExams'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/www\.(gia\.edu|udir\.no|metmuseum\.org|vam\.ac\.uk|getty\.edu|designcouncil\.org\.uk)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({foundationExamsChapters:10,foundationExamsQuestions:46,newQuestions:40});
 }

// Pulje 147: ornaments expansion with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.advancedCatalog([...globalThis.JewelryLexicon.master.stages,globalThis.JewelryLexicon.master.final]).find(b=>b.id==='ornaments'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/www\.(gia\.edu|udir\.no|metmuseum\.org|vam\.ac\.uk|getty\.edu|designcouncil\.org\.uk)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({ornamentsChapters:10,ornamentsQuestions:46,newQuestions:40});
 }

// Pulje 148: composition expansion with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.advancedCatalog([...globalThis.JewelryLexicon.master.stages,globalThis.JewelryLexicon.master.final]).find(b=>b.id==='composition'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,48);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/www\.(gia\.edu|udir\.no|metmuseum\.org|vam\.ac\.uk|getty\.edu|designcouncil\.org\.uk)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({compositionChapters:10,compositionQuestions:46,newQuestions:40});
 }

// Pulje 149: construction expansion with independent assessments.
 {
 const m=globalThis.JewelryBooks,book=m.advancedCatalog([...globalThis.JewelryLexicon.master.stages,globalThis.JewelryLexicon.master.final]).find(b=>b.id==='construction'),extra=book.chapters.slice(2);
 assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
 const old=m.submit(m.mark({},book.chapters[0].id,true),book.chapters[0],book.chapters[0].questions.map(x=>x.q.answer)).state;
 let state=old;
 for(const c of extra){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3);assert.ok(c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/www\.(gia\.edu|udir\.no|metmuseum\.org|vam\.ac\.uk|getty\.edu|designcouncil\.org\.uk)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(x=>x.q.answer));assert.equal(pass.score,5);assert.ok(m.valid(pass.state));const retry=m.submit(pass.state,c,c.questions.map(x=>(x.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state}
 assert.deepEqual(state[book.chapters[0].id],old[book.chapters[0].id]);assert.deepEqual(m.normalize(state),state);
 console.log({constructionChapters:10,constructionQuestions:46,newQuestions:40});
 }

// Pulje 146–149: original advanced exam bank remains canonical; new chapters use independent question IDs and progress.
{
 const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,stages=[...lex.stages,lex.final],books=m.advancedCatalog(stages),canonical=books.flatMap(b=>b.chapters.slice(0,2)),extra=books.flatMap(b=>b.chapters.slice(2));
 assert.equal(canonical.flatMap(c=>c.questions).length,58);assert.equal(extra.length,72);assert.equal(extra.flatMap(c=>c.questions).length,360);
 assert.deepEqual(canonical.flatMap(c=>c.questions).map(q=>q.id).sort(),stages.flatMap(st=>st.questions.map((q,i)=>st.id+':'+i)).sort());
 for(const c of canonical){const stage=stages.find(st=>st.id===c.stage);for(const q of c.questions)assert.deepEqual(q.q,stage.questions[q.index]);}
 const old=m.submit(m.mark({},canonical[0].id,true),canonical[0],canonical[0].questions.map(q=>q.q.answer)).state;let state=old;
 for(const c of extra){assert.equal(c.stage,undefined);assert.ok(c.questions.every(q=>q.id.startsWith(c.id+':')));const pass=m.submit(m.mark(state,c.id,true),c,c.questions.map(q=>q.q.answer));assert.equal(pass.score,5);state=pass.state;}
 assert.deepEqual(state[canonical[0].id],old[canonical[0].id]);assert.deepEqual(m.normalize(state),state);assert.ok(m.valid(state));
 console.log({canonicalExamQuestions:58,newIndependentAdvancedQuestions:360,newAdvancedChapters:72});
}

// Pulje 150: production expansion with independent assessments.
{
const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,book=m.advancedCatalog([...lex.stages,lex.final]).find(b=>b.id==='production');assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
const first=book.chapters[0],old=m.submit(m.mark({},first.id,true),first,first.questions.map(q=>q.q.answer)).state;let state=old;
for(const c of book.chapters.slice(2)){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3&&c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/(www\.|info\.)(gia\.edu|altinn\.no|justervesenet\.no|ganoksin\.com)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(q=>q.q.answer));assert.equal(pass.score,5);const retry=m.submit(pass.state,c,c.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state;}
assert.deepEqual(state[first.id],old[first.id]);assert.deepEqual(m.normalize(state),state);assert.ok(m.valid(state));console.log({productionChapters:10,productionQuestions:46,newQuestions:40});
}

// Pulje 151: calculation expansion with independent assessments.
{
const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,book=m.advancedCatalog([...lex.stages,lex.final]).find(b=>b.id==='calculation');assert.equal(book.chapters.length,10);assert.equal(book.chapters.flatMap(c=>c.questions).length,46);
const first=book.chapters[0],old=m.submit(m.mark({},first.id,true),first,first.questions.map(q=>q.q.answer)).state;let state=old;
for(const c of book.chapters.slice(2)){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length>=3&&c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.ok(r.sources.length===2&&r.sources.every(x=>/^https:\/\/(www\.|info\.)(gia\.edu|altinn\.no|justervesenet\.no|ganoksin\.com)\//.test(x[1])));state=m.mark(state,c.id,true);const pass=m.submit(state,c,c.questions.map(q=>q.q.answer));assert.equal(pass.score,5);const retry=m.submit(pass.state,c,c.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state;}
assert.deepEqual(state[first.id],old[first.id]);assert.deepEqual(m.normalize(state),state);assert.ok(m.valid(state));console.log({calculationChapters:10,calculationQuestions:46,newQuestions:40});
}

// Pulje 152–155: final four V2 volumes and complete catalog.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,stages=[...lex.stages,lex.final],books=m.catalog(stages);assert.equal(books.length,29);assert.ok(books.every(b=>b.chapters.length===10));let state={};for(const book of books){for(const c of book.chapters){const pass=m.submit(m.mark(state,c.id,true),c,c.questions.map(q=>q.q.answer));assert.equal(pass.score,c.questions.length);assert.ok(m.valid(pass.state));state=pass.state;}}assert.equal(Object.keys(state).length,290);assert.deepEqual(m.normalize(state),state);for(const id of ['atelier','business','operations','final']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.flatMap(c=>c.questions).length,id==='final'?48:46);const prior=state[book.chapters[0].id];for(const c of book.chapters.slice(2)){assert.equal(c.questions.length,5);assert.ok(c.text.split(/\n\n/).length===3&&c.task&&c.terms);const r=m.chapterResources(c.id);assert.equal(r.diagram.length,3);assert.equal(r.sources.length,2);assert.ok(r.sources.every(x=>/^https:\/\/(www\.gia\.edu|info\.altinn\.no|www\.designcouncil\.org\.uk)\//.test(x[1])));const retry=m.submit(state,c,c.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[c.id].best,5);assert.equal(retry.state[c.id].attempts,2);state=retry.state;}assert.deepEqual(state[book.chapters[0].id],prior);}assert.deepEqual(m.normalize(state),state);console.log({completeBooks:29,completeChapters:290,completeQuestions:1338,canonicalExamQuestions:58});}

// Pulje 156: V3 independent progress, cases, lab calculations and existing V2 invariants.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]);const ids=["foundation-gemology-1","foundation-gemology-2","foundation-lapidary-1","foundation-lapidary-2"];let state={};for(const id of ids){const base=books.flatMap(b=>b.chapters).find(c=>c.id===id),deep=m.deepStudy(id);assert.ok(base&&deep&&deep.id===id+'-v3');assert.equal(deep.paragraphs.length,4);assert.equal(deep.sources.length,2);assert.equal(deep.questions.length,3);assert.equal(new Set(deep.questions.map(q=>q.level)).size,3);assert.equal(new Set(deep.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),base,base.questions.map(q=>q.q.answer)).state;const old=state[id];const pass=m.submit(state,deep,deep.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,deep,deep.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[deep.id].best,3);assert.equal(retry.state[deep.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);assert.equal(m.deepStudy('unknown'),null);assert.ok(Math.abs(m.studyCalculation('critical',2)-30)<1e-10);assert.equal(m.studyCalculation('critical',1),null);assert.equal(m.studyCalculation('yield',12,4.2),35);assert.equal(m.studyCalculation('yield',0,4),null);assert.equal(m.studyCalculation('yield',12,13),null);assert.equal(m.studyCalculation('yield',12,0),0);console.log({v3Chapters:4,v3Questions:12,labModels:2,v2Preserved:1338});}

// Pulje 157: eight independent V3 cases, four lab types, old progress unchanged.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,chapters=m.catalog([...lex.stages,lex.final]).flatMap(b=>b.chapters);const ids=["foundation-gemology-3","foundation-gemology-4","foundation-gemology-5","foundation-lapidary-3","foundation-lapidary-4","foundation-lapidary-5","foundation-bench-3","foundation-bench-4"];let state={};for(const c of chapters){if(!m.deepStudy(c.id))continue;const d=m.deepStudy(c.id);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.id)).size,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);state=m.submit(m.mark(state,c.id,true),c,c.questions.map(q=>q.q.answer)).state;const prev=state[c.id];const pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const fail=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(fail.score,0);assert.equal(fail.state[d.id].best,3);assert.equal(fail.state[d.id].attempts,2);assert.deepEqual(fail.state[c.id],prev);state=fail.state;}assert.ok(ids.every(id=>m.deepStudy(id)));assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);assert.equal(chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]).length,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.equal(m.studyCalculation('fineness',12,585),7.02);assert.equal(m.studyCalculation('fineness',12,750),9);assert.equal(m.studyCalculation('fineness',12,1001),null);assert.equal(m.studyCalculation('fineness',12,585.5),null);assert.ok(Math.abs(m.studyCalculation('clearance',3.9,3.8)-0.1)<1e-10);assert.ok(m.studyCalculation('clearance',3.8,3.9)<0);assert.equal(m.studyCalculation('clearance',0,3.9),null);assert.deepEqual(m.normalize(state),state);assert.ok(m.valid(state));console.log({v3Cases:210,v3Questions:630,labTypes:4,v2Questions:1338});}

// Pulje 158: all eight target chapters, unique question IDs and independent records.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,chapters=m.catalog([...lex.stages,lex.final]).flatMap(b=>b.chapters);const ids=["foundation-gemology-6","foundation-gemology-7","foundation-gemology-8","foundation-gemology-9","foundation-lapidary-6","foundation-lapidary-7","foundation-lapidary-8","foundation-bench-5"];const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);for(const id of ids){const base=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(base&&d);assert.equal(d.id,id+'-v3');assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);const state=m.submit(m.mark({},id,true),base,base.questions.map(q=>q.q.answer)).state;const pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);assert.deepEqual(pass.state[id],state[id]);assert.ok(m.valid(pass.state));assert.deepEqual(m.normalize(pass.state),pass.state);}}

// Pulje 159: complete coverage of the first three books, independent progress and unique questions.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]);const ids=["foundation-gemology-10","foundation-lapidary-9","foundation-lapidary-10","foundation-bench-1","foundation-bench-2","foundation-bench-6","foundation-bench-7","foundation-bench-8","foundation-bench-9","foundation-bench-10"];let state={};for(const id of ids){const c=books.flatMap(b=>b.chapters).find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id];const pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-gemology','foundation-lapidary','foundation-bench']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));}assert.equal(books.flatMap(b=>b.chapters.flatMap(c=>c.questions)).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:3,v3Cases:30,v3Questions:90});}

// Pulje 160: styles and enamel, separate assessment, cumulative counts.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-styles-1","foundation-styles-2","foundation-styles-3","foundation-styles-4","foundation-styles-5","foundation-enamel-1","foundation-enamel-2","foundation-enamel-3","foundation-enamel-4","foundation-enamel-5"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-styles','foundation-enamel'])assert.ok(books.find(b=>b.id===id).chapters.slice(0,5).every(c=>m.deepStudy(c.id)));assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3Cases:40,v3Questions:120,styles:5,enamel:5});}

// Pulje 161: full V3 coverage of styles and enamel, and independent assessments.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-styles-6","foundation-styles-7","foundation-styles-8","foundation-styles-9","foundation-styles-10","foundation-enamel-6","foundation-enamel-7","foundation-enamel-8","foundation-enamel-9","foundation-enamel-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-gemology','foundation-lapidary','foundation-bench','foundation-styles','foundation-enamel']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));}assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:5,v3Cases:50,v3Questions:150});}

// Pulje 162: engraving and filigree, separate assessment and cumulative counts.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-engraving-1","foundation-engraving-2","foundation-engraving-3","foundation-engraving-4","foundation-engraving-5","foundation-filigree-1","foundation-filigree-2","foundation-filigree-3","foundation-filigree-4","foundation-filigree-5"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-engraving','foundation-filigree']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.slice(0,5).filter(c=>m.deepStudy(c.id)).length,5);assert.ok(book.chapters.slice(0,5).every(c=>m.deepStudy(c.id)));}assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3Cases:60,v3Questions:180,engraving:5,filigree:5});}

// Pulje 163: complete engraving and filigree, separate assessments and cumulative counts.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-engraving-6","foundation-engraving-7","foundation-engraving-8","foundation-engraving-9","foundation-engraving-10","foundation-filigree-6","foundation-filigree-7","foundation-filigree-8","foundation-filigree-9","foundation-filigree-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-gemology','foundation-lapidary','foundation-bench','foundation-styles','foundation-enamel','foundation-engraving','foundation-filigree']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));}assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:7,v3Cases:70,v3Questions:210});}

// Pulje 164: forming and casting, separate assessment and cumulative counts.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-forming-1","foundation-forming-2","foundation-forming-3","foundation-forming-4","foundation-forming-5","foundation-casting-1","foundation-casting-2","foundation-casting-3","foundation-casting-4","foundation-casting-5"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-forming','foundation-casting']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.slice(0,5).filter(c=>m.deepStudy(c.id)).length,5);}assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3Cases:80,v3Questions:240,forming:5,casting:5});}

// Pulje 165: complete V3 coverage of metal forming and casting.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-forming-6","foundation-forming-7","foundation-forming-8","foundation-forming-9","foundation-forming-10","foundation-casting-6","foundation-casting-7","foundation-casting-8","foundation-casting-9","foundation-casting-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-gemology','foundation-lapidary','foundation-bench','foundation-styles','foundation-enamel','foundation-engraving','foundation-filigree','foundation-forming','foundation-casting']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));}assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:9,v3Cases:90,v3Questions:270});}

// Pulje 166: beads and chains, independent assessments and cumulative counts.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-beads-1","foundation-beads-2","foundation-beads-3","foundation-beads-4","foundation-beads-5","foundation-chains-1","foundation-chains-2","foundation-chains-3","foundation-chains-4","foundation-chains-5"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-beads','foundation-chains']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.slice(0,5).filter(c=>m.deepStudy(c.id)).length,5);}assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3Cases:100,v3Questions:300,beads:5,chains:5});}

// Pulje 167: complete V3 coverage of beads and chains.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-beads-6","foundation-beads-7","foundation-beads-8","foundation-beads-9","foundation-beads-10","foundation-chains-6","foundation-chains-7","foundation-chains-8","foundation-chains-9","foundation-chains-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-gemology','foundation-lapidary','foundation-bench','foundation-styles','foundation-enamel','foundation-engraving','foundation-filigree','foundation-forming','foundation-casting','foundation-beads','foundation-chains']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));}assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:11,v3Cases:110,v3Questions:330});}

// Pulje 168: necklace and collection design, independent assessment and cumulative counts.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-necklace-1","foundation-necklace-2","foundation-necklace-3","foundation-necklace-4","foundation-necklace-5","foundation-sets-1","foundation-sets-2","foundation-sets-3","foundation-sets-4","foundation-sets-5"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-necklace','foundation-sets']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.slice(0,5).filter(c=>m.deepStudy(c.id)).length,5);}assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3Cases:120,v3Questions:360,necklace:5,sets:5});}

// Pulje 169: complete V3 coverage of necklace and collection design.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-necklace-6","foundation-necklace-7","foundation-necklace-8","foundation-necklace-9","foundation-necklace-10","foundation-sets-6","foundation-sets-7","foundation-sets-8","foundation-sets-9","foundation-sets-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-gemology','foundation-lapidary','foundation-bench','foundation-styles','foundation-enamel','foundation-engraving','foundation-filigree','foundation-forming','foundation-casting','foundation-beads','foundation-chains','foundation-necklace','foundation-sets']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));}assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:13,v3Cases:130,v3Questions:390});}

// Pulje 170: design methodology and material economy, independent assessments.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-design-1","foundation-design-2","foundation-design-3","foundation-design-4","foundation-design-5","foundation-economy-1","foundation-economy-2","foundation-economy-3","foundation-economy-4","foundation-economy-5"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-design','foundation-economy']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.slice(0,5).filter(c=>m.deepStudy(c.id)).length,5);}assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3Cases:140,v3Questions:420,design:5,economy:5});}

// Pulje 171: complete V3 coverage of design methodology and material economy.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-design-6","foundation-design-7","foundation-design-8","foundation-design-9","foundation-design-10","foundation-economy-6","foundation-economy-7","foundation-economy-8","foundation-economy-9","foundation-economy-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-gemology','foundation-lapidary','foundation-bench','foundation-styles','foundation-enamel','foundation-engraving','foundation-filigree','foundation-forming','foundation-casting','foundation-beads','foundation-chains','foundation-necklace','foundation-sets','foundation-design','foundation-economy']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));}assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:15,v3Cases:150,v3Questions:450});}

// Pulje 172: foundational jewelry and terminology, independent assessments.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-school-1","foundation-school-2","foundation-school-3","foundation-school-4","foundation-school-5","foundation-lexicon-1","foundation-lexicon-2","foundation-lexicon-3","foundation-lexicon-4","foundation-lexicon-5"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-school','foundation-lexicon']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.slice(0,5).filter(c=>m.deepStudy(c.id)).length,5);}assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3Cases:160,v3Questions:480,school:5,lexicon:5});}

// Pulje 173: complete V3 coverage of foundational jewelry and terminology.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-school-6","foundation-school-7","foundation-school-8","foundation-school-9","foundation-school-10","foundation-lexicon-6","foundation-lexicon-7","foundation-lexicon-8","foundation-lexicon-9","foundation-lexicon-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-gemology','foundation-lapidary','foundation-bench','foundation-styles','foundation-enamel','foundation-engraving','foundation-filigree','foundation-forming','foundation-casting','foundation-beads','foundation-chains','foundation-necklace','foundation-sets','foundation-design','foundation-economy','foundation-school','foundation-lexicon']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));}assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:17,v3Cases:170,v3Questions:510});}

// Pulje 174: quality assessment and brand development, independent assessments.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-foundationExams-1","foundation-foundationExams-2","foundation-foundationExams-3","foundation-foundationExams-4","foundation-foundationExams-5","foundation-brand-1","foundation-brand-2","foundation-brand-3","foundation-brand-4","foundation-brand-5"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-foundationExams','foundation-brand']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.slice(0,5).filter(c=>m.deepStudy(c.id)).length,5);}assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3Cases:180,v3Questions:540,foundationExams:5,brand:5});}

// Pulje 175: complete V3 quality assessment and brand books.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-foundationExams-6","foundation-foundationExams-7","foundation-foundationExams-8","foundation-foundationExams-9","foundation-foundationExams-10","foundation-brand-6","foundation-brand-7","foundation-brand-8","foundation-brand-9","foundation-brand-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}for(const id of ['foundation-gemology','foundation-lapidary','foundation-bench','foundation-styles','foundation-enamel','foundation-engraving','foundation-filigree','foundation-forming','foundation-casting','foundation-beads','foundation-chains','foundation-necklace','foundation-sets','foundation-design','foundation-economy','foundation-school','foundation-lexicon','foundation-foundationExams','foundation-brand']){const book=books.find(b=>b.id===id);assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));}assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:19,v3Cases:190,v3Questions:570});}

// Pulje 176: full photography V3 book, independent assessments.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["foundation-photo-1","foundation-photo-2","foundation-photo-3","foundation-photo-4","foundation-photo-5","foundation-photo-6","foundation-photo-7","foundation-photo-8","foundation-photo-9","foundation-photo-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}const book=books.find(b=>b.id==='foundation-photo');assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:20,v3Cases:200,v3Questions:600});}

// Pulje 177: complete advanced ornament book; independent V3 assessments.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["ornaments-1","ornaments-2","ornaments-3","ornaments-4","ornaments-5","ornaments-6","ornaments-7","ornaments-8","ornaments-9","ornaments-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}const book=books.find(b=>b.id==='ornaments');assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));assert.equal(books.filter(b=>b.chapters.every(c=>m.deepStudy(c.id))).length,29);assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:21,v3Cases:210,v3Questions:630});}


// Pulje 178: complete advanced composition book; independent V3 assessments.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["composition-1","composition-2","composition-3","composition-4","composition-5","composition-6","composition-7","composition-8","composition-9","composition-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}const book=books.find(b=>b.id==='composition');assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));assert.equal(books.filter(b=>b.chapters.every(c=>m.deepStudy(c.id))).length,29);assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:22,v3Cases:220,v3Questions:660});}


// Pulje 179: complete advanced construction book; independent V3 assessments.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["construction-1","construction-2","construction-3","construction-4","construction-5","construction-6","construction-7","construction-8","construction-9","construction-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}const book=books.find(b=>b.id==='construction');assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));assert.equal(books.filter(b=>b.chapters.every(c=>m.deepStudy(c.id))).length,29);assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:23,v3Cases:230,v3Questions:690});}


// Pulje 180: complete advanced production book; independent V3 assessments.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["production-1","production-2","production-3","production-4","production-5","production-6","production-7","production-8","production-9","production-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}const book=books.find(b=>b.id==='production');assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));assert.equal(books.filter(b=>b.chapters.every(c=>m.deepStudy(c.id))).length,29);assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:24,v3Cases:240,v3Questions:720});}


// Pulje 181: complete advanced calculation book; independent V3 assessments.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["calculation-1","calculation-2","calculation-3","calculation-4","calculation-5","calculation-6","calculation-7","calculation-8","calculation-9","calculation-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}const book=books.find(b=>b.id==='calculation');assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));assert.equal(books.filter(b=>b.chapters.every(c=>m.deepStudy(c.id))).length,29);assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:25,v3Cases:250,v3Questions:750});}


// Pulje 182: complete advanced atelier book; independent V3 assessments.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["atelier-1","atelier-2","atelier-3","atelier-4","atelier-5","atelier-6","atelier-7","atelier-8","atelier-9","atelier-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}const book=books.find(b=>b.id==='atelier');assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));assert.equal(books.filter(b=>b.chapters.every(c=>m.deepStudy(c.id))).length,29);assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:26,v3Cases:260,v3Questions:780});}


// Pulje 183: complete advanced business book; independent V3 assessments.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["business-1","business-2","business-3","business-4","business-5","business-6","business-7","business-8","business-9","business-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}const book=books.find(b=>b.id==='business');assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));assert.equal(books.filter(b=>b.chapters.every(c=>m.deepStudy(c.id))).length,29);assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:27,v3Cases:270,v3Questions:810});}


// Pulje 184: complete advanced operations book; independent V3 assessments.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["operations-1","operations-2","operations-3","operations-4","operations-5","operations-6","operations-7","operations-8","operations-9","operations-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}const book=books.find(b=>b.id==='operations');assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));assert.equal(books.filter(b=>b.chapters.every(c=>m.deepStudy(c.id))).length,29);assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:28,v3Cases:280,v3Questions:840});}


// Pulje 185: complete advanced final project book; independent V3 assessments.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters),ids=["final-1","final-2","final-3","final-4","final-5","final-6","final-7","final-8","final-9","final-10"];let state={};for(const id of ids){const c=chapters.find(c=>c.id===id),d=m.deepStudy(id);assert.ok(c&&d);assert.equal(d.id,id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);assert.equal(new Set(d.questions.map(q=>q.q.answer)).size,3);state=m.submit(m.mark(state,id,true),c,c.questions.map(q=>q.q.answer)).state;const old=state[id],pass=m.submit(state,d,d.questions.map(q=>q.q.answer));assert.equal(pass.score,3);const retry=m.submit(pass.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(retry.score,0);assert.equal(retry.state[d.id].best,3);assert.equal(retry.state[d.id].attempts,2);assert.deepEqual(retry.state[id],old);state=retry.state;}const book=books.find(b=>b.id==='final');assert.equal(book.chapters.length,10);assert.ok(book.chapters.every(c=>m.deepStudy(c.id)));assert.equal(books.filter(b=>b.chapters.every(c=>m.deepStudy(c.id))).length,29);assert.equal(chapters.filter(c=>m.deepStudy(c.id)).length,290);const all=chapters.flatMap(c=>m.deepStudy(c.id)?.questions??[]);assert.equal(all.length,870);assert.equal(new Set(all.map(q=>q.id)).size,870);assert.equal(chapters.flatMap(c=>c.questions).length,1338);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3CompletedBooks:29,v3Cases:290,v3Questions:870});}

// Complete V3 catalog: all books and chapters, unique assessment IDs, separate progress.
{const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master,books=m.catalog([...lex.stages,lex.final]),chapters=books.flatMap(b=>b.chapters);assert.equal(books.length,29);assert.equal(chapters.length,290);assert.equal(new Set(chapters.map(c=>c.id)).size,290);assert.ok(books.every(b=>b.chapters.length===10));const ids=new Set(),ordinary=chapters.flatMap(c=>c.questions);assert.equal(ordinary.length,1338);let state={};for(const c of chapters){const d=m.deepStudy(c.id);assert.ok(d);assert.equal(d.id,c.id+'-v3');assert.equal(d.paragraphs.length,4);assert.equal(d.sources.length,2);assert.ok(typeof d.task==='string'&&d.task.trim());assert.equal(d.questions.length,3);assert.equal(new Set(d.questions.map(q=>q.level)).size,3);for(const q of d.questions){assert.ok(!ids.has(q.id));ids.add(q.id);assert.equal(q.q.choices.length,3);assert.ok(Number.isInteger(q.q.answer)&&q.q.answer>=0&&q.q.answer<3);}const base=m.submit(m.mark(state,c.id,true),c,c.questions.map(q=>q.q.answer));const before=base.state[c.id];const passed=m.submit(base.state,d,d.questions.map(q=>q.q.answer));assert.equal(passed.score,3);const failed=m.submit(passed.state,d,d.questions.map(q=>(q.q.answer+1)%3));assert.equal(failed.score,0);assert.equal(failed.state[d.id].best,3);assert.equal(failed.state[d.id].attempts,2);assert.deepEqual(failed.state[c.id],before);state=failed.state;}assert.equal(ids.size,870);assert.equal(ordinary.length+ids.size,2208);assert.ok(m.valid(state));assert.deepEqual(m.normalize(state),state);console.log({v3Books:29,v3Chapters:290,v3Questions:870,ordinaryQuestions:1338,totalQuestions:2208});}

// Phase 231: enforce the completed claim-audit register against actual runtime V3 cases.
{
 const audit=JSON.parse(readFileSync(new URL('./quality/v3-claim-audit.json',import.meta.url),'utf8'));
 const m=globalThis.JewelryBooks,lex=globalThis.JewelryLexicon.master;
 const chapters=m.catalog([...lex.stages,lex.final]).flatMap(b=>b.chapters);
 const entries=new Map(audit.chapters.map(x=>[x.id,x]));
 assert.equal(entries.size,290);assert.equal(audit.chapters.length,290);
 assert.equal(audit.counts.chaptersFullyClaimReviewed,290);
 assert.equal(audit.counts.quizItemsFullyReviewed,870);
 assert.equal(audit.counts.paragraphsReviewed,1160);
 let paragraphCount=0,quizCount=0;
 for(const chapter of chapters){
  const row=entries.get(chapter.id),d=m.deepStudy(chapter.id);
  assert.ok(row&&d,chapter.id);assert.equal(row.status,'reviewed');assert.equal(row.quizReview,'reviewed');
  const p=Object.keys(row).filter(k=>/^phase\d+$/.test(k)&&Array.isArray(row[k].quizReview)).map(k=>row[k]).at(-1);
  assert.ok(p,chapter.id);assert.equal(p.paragraphReview.length,d.paragraphs.length);
  assert.deepEqual(p.sources,d.sources.map(s=>s[1]),chapter.id+' sources');
  assert.equal(p.quizReview.length,d.questions.length);
  for(let i=0;i<d.questions.length;i++){
   const q=d.questions[i].q,r=p.quizReview[i];assert.equal(r.status,'reviewed');
   assert.equal(r.index,i+1);assert.equal(r.correctIndex,q.answer,chapter.id+' answer index');
   assert.equal(r.correctAnswer,q.choices[q.answer],chapter.id+' answer text');quizCount++;
  }
  paragraphCount+=p.paragraphReview.length;
 }
 assert.equal(quizCount,870);assert.equal(paragraphCount,1160);
 console.log({claimAuditChapters:entries.size,claimAuditQuestions:quizCount,claimAuditParagraphs:paragraphCount});
}
