'use strict';

(function(root){
 const dateKey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 const validDate=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&!Number.isNaN(Date.parse(d+'T12:00:00Z'))&&new Date(d+'T12:00:00Z').toISOString().slice(0,10)===d;
 const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const minutes=k=>k==='free'||/^repeat:(ornaments|composition|construction|production|calculation|atelier|business|operations|final)$/.test(k)||/^(theory|quiz):(design|production|commerce|operations|final):\d+:(standard|alternate)$/.test(k)?10:/^workshop:(design|production|commerce|operations|final)$/.test(k)?20:0;
 const weekGoals=[50,100,150,200,250,350];
 const validWeek=x=>plain(x)&&Object.keys(x).length===2&&weekGoals.includes(x.goal)&&plain(x.days)&&Object.keys(x.days).length<=180&&Object.entries(x.days).every(([d,items])=>validDate(d)&&plain(items)&&Object.entries(items).every(([k,n])=>minutes(k)>0&&minutes(k)===n));
 const validLegacy=x=>plain(x)&&Object.keys(x).length===2&&validDate(x.date)&&Array.isArray(x.done)&&x.done.length<=200&&x.done.every(k=>typeof k==='string'&&minutes(k)>0);
 const targetMinutes=[150,300,450,600,900,1200,1500],targetDays=[4,8,12,16,20,24,28];
 function normalize(raw){return {minutes:targetMinutes.includes(raw?.minutes)?raw.minutes:600,days:targetDays.includes(raw?.days)?raw.days:12,goal:typeof raw?.goal==='string'?raw.goal.slice(0,240):'',deadline:validDate(raw?.deadline)?raw.deadline:''}}
 const validGoals=x=>plain(x)&&Object.keys(x).length===4&&Object.entries(normalize(x)).every(([k,v])=>Object.hasOwn(x,k)&&x[k]===v);
 function month(state,now,offset=0){
  const first=new Date(now.getFullYear(),now.getMonth()+offset,1,12),year=first.getFullYear(),m=first.getMonth(),today=dateKey(now),length=new Date(year,m+1,0,12).getDate();
  const days=Array.from({length},(_,i)=>{const date=dateKey(new Date(year,m,i+1,12)),future=date>today,items=future?[]:Object.values(state.days[date]??{});return {date,future,active:items.length>0,minutes:items.reduce((a,b)=>a+b,0),count:items.length}});
  return {year,month:m,leading:(first.getDay()+6)%7,days,minutes:days.reduce((a,b)=>a+b.minutes,0),active:days.filter(d=>d.active).length,activities:days.reduce((a,b)=>a+b.count,0)};
 }
 function habits(state,now){
  const today=dateKey(now),active=Object.keys(state.days).filter(d=>validDate(d)&&d<=today&&Object.keys(state.days[d]).length).sort(),set=new Set(active),day=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12);
  if(!set.has(today))day.setDate(day.getDate()-1);
  let current=0;while(set.has(dateKey(day))){current++;day.setDate(day.getDate()-1)}
  let longest=0,run=0,previous=null;for(const d of active){const stamp=Date.parse(d+'T12:00:00Z');run=previous!==null&&stamp-previous===86400000?run+1:1;longest=Math.max(longest,run);previous=stamp}
  let last28=0;for(let i=0;i<28;i++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i,12);if(set.has(dateKey(d)))last28++}
  return {current,longest,last28};
 }
 root.JewelryStudyProgress={dateKey,validDate,validWeek,validLegacy,targetMinutes,targetDays,normalize,validGoals,month,habits};
})(globalThis);

(function(root){
 const progress=root.JewelryStudyProgress,ids=['design','production','commerce','operations','final'],lengths=[12,16,20],focuses=['balanced','design','production','commerce','operations'];
 const shift=(date,n)=>{const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
 const validStart=d=>progress.validDate(d)&&d>='1900-01-01'&&d<='9998-12-31';
 function defaultStart(now){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12);d.setDate(d.getDate()-(d.getDay()+6)%7);return progress.dateKey(d)}
 function normalize(raw,now){return {start:validStart(raw?.start)?raw.start:defaultStart(now),weeks:lengths.includes(raw?.weeks)?raw.weeks:16,focus:focuses.includes(raw?.focus)?raw.focus:'balanced'}}
 function valid(raw){return raw!==null&&typeof raw==='object'&&!Array.isArray(raw)&&Object.keys(raw).length===3&&validStart(raw.start)&&lengths.includes(raw.weeks)&&focuses.includes(raw.focus)}
 function plan(config,rows,history,today){
  const end=shift(config.start,config.weeks*7-1),elapsed=today<config.start?0:today>end?config.weeks:Math.min(config.weeks,Math.floor((Date.parse(today+'T12:00:00Z')-Date.parse(config.start+'T12:00:00Z'))/604800000)+1);
  const milestones=ids.map((id,i)=>{
   const row=rows.find(r=>r.id===id),week=Math.ceil((i+1)*config.weeks/ids.length),date=shift(config.start,week*7-1);
   return {id,week,date,certified:row?.certified===true,evidence:row?.evidence===true,ready:row?.ready===true,overdue:date<today&&row?.certified!==true,focus:config.focus===id};
  });
  const activity=Array.from({length:config.weeks},(_,i)=>({week:i+1,start:shift(config.start,i*7),end:shift(config.start,i*7+6),minutes:0,days:0,activities:0}));
  for(const [date,items] of Object.entries(history.days)){if(!progress.validDate(date)||date<config.start||date>end||date>today)continue;const values=Object.values(items);if(!values.length)continue;const i=Math.floor((Date.parse(date+'T12:00:00Z')-Date.parse(config.start+'T12:00:00Z'))/604800000);activity[i].minutes+=values.reduce((a,b)=>a+b,0);activity[i].days++;activity[i].activities+=values.length}
  return {end,elapsed,milestones,activity,certified:milestones.filter(x=>x.certified).length,minutes:activity.reduce((a,b)=>a+b.minutes,0),days:activity.reduce((a,b)=>a+b.days,0)};
 }
 root.JewelrySemester={lengths,focuses,normalize,valid,plan,shift};
})(globalThis);

(function(root){
 const sem=root.JewelrySemester,p=root.JewelryStudyProgress,years=[1,2,3],ids=['foundation','curriculum','design','production','commerce','operations','final'];
 const directions=['balanced','gem','metal','composition','enterprise'];
 const validStart=d=>p.validDate(d)&&d>='1900-01-01'&&d<='9995-12-31';
 function normalize(raw,semester,now){const s=sem.normalize(semester,now);return {start:validStart(raw?.start)?raw.start:validStart(s.start)?s.start:sem.normalize(null,now).start,years:years.includes(raw?.years)?raw.years:2,weeks:sem.lengths.includes(raw?.weeks)?raw.weeks:s.weeks,direction:directions.includes(raw?.direction)?raw.direction:'balanced'}}
 function valid(x){return x!==null&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).length===4&&validStart(x.start)&&years.includes(x.years)&&sem.lengths.includes(x.weeks)&&directions.includes(x.direction)}
 function plan(c,evidence,history,today){
  const terms=Array.from({length:c.years*2},(_,i)=>{const start=sem.shift(c.start,i*182),end=sem.shift(start,c.weeks*7-1);return {index:i+1,year:Math.floor(i/2)+1,semester:i%2+1,start,end,state:today<start?'future':today>end?'past':'active',minutes:0,days:0,milestones:[]}});
  const milestones=ids.map((id,i)=>{const ordinal=Math.ceil((i+1)*terms.length*c.weeks/ids.length),index=Math.floor((ordinal-1)/c.weeks),week=(ordinal-1)%c.weeks+1,term=terms[index],date=sem.shift(term.start,week*7-1),complete=evidence[id]===true;const result={id,term:index+1,week,date,complete,overdue:!complete&&date<today};term.milestones.push(result);return result});
  for(const [date,items] of Object.entries(history.days)){if(!p.validDate(date)||date>today)continue;const term=terms.find(t=>date>=t.start&&date<=t.end),values=Object.values(items);if(term&&values.length){term.days++;term.minutes+=values.reduce((a,b)=>a+b,0)}}
  return {terms,milestones,completed:milestones.filter(m=>m.complete).length,end:terms.at(-1).end};
 }
 function dossier(curriculum,master,profile,portfolio){
  const exams=master.rows.map(r=>{const a=profile[r.id],valid=Array.isArray(a)&&a.length===r.questions.length&&a.every(v=>typeof v==='boolean');return {id:r.id,title:r.title,questions:r.questions.length,attempted:valid?a.length:0,correct:valid?a.filter(Boolean).length:0,certified:r.certified===true,evidence:r.evidence===true,ready:r.ready===true}});
  return {curriculum:{current:curriculum.current,total:curriculum.total,badges:curriculum.badges},master:{current:master.current,total:master.total,badges:master.badges,exams},portfolio:{designs:portfolio.designs,projects:portfolio.projects,collections:portfolio.collections,deliveredOrders:portfolio.deliveredOrders},digitalLearningOnly:true,publicQualification:false,physicallyApproved:false};
 }
 function modulesFor(direction,paths,rows){const selected=paths.find(p=>p.id===(direction==='enterprise'?'business':direction));return selected?rows.filter(r=>selected.keys.includes(r.key)):rows.slice()}

 function termDetail(config,evidence,history,today,index){
  if(!valid(config)||!Number.isInteger(index)||index<1||index>config.years*2)return null;
  const term=plan(config,evidence,history,today).terms[index-1];
  const activity=Array.from({length:config.weeks},(_,i)=>({week:i+1,start:sem.shift(term.start,i*7),end:sem.shift(term.start,i*7+6),minutes:0,days:0,activities:0,milestones:term.milestones.filter(m=>m.week===i+1)}));
  for(const [date,items] of Object.entries(history.days)){if(!p.validDate(date)||date<term.start||date>term.end||date>today)continue;const values=Object.values(items);if(!values.length)continue;const i=Math.floor((Date.parse(date+'T12:00:00Z')-Date.parse(term.start+'T12:00:00Z'))/604800000);activity[i].minutes+=values.reduce((a,b)=>a+b,0);activity[i].days++;activity[i].activities+=values.length}
  return {...term,activity,completed:term.milestones.filter(m=>m.complete).length};
 }
 root.JewelryStudy={years,directions,ids,normalize,valid,plan,dossier,modulesFor,termDetail};
})(globalThis);



(function(root){
 const catalog={
 ornaments:{name:'Ornamentikk',goal:'Forstå ornamentets rytme, symmetri og forbindelse med grunnformen.',task:'Utvikle et eget ornament og vurder hvordan det kan festes til et smykke.',panel:'ornamentAcademy'},
 composition:{name:'Komposisjon',goal:'Anvende visuell balanse, proporsjoner og hierarki i smykkedesign.',task:'Lag to alternative komposisjoner og sammenlign form, rytme og visuell vekt.',panel:'compositionAcademy'},
 construction:{name:'Konstruksjon',goal:'Skille konseptuell geometri fra fysisk styrke, klaring og festemetode.',task:'Undersøk et digitalt design for overlapp, forbindelser og bevegelige deler.',panel:'constructionLab'},
 production:{name:'Produksjon',goal:'Planlegge materialbehov, arbeidsrekkefølge og kvalitetskontroll.',task:'Bygg en produksjonsmappe for et valgt digitalt smykke.',panel:'productionLab'},
 calculation:{name:'Kalkulasjon',goal:'Beregne innkjøpsbehov, kostnader, marginer og prisgrunnlag.',task:'Fullfør en kalkyle med dokumenterte materialpriser og arbeidskostnader.',panel:'calculationLab'},
 atelier:{name:'Kolleksjonsatelier',goal:'Koble designvarianter, materiallinjer og produksjonsmapper til en kolleksjon.',task:'Planlegg minst to ulike smykketyper med et sammenhengende uttrykk.',panel:'atelierLab'},
 business:{name:'Smykkebedriften',goal:'Forstå produktpresentasjon, ordrebehandling og prisgrunnlag.',task:'Opprett en simulert ordre og kontroller produktbeskrivelse og leveringsvilkår.',panel:'businessLab'},
 operations:{name:'Driftsakademiet',goal:'Samordne budsjett, lager, kontantstrøm og produksjonskapasitet.',task:'Lag et månedsbudsjett og registrer relevante lager- og ordrehendelser.',panel:'operationsLab'},
 final:{name:'Digital mesterprøve',goal:'Integrere smykkedesign, produksjon, kalkulasjon og drift i helhetlige vurderinger.',task:'Gjennomgå de fire spesialisttrinnene og tidligere avsluttende prøve.',panel:'masterAcademy'}
 };
 function normalizeGoals(raw){const out={};for(const id of Object.keys(catalog)){const value=raw?.[id];if(typeof value==='string'&&value.trim())out[id]=value.trim().slice(0,240)}return out}
 function validGoals(raw){return raw!==null&&typeof raw==='object'&&!Array.isArray(raw)&&Object.keys(raw).every(k=>Object.hasOwn(catalog,k)&&typeof raw[k]==='string'&&raw[k].length>0&&raw[k].length<=240&&raw[k]===raw[k].trim())}
 function build(stages,rows,profile,stats,atlas){
  const subjects=[];
  for(const [id,meta] of Object.entries(catalog)){
   const stage=stages.find(s=>s.id==='final'?id==='final':s.keys?.includes(id));if(!stage)continue;
   const row=rows.find(r=>r.id===stage.id),group=atlas.find(g=>g.id===id),q=stage.questions.map((question,i)=>({question,i})).filter(x=>stage.id==='final'||x.question.id.split(':')[0]===id);
   const questions=q.map(({question,i})=>({id:stage.id+':'+i,text:question.q,exam:typeof profile[stage.id]?.[i]==='boolean'?profile[stage.id][i]:null,standard:group?.questions.find(x=>x.id===stage.id+':'+i)?.standard??null,alternate:group?.questions.find(x=>x.id===stage.id+':'+i)?.alternate??null}));
   const modes=questions.flatMap(q=>[q.standard,q.alternate]).filter(Boolean);
   const s=stats[id]??{};
   subjects.push({id,...meta,stage:stage.id,stageTitle:stage.title,stageTask:stage.task,stageReady:row?.ready===true,stageCertified:row?.certified===true,questions,total:questions.length,attempted:questions.filter(q=>q.exam!==null).length,correct:questions.filter(q=>q.exam===true).length,due:s.due??0,practiceAttempts:s.practiceAttempts??0,practiceCorrect:s.practiceCorrect??0,modeTotal:modes.length,seen:modes.filter(x=>x.state!=='unseen').length,incorrect:modes.filter(x=>x.state==='incorrect').length});
  }return subjects;
 }
 root.JewelrySubjectPlan={catalog,normalizeGoals,validGoals,build};
})(globalThis);

(function(root){
const schema='kunstakademiet.smykkeverksted.backup',version=1,prefix='smykkeverksted.v1.',maxBytes=8*1024*1024;
const isNote=k=>k.startsWith('notes.')||k.includes('.notes.');
const isOptional=k=>isNote(k)||k==='ornament.library'||k==='atelier.state'||k==='business.state'||k==='operations.state'||k==='master.passed'||k==='master.profile'||k==='master.practice'||k==='master.journal'||k==='master.freeTraining'||k==='master.studyWeek'||k==='master.studyDay'||k==='master.studyGoals'||k==='master.semester'||k==='master.studyProgram'||k==='master.subjectGoals'||k==='artLibrary.passed'||k==='gemLight.state'||k==='gemLight.passed'||k==='gemCluster.state'||k==='gemCluster.passed'||k==='settingAcademy.state'||k==='settingAcademy.passed';
const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const canon=x=>Array.isArray(x)?x.map(canon):plain(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canon(x[k])])):x;
const equal=(a,b)=>JSON.stringify(canon(a))===JSON.stringify(canon(b));
function validTrainingHistory(v,stages){
 if(!Array.isArray(v)||v.length>300)return false;
 const banks={all:[]};for(const s of stages)s.questions.forEach((q,i)=>{const id=s.id+':'+i,key=s.id==='final'?'final':q.id.split(':')[0];(banks[key]??=[]).push(id);banks.all.push(id)});
 return v.every(e=>{if(!e||typeof e!=='object'||Array.isArray(e)||!Object.hasOwn(banks,e.subject)||!banks[e.subject].length||typeof e.variants!=='boolean'||!Number.isSafeInteger(e.at)||e.at<0||e.at>8640000000000000||e.total!==banks[e.subject].length||!Number.isInteger(e.correct)||e.correct<0||e.correct>e.total)return false;
 const keys=['subject','variants','at','total','correct'];if(Object.hasOwn(e,'answers')){keys.push('answers');const a=e.answers,ids=banks[e.subject];if(!a||typeof a!=='object'||Array.isArray(a)||Object.keys(a).length!==ids.length||!ids.every(id=>Object.hasOwn(a,id)&&typeof a[id]==='boolean')||ids.filter(id=>a[id]).length!==e.correct)return false}
 return Object.keys(e).length===keys.length&&keys.every(k=>Object.hasOwn(e,k));
 });
}
function registry(ctx){
 const r=Object.create(null),check=(key,fn)=>r[key]=fn;
 const exact=(fn,v)=>equal(fn(v),v);
 const array=(fn,limit)=>v=>Array.isArray(v)&&v.length<=limit&&v.every(fn);
 const design=v=>plain(v)&&root.JewelryPortfolio.validateDesign(v,ctx.defaults,ctx.options)&&exact(ctx.normalize,v);
 const normalized=fn=>v=>plain(v)&&exact(fn,v);
 const ids=fn=>v=>Array.isArray(v)&&exact(fn,v);
 const integers=n=>v=>Array.isArray(v)&&v.length<=n&&new Set(v).size===v.length&&v.every(i=>Number.isInteger(i)&&i>=0&&i<n);
 check('studio.draft',design);check('portfolio',array(design,500));check('passed',integers(ctx.lessonCount));check('challenges',integers(ctx.challengeCount));
 check('bench.progress',normalized(root.BenchModel.normalize));
 check('lex.passed',ids(root.JewelryLexicon.normalize));check('styles.passed',ids(root.JewelryStyles.normalize));
 check('economy.inputs',normalized(root.JewelryEconomy.normalize));check('economy.passed',ids(root.JewelryEconomy.normalizePassed));
 check('academy.passed',ids(root.JewelryAcademy.normalize));
 check('brand.profile',v=>plain(v)&&Array.isArray(v.products)&&v.products.every(p=>plain(p)&&design(p.design))&&exact(x=>root.JewelryBrand.normalize(x,ctx.normalize),v));
 check('brand.passed',ids(root.JewelryBrand.passed));check('photo.settings',normalized(root.JewelryPhoto.normalize));check('photo.passed',ids(root.JewelryPhoto.passed));
 const models=[['beads',root.JewelryBeads,100],['lapidary',root.JewelryLapidary,0],['enamel',root.JewelryEnamel,100],['engraving',root.JewelryEngraving,100],['filigree',root.JewelryFiligree,100],['forming',root.JewelryForming,100],['casting',root.JewelryCasting,100],['chains',root.JewelryChains,100],['necklace',root.JewelryNecklace,50],['sets',root.JewelrySet,30]];
 for(const [key,m,max] of models){const norm=v=>m.normalize(v,ctx.normalize),valid=normalized(norm);check(key+'.draft',valid);if(max)check(key+'.saved',array(valid,max));check(key+'.passed',ids(m.passed))}
 check('gemology.passed',ids(root.JewelryGemology.normalize));check('curriculum.passed',ids(root.JewelryCurriculum.normalize));
 check('ornament.library',array(normalized(root.JewelryLexicon.ornaments.normalize),50));
 check('atelier.state',v=>plain(v)&&Array.isArray(v.projects)&&v.projects.every(p=>plain(p)&&design(p.design))&&exact(x=>root.JewelryLexicon.atelier.normalize(x,ctx.normalize),v));
 check('business.state',v=>plain(v)&&Array.isArray(v.products)&&v.products.every(p=>plain(p)&&design(p.design))&&exact(x=>root.JewelryLexicon.business.normalize(x,ctx.normalize),v));
 check('operations.state',v=>plain(v)&&exact(root.JewelryLexicon.operations.normalize,v));
 check('master.passed',ids(root.JewelryLexicon.master.normalize));
 check('master.practice',normalized(root.JewelryLexicon.master.practice.normalize));
 check('master.journal',v=>Array.isArray(v)&&exact(root.JewelryLexicon.master.journal.normalize,v));
 check('master.freeTraining',v=>validTrainingHistory(v,[...root.JewelryLexicon.master.stages,root.JewelryLexicon.master.final]));
 check('master.studyWeek',root.JewelryStudyProgress.validWeek);check('master.studyDay',root.JewelryStudyProgress.validLegacy);check('master.studyGoals',root.JewelryStudyProgress.validGoals);check('master.semester',root.JewelrySemester.valid);check('master.studyProgram',root.JewelryStudy.valid);check('master.subjectGoals',root.JewelrySubjectPlan.validGoals);
 check('master.profile',v=>plain(v)&&Object.entries(v).every(([id,a])=>{const m=root.JewelryLexicon.master,s=[...m.stages,m.final].find(x=>x.id===id);return !!s&&Array.isArray(a)&&a.length===s.questions.length&&a.every(x=>typeof x==='boolean')}));
 check('artLibrary.passed',ids(root.JewelryStyles.library.normalize));
 check('gemLight.state',normalized(root.JewelryLexicon.gemLight.normalize));check('gemLight.passed',ids(root.JewelryLexicon.gemLight.passed));
 check('gemCluster.state',normalized(root.JewelryLexicon.gemCluster.normalize));check('gemCluster.passed',ids(root.JewelryLexicon.gemCluster.passed));
 check('settingAcademy.state',normalized(root.JewelryLexicon.settingAcademy.normalize));check('settingAcademy.passed',ids(root.JewelryLexicon.settingAcademy.passed));
 check('home.last',v=>typeof v==='string'&&(v===''||!!root.JewelryHome.get(v)));
 for(const [p,entries] of [['lex.notes.',root.JewelryLexicon.entries],['styles.notes.',root.JewelryStyles.entries],['economy.notes.',root.JewelryEconomy.lessons],['gemology.notes.',[...root.JewelryGemology.modules,...root.JewelryGemology.cases]]])for(const e of entries)check(p+e.id,v=>typeof v==='string'&&v.length<=100000);
 for(let i=0;i<ctx.lessonCount;i++)check('notes.'+i,v=>typeof v==='string'&&v.length<=100000);
 return r;
}
function validate(data,r){if(!plain(data))return{ok:false,error:'Ugyldig datastruktur.'};for(const [k,v] of Object.entries(data)){try{if(!Object.hasOwn(r,k)||!r[k](v))return{ok:false,error:'Ugyldig eller ukjent felt: '+k}}catch{return{ok:false,error:'Ugyldig felt: '+k}}}for(const k of Object.keys(r).filter(k=>!isOptional(k)))if(!Object.hasOwn(data,k))return{ok:false,error:'Mangler felt: '+k};return{ok:true,data}}
function serialize(data,r){const v=validate(data,r);if(!v.ok)return v;const text=JSON.stringify({schema,version,data});return new TextEncoder().encode(text).length>maxBytes?{ok:false,error:'Sikkerhetskopien overstiger 8 MiB.'}:{ok:true,text}}
function parse(text,r){if(typeof text!=='string'||new TextEncoder().encode(text).length>maxBytes)return{ok:false,error:'Filen overstiger 8 MiB.'};let o;try{o=JSON.parse(text)}catch{return{ok:false,error:'Ugyldig JSON.'}}if(!plain(o)||o.schema!==schema||o.version!==version)return{ok:false,error:'Ukjent format eller versjon.'};return validate(o.data,r)}
function summarize(data){return{keys:Object.keys(data).length,designs:data.portfolio?.length||0,necklaces:data['necklace.saved']?.length||0,sets:data['sets.saved']?.length||0,notes:Object.keys(data).filter(isNote).length}}
function restore(storage,data,r){const result=validate(data,r);if(!result.ok)return result;const keys=Object.keys(r),before=new Map();try{for(const k of keys)before.set(k,storage.getItem(prefix+k))}catch{return{ok:false,error:'Kunne ikke lese lokal lagring. Ingen endringer.'}}
 const changed=[];try{for(const k of keys){const next=Object.hasOwn(data,k)?JSON.stringify(data[k]):null;if(next===before.get(k))continue;if(next===null)storage.removeItem(prefix+k);else storage.setItem(prefix+k,next);changed.push(k)}return{ok:true,changed:changed.length}}
 catch{let rollback=true;for(const k of changed.reverse()){try{const old=before.get(k);if(old===null)storage.removeItem(prefix+k);else storage.setItem(prefix+k,old)}catch{rollback=false}}return{ok:false,rollback,error:rollback?'Lagring mislyktes. Tidligere data gjenopprettet.':'Lagring og tilbakeføring mislyktes delvis. Behold sikkerhetskopien og ikke fortsett å redigere.'}}
}
root.JewelryBackup={schema,version,prefix,maxBytes,isNote,isOptional,registry,validate,serialize,parse,summarize,restore};
})(globalThis);
