'use strict';
(function(root){
const schema='kunstakademiet.smykkeverksted.collection',version=1,maxDesigns=500,maxBytes=1048576;
function validateDesign(value,defaults,options){
 if(!value||typeof value!=='object'||Array.isArray(value))return false;
 for(const key of ['type','metal','stone','cut','setting'])if(!Object.hasOwn(options[key],value[key]))return false;
 for(const key of ['ornament','finish','accent','enamel'])if(Object.hasOwn(value,key)&&!Object.hasOwn(options[key],value[key]))return false;
 for(const [key,min,max] of [['width',5,18],['size',12,36]])if(typeof value[key]!=='number'||!Number.isFinite(value[key])||value[key]<min||value[key]>max)return false;
 if(Object.hasOwn(value,'inscription')&&(typeof value.inscription!=='string'||Array.from(value.inscription).length>24))return false;
 const validMount=p=>!Object.hasOwn(p,'mount')||!!root.JewelryLexicon?.mountStudio?.valid(p.mount);
 if(!validMount(value)||(value.stone==='none'&&Object.hasOwn(value,'mount')))return false;
 if(Object.hasOwn(value,'components')){
  if(!Array.isArray(value.components)||value.components.length>12)return false;
  for(const c of value.components){
   if(!c||typeof c!=='object'||!Object.hasOwn(options.stone,c.stone)||c.stone==='none'||!Object.hasOwn(options.cut,c.cut)||!Object.hasOwn(options.setting,c.setting)||!['both','left','right'].includes(c.side)||typeof c.size!=='number'||!Number.isFinite(c.size)||c.size<5||c.size>20||typeof c.angle!=='number'||!Number.isFinite(c.angle)||c.angle< -180||c.angle>180||!validMount(c))return false;
  }
 }
 if(Object.hasOwn(value,'gemCluster')){
  const c=value.gemCluster,m=root.JewelryLexicon?.gemCluster;
  if(!m||!c||typeof c!=='object'||Array.isArray(c)||!Object.hasOwn(m.layouts,c.layout)||!['left','right','both'].includes(c.side)||!Number.isFinite(c.angle)||c.angle< -180||c.angle>180||!Number.isFinite(c.scale)||c.scale<.4||c.scale>1.2||!Array.isArray(c.stones)||c.stones.length<1||c.stones.length>12)return false;
  for(const p of c.stones){if(!p||typeof p!=='object'||Array.isArray(p)||!Object.hasOwn(m.materials,p.stone)||!Object.hasOwn(options.stone,p.stone)||!Object.hasOwn(options.cut,p.cut)||!Object.hasOwn(options.setting,p.setting)||!Number.isFinite(p.size)||p.size<5||p.size>20||!Number.isFinite(p.x)||p.x< -50||p.x>50||!Number.isFinite(p.y)||p.y< -50||p.y>50||!validMount(p))return false}
 }
 if(Object.hasOwn(value,'parts')){
  if(!Array.isArray(value.parts)||value.parts.length>16)return false;
  for(const p of value.parts){
   if(!p||typeof p!=='object'||!['link','chain','clasp','pearl','charm','connector'].includes(p.kind)||!Object.hasOwn(options.metal,p.metal)||!['both','left','right'].includes(p.side)||typeof p.size!=='number'||!Number.isFinite(p.size)||p.size<4||p.size>14||typeof p.angle!=='number'||!Number.isFinite(p.angle)||p.angle< -180||p.angle>180)return false;
  }
 }
 if(Object.hasOwn(value,'slip')){
  const s=value.slip;if(!s||typeof s!=='object'||!['brilliant','step','rose','cabochon'].includes(s.style)||value.stone==='none')return false;
  const flat=['rose','cabochon'].includes(s.style);
  for(const [key,lo,hi] of [['table',flat?0:40,flat?0:75],['crown',s.style==='cabochon'?0:15,s.style==='cabochon'?0:55],['pavilion',flat?0:20,flat?0:60],['girdle',1,8]])if(typeof s[key]!=='number'||!Number.isFinite(s[key])||s[key]<lo||s[key]>hi)return false;
 }
 if(Object.hasOwn(value,'enamelPanel')){
  const p=value.enamelPanel,m=globalThis.JewelryEnamel;if(!m||!p||typeof p!=='object'||!Object.hasOwn(m.techniques,p.technique)||!Object.hasOwn(m.motifs,p.motif)||!Object.hasOwn(m.metals,p.metal)||!['left','right','both'].includes(p.side)||!Array.isArray(p.colors)||p.colors.length!==m.motifs[p.motif].paths.length||!p.colors.every(c=>Object.hasOwn(m.palette,c)))return false;
  for(const [key,lo,hi] of [['size',8,25],['angle',-180,180]])if(typeof p[key]!=='number'||!Number.isFinite(p[key])||p[key]<lo||p[key]>hi)return false;
 }
 if(Object.hasOwn(value,'engraving')){
  const p=value.engraving,m=globalThis.JewelryEngraving;if(!m||!p||typeof p!=='object'||!Object.hasOwn(m.techniques,p.technique)||!Object.hasOwn(m.motifs,p.motif)||!Object.hasOwn(m.metals,p.metal)||!['left','right','both'].includes(p.side)||typeof p.initials!=='string'||!/^([A-Z]{0,3})$/.test(p.initials))return false;
  for(const [key,lo,hi] of [['size',8,25],['angle',-180,180],['rotation',-180,180],['repeat',1,5],['depth',1,5]])if(typeof p[key]!=='number'||!Number.isFinite(p[key])||p[key]<lo||p[key]>hi||(['repeat','depth'].includes(key)&&!Number.isInteger(p[key])))return false;
 }
 if(Object.hasOwn(value,'filigree')){
 const p=value.filigree,m=globalThis.JewelryFiligree;if(!m||!p||typeof p!=='object'||!Object.hasOwn(m.motifs,p.motif)||!Object.hasOwn(m.metals,p.metal)||!['left','right','both'].includes(p.side))return false;
 for(const [key,lo,hi] of [['size',8,25],['angle',-180,180],['rotation',-180,180],['repeat',1,4],['wire',1,4],['grain',1,4]])if(typeof p[key]!=='number'||!Number.isFinite(p[key])||p[key]<lo||p[key]>hi||(['repeat','wire','grain'].includes(key)&&!Number.isInteger(p[key])))return false;
 }
 if(Object.hasOwn(value,'forming')){
 const p=value.forming,m=globalThis.JewelryForming;if(!m||!p||typeof p!=='object'||!Object.hasOwn(m.motifs,p.motif)||!Object.hasOwn(m.metals,p.metal)||!['left','right','both'].includes(p.side))return false;
 for(const [key,lo,hi] of [['size',8,25],['angle',-180,180],['rotation',-180,180],['frequency',1,4],['amplitude',1,4],['curvature',1,4]])if(typeof p[key]!=='number'||!Number.isFinite(p[key])||p[key]<lo||p[key]>hi||(['frequency','amplitude','curvature'].includes(key)&&!Number.isInteger(p[key])))return false;
 }
 if(Object.hasOwn(value,'casting')){
 const p=value.casting,m=globalThis.JewelryCasting;if(!m||!p||typeof p!=='object'||!Object.hasOwn(m.motifs,p.motif)||!Object.hasOwn(m.metals,p.metal)||!['left','right','both'].includes(p.side))return false;
 for(const [key,lo,hi] of [['size',8,25],['angle',-180,180],['rotation',-180,180],['fullness',1,4],['depth',1,4],['elongation',1,4]])if(typeof p[key]!=='number'||!Number.isFinite(p[key])||p[key]<lo||p[key]>hi||(['fullness','depth','elongation'].includes(key)&&!Number.isInteger(p[key])))return false;
 }
 const validOrnament=p=>{
 const m=globalThis.JewelryLexicon?.ornaments,e=globalThis.JewelryEnamel;if(!m||!e||!p||typeof p!=='object'||Array.isArray(p)||!Object.hasOwn(m.motifs,p.motif)||!Object.hasOwn(m.layouts,p.layout)||!Object.hasOwn(options.metal,p.metal)||!Object.hasOwn(e.palette,p.color)||!['left','right','both'].includes(p.side)||typeof p.fill!=='boolean'||!Array.isArray(p.points)||p.points.length>32)return false;
 for(const [key,lo,hi] of [['size',8,25],['angle',-180,180],['count',2,16],['length',30,80],['width',12,60],['rotation',-180,180],['inner',0,20]])if(typeof p[key]!=='number'||!Number.isFinite(p[key])||p[key]<lo||p[key]>hi||(key==='count'&&!Number.isInteger(p[key])))return false;
 if(!p.points.every(v=>Array.isArray(v)&&v.length===2&&v.every(n=>typeof n==='number'&&Number.isFinite(n))&&v[0]>=-1&&v[0]<=1&&v[1]>=0&&v[1]<=1))return false;
 return true;
 };
 if(Object.hasOwn(value,'customOrnament')&&!validOrnament(value.customOrnament))return false;
 if(Object.hasOwn(value,'extraOrnaments')&&(!Object.hasOwn(value,'customOrnament')||!Array.isArray(value.extraOrnaments)||value.extraOrnaments.length<1||value.extraOrnaments.length>3||!value.extraOrnaments.every(validOrnament)))return false;
 return true;
}
function exportText(saved,normalize){return JSON.stringify({schema,version,designs:saved.map(normalize)},null,2)}
function parse(text,defaults,options,normalize){
 if(typeof text!=='string'||text.length>maxBytes)return{ok:false,error:'Filen er for stor.'};
 let obj;try{obj=JSON.parse(text)}catch{return{ok:false,error:'Ugyldig JSON-fil.'}}
 if(!obj||obj.schema!==schema||obj.version!==version||!Array.isArray(obj.designs))return{ok:false,error:'Ukjent sikkerhetskopiformat.'};
 if(obj.designs.length>maxDesigns)return{ok:false,error:'Maks 500 design per import.'};
 if(!obj.designs.every(d=>validateDesign(d,defaults,options)))return{ok:false,error:'Minst ett design inneholder ugyldige verdier. Ingen design ble importert.'};
 return{ok:true,designs:obj.designs.map(normalize)}
}
function merge(saved,incoming,normalize){const out=saved.map(normalize),seen=new Set(out.map(d=>JSON.stringify(d)));let added=0,duplicates=0;for(const raw of incoming){const d=normalize(raw),key=JSON.stringify(d);if(seen.has(key)){duplicates++;continue}if(out.length>=maxDesigns)return{ok:false,error:'Kolleksjonen kan ha høyst 500 design ved import.'};seen.add(key);out.push(d);added++}return{ok:true,designs:out,added,duplicates}}
root.JewelryPortfolio={schema,version,maxBytes,maxDesigns,validateDesign,exportText,parse,merge};
})(globalThis);
