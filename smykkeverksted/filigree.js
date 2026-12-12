'use strict';
(function(root){
const motifs={spiral:'Dobbel spiral',scroll:'Slyngornament',braid:'Flettede tråder',lattice:'Gjennombrutt rutenett',rosette:'Granulert rosett',border:'Granulert bord'};
const metals={gold:{name:'Gullfarget',light:'#efd38c',dark:'#96672c'},silver:{name:'Sølvfarget',light:'#e5eaed',dark:'#7b858e'},rose:{name:'Roségullfarget',light:'#f1c2b2',dark:'#ad6c59'}};
const defaults={motif:'spiral',metal:'gold',repeat:1,wire:2,grain:2,rotation:0};
const clamp=(v,lo,hi,f)=>v!==null&&v!==''&&Number.isFinite(Number(v))?Math.min(hi,Math.max(lo,Number(v))):f;
function normalize(raw){const x=raw&&typeof raw==='object'?raw:{};return {motif:Object.hasOwn(motifs,x.motif)?x.motif:defaults.motif,metal:Object.hasOwn(metals,x.metal)?x.metal:defaults.metal,repeat:Math.round(clamp(x.repeat,1,4,1)),wire:Math.round(clamp(x.wire,1,4,2)),grain:Math.round(clamp(x.grain,1,4,2)),rotation:clamp(x.rotation,-180,180,0)}}
function geometry(raw){const d=normalize(raw),paths=[],grains=[],tau=Math.PI*2;
const line=(n,f)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
if(d.motif==='spiral')for(const s of [-1,1])paths.push(line(57,t=>{const a=t*tau*1.65,r=.4*t;return[s*(.43+r*Math.cos(a)),r*Math.sin(a)]}));
if(d.motif==='scroll')for(const s of [-1,1])paths.push(line(49,t=>[s*(.8-1.6*t),.36*Math.sin(t*tau)]));
if(d.motif==='braid')for(const a of [0,Math.PI])paths.push(line(57,t=>[-.85+1.7*t,.36*Math.sin(t*tau*2+a)]));
if(d.motif==='lattice'){for(const k of [-.6,-.3,0,.3,.6]){paths.push([[-.75,k],[.75,k]],[[k,-.75],[k,.75]])}}
if(d.motif==='rosette'){grains.push([0,0]);for(const r of [.32,.65])for(let i=0;i< (r<.5?6:12);i++){const a=i*tau/(r<.5?6:12);grains.push([r*Math.cos(a),r*Math.sin(a)])}}
if(d.motif==='border')for(let i=0;i<9;i++){grains.push([-.8+i*.2,-.28],[-.8+i*.2,.28])}
const a=d.rotation*Math.PI/180,c=Math.cos(a),s=Math.sin(a),k=d.repeat===1?1:.8/d.repeat,transform=([x,y],i)=>{const u=x*k+(d.repeat===1?0:-.7+1.4*i/(d.repeat-1)),v=y*k;return[u*c-v*s,u*s+v*c]};
return {paths:Array.from({length:d.repeat},(_,i)=>paths.map(p=>p.map(v=>transform(v,i)))).flat(),grains:Array.from({length:d.repeat},(_,i)=>grains.map(v=>transform(v,i))).flat(),wireRadius:(.012+d.wire*.006)*k,grainRadius:(.035+d.grain*.012)*k}}
function render(raw){const d=normalize(raw),m=metals[d.metal],g=geometry(d),p=([x,y])=>[130+x*97,112+y*97];return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 245" role="img" aria-label="Digital filigran- og granulasjonsstudie"><rect width="260" height="245" rx="9" fill="#eee9df"/><circle cx="130" cy="112" r="101" fill="none" stroke="'+m.dark+'" stroke-width="3"/>'+g.paths.map((v,i)=>'<polyline data-wire="'+i+'" points="'+v.map(q=>p(q).join(',')).join(' ')+'" stroke="'+m.dark+'" stroke-width="'+(g.wireRadius*194)+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/>').join('')+g.grains.map((v,i)=>{const [x,y]=p(v);return '<circle data-grain="'+i+'" cx="'+x+'" cy="'+y+'" r="'+g.grainRadius*97+'" fill="'+m.light+'" stroke="'+m.dark+'" stroke-width=".8"/>'}).join('')+'<text x="130" y="235" text-anchor="middle" font-size="9" font-family="sans-serif" fill="#62594a">Konseptskisse – ikke produksjonsmål</text></svg>'}
const lessons=[
{id:'fil-wire',title:'Filigran',body:'Filigran er dekorativt arbeid med fine metalltråder, ofte formet til spiraler og slyngornamenter.',q:'Hva kjennetegner filigran?',choices:['Dekorative metalltråder','Kun slipte steiner','Malt glass'],answer:0},
{id:'fil-grain',title:'Granulasjon',body:'Granulasjon bruker små metallkuler som dekor på eller sammen med metallflater.',q:'Hvilket element kjennetegner granulasjon?',choices:['Store glassplater','Små metallkuler','Tekstiltråd'],answer:1},
{id:'fil-open',title:'Gjennombrutt dekor',body:'Gjennombrutte mønstre har åpne rom mellom elementene. Åpningene bidrar til uttrykket, men fysiske forbindelser må kontrolleres.',q:'Hva må vurderes for et gjennombrutt smykke?',choices:['Bare fargen','Bare prisen','Forbindelser og styrke'],answer:2},
{id:'fil-spiral',title:'Spiral og slyng',body:'Spiraler og slyng gir rytme gjennom kurver og gjentakelser.',q:'Hva skaper visuell rytme?',choices:['Gjentatte kurver','Tilfeldig masse','Kun materialnavnet'],answer:0},
{id:'fil-scale',title:'Tråddimensjoner',body:'Den digitale trådtykkelsen er relativ. Fysiske dimensjoner må velges etter metall, utforming og belastning.',q:'Hva må bestemmes før fysisk produksjon?',choices:['Bare skjermstørrelse','Fysiske dimensjoner og belastning','Bare logo'],answer:1},
{id:'fil-balance',title:'Balanse i granulasjon',body:'Avstand og størrelse på metallkulene påvirker lesbarheten i motivet.',q:'Hva kan gi et tydeligere mønster?',choices:['Kun høy pris','Tilfeldig temperatur','Bevisst avstand og størrelse'],answer:2},
{id:'fil-heritage',title:'Gullsmedtradisjoner',body:'Filigran og granulasjon finnes i mange historiske gullsmedtradisjoner. Et enkelt motiv er ikke nok til å fastslå opprinnelse.',q:'Hva kreves for sikker historisk attribusjon?',choices:['Kontekst og dokumentasjon','Bare motivets farge','Kun metallets navn'],answer:0},
{id:'fil-check',title:'Fysisk kvalitetskontroll',body:'Digitale modeller dokumenterer en idé, ikke faktiske sammenføyninger. Fysisk arbeid krever faglig veiledning.',q:'Hva kan modellen bekrefte?',choices:['Sikker loddeforbindelse','En visuell komposisjon','Garantert holdbarhet'],answer:1}];
const tasks=[{id:'fil-task1',title:'Dobbel spiral',match:{motif:'spiral',repeat:2}},{id:'fil-task2',title:'Gjennombrutt rutenett',match:{motif:'lattice',wire:3}},{id:'fil-task3',title:'Granulert rosett',match:{motif:'rosette',grain:3}}];
function matches(raw,id){const d=normalize(raw),t=tasks.find(t=>t.id===id);return !!t&&Object.entries(t.match).every(([k,v])=>d[k]===v)}
function passed(raw){return [...new Set(Array.isArray(raw)?raw.filter(id=>[...lessons,...tasks].some(t=>t.id===id)):[])]}
function answer(raw,id,index){const p=passed(raw),q=lessons.find(q=>q.id===id),correct=!!q&&index===q.answer;return{passed:correct?passed([...p,id]):p,correct}}
root.JewelryFiligree={motifs,metals,defaults,normalize,geometry,render,lessons,tasks,matches,passed,answer};
})(globalThis);
