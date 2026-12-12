'use strict';
(function(root){
const schema='kunstakademiet.smykkeverksted.collection',version=1,maxDesigns=500,maxBytes=1048576;
function validateDesign(value,defaults,options){
 if(!value||typeof value!=='object'||Array.isArray(value))return false;
 for(const key of ['type','metal','stone','cut','setting'])if(!Object.hasOwn(options[key],value[key]))return false;
 for(const key of ['ornament','finish','accent','enamel'])if(Object.hasOwn(value,key)&&!Object.hasOwn(options[key],value[key]))return false;
 for(const [key,min,max] of [['width',5,18],['size',12,36]])if(typeof value[key]!=='number'||!Number.isFinite(value[key])||value[key]<min||value[key]>max)return false;
 if(Object.hasOwn(value,'inscription')&&(typeof value.inscription!=='string'||Array.from(value.inscription).length>24))return false;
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
