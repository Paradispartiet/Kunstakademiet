'use strict';
(function(root){
const motifs={hammered:'Hamret struktur',stamped:'Preget mønster',repousse:'Repoussé – opphøyd motiv',chased:'Ciselert detalj',brushed:'Børstet struktur',fluted:'Riflet form'};
const metals={gold:{name:'Gullfarget',light:'#efd38c',dark:'#96672c'},silver:{name:'Sølvfarget',light:'#e5eaed',dark:'#7b858e'},rose:{name:'Roségullfarget',light:'#f1c2b2',dark:'#ad6c59'}};
const defaults={motif:'hammered',metal:'gold',frequency:3,amplitude:2,curvature:2,rotation:0};
const clamp=(v,lo,hi,f)=>v!==null&&v!==''&&Number.isFinite(Number(v))?Math.min(hi,Math.max(lo,Number(v))):f;
function normalize(raw){const x=raw&&typeof raw==='object'?raw:{};return{motif:Object.hasOwn(motifs,x.motif)?x.motif:defaults.motif,metal:Object.hasOwn(metals,x.metal)?x.metal:defaults.metal,frequency:Math.round(clamp(x.frequency,1,4,3)),amplitude:Math.round(clamp(x.amplitude,1,4,2)),curvature:Math.round(clamp(x.curvature,1,4,2)),rotation:clamp(x.rotation,-180,180,0)}}
function height(raw,x,y){const d=normalize(raw),a=d.rotation*Math.PI/180,u=x*Math.cos(a)+y*Math.sin(a),v=-x*Math.sin(a)+y*Math.cos(a),f=d.frequency*Math.PI,r=Math.hypot(u,v),base=(d.curvature-1)*.045*(1-Math.min(1,r*r)),wave=Math.cos(f*u)*Math.cos(f*v);let z=0;
 if(d.motif==='hammered')z=-.5*Math.pow(wave,2);
 if(d.motif==='stamped')z=-Math.pow(Math.max(0,wave),4);
 if(d.motif==='repousse')z=Math.exp(-4*r*r)*(.55+.45*Math.cos(6*Math.atan2(v,u))*Math.min(1,r*3));
 if(d.motif==='chased')z=-Math.exp(-40*Math.pow(r-.55-.08*Math.cos(6*Math.atan2(v,u)),2));
 if(d.motif==='brushed')z=.13*Math.sin(f*3*u);
 if(d.motif==='fluted')z=.65*Math.cos(f*u);
 return base+d.amplitude*.045*z;
}
function geometry(raw){const d=normalize(raw),n=16,vertices=Array.from({length:n+1},(_,j)=>Array.from({length:n+1},(_,i)=>{const x=-1+2*i/n,y=-1+2*j/n;return[x,y,height(d,x,y)]})),faces=[];for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=vertices[j][i],b=vertices[j][i+1],c=vertices[j+1][i+1],e=vertices[j+1][i];faces.push([a,b,c],[a,c,e])}return{faces,edge:[...vertices[0],...vertices.slice(1).map(row=>row[n]),...vertices[n].slice(0,n).reverse(),...vertices.slice(1,n).reverse().map(row=>row[0])]}}
function shade(raw,face){const d=normalize(raw),m=metals[d.metal],dx=(face[1][2]-face[0][2])/(face[1][0]-face[0][0]||.125),dy=(face[2][2]-face[0][2])/(face[2][1]-face[0][1]||.125),t=Math.max(0,Math.min(1,.58+.42*(dy-dx)));return '#'+[1,3,5].map(i=>Math.round(parseInt(m.dark.slice(i,i+2),16)*(1-t)+parseInt(m.light.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('')}
function render(raw){const d=normalize(raw),g=geometry(d);return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 245" role="img" aria-label="Digital metallformingsstudie"><rect width="260" height="245" rx="9" fill="#eee9df"/>'+g.faces.map((face,i)=>'<polygon data-form-face="'+i+'" points="'+face.map(([x,y])=>(130+x*98)+','+(112+y*98)).join(' ')+'" fill="'+shade(d,face)+'" stroke="'+shade(d,face)+'" stroke-width=".4"/>').join('')+'<rect x="32" y="14" width="196" height="196" fill="none" stroke="'+metals[d.metal].dark+'" stroke-width="2"/><text x="130" y="235" text-anchor="middle" font-size="9" font-family="sans-serif" fill="#62594a">Konseptskisse – ikke fysisk forming</text></svg>'}
const lessons=[
{id:'form-hammer',title:'Hamring',body:'Hamring kan endre metallform og overflate. Resultatet avhenger av metall, verktøy og støtte.',q:'Hva kan hamring påvirke?',choices:['Form og overflate','Bare fargen på steinen','Bare produktnavnet'],answer:0},
{id:'form-stamp',title:'Pregning',body:'Pregning overfører en form eller et motiv til metalloverflaten gjennom trykk.',q:'Hva kjennetegner pregning?',choices:['Malt glass','Et avtrykk i metallet','Sliping av en edelstein'],answer:1},
{id:'form-repousse',title:'Repoussé',body:'Repoussé former en opphøyd dekor ved å bearbeide metallet fra baksiden.',q:'Fra hvilken side formes relieffet tradisjonelt ved repoussé?',choices:['Kun kanten','Fra forsiden','Fra baksiden'],answer:2},
{id:'form-chased',title:'Ciselering',body:'Ciselering bearbeider detaljer fra forsiden og kan brukes sammen med repoussé.',q:'Hva er et formål med ciselering?',choices:['Fremheve detaljer fra forsiden','Bestemme edelsteinens opprinnelse','Måle karat'],answer:0},
{id:'form-texture',title:'Overflatestruktur',body:'Gjentatte merker, riller og retningsbestemte strukturer endrer hvordan lys reflekteres.',q:'Hva påvirker metalloverflatens visuelle uttrykk?',choices:['Kun salgspris','Struktur og lys','Kun smykkets navn'],answer:1},
{id:'form-hardening',title:'Arbeidsherding',body:'Plastisk deformasjon kan gjøre metallet hardere og mindre formbart. Metalltype og tidligere bearbeiding har betydning.',q:'Hva kan skje med metall ved plastisk deformasjon?',choices:['Det blir alltid glass','Det får alltid lavere masse','Det kan arbeidsherdes'],answer:2},
{id:'form-shape',title:'Form og tykkelse',body:'Utforming av metall krever vurdering av tykkelse, belastning og støtte. Skissen viser bare relativ geometri.',q:'Hva må vurderes ved fysisk forming?',choices:['Tykkelse og belastning','Kun skjermfarge','Bare motivets navn'],answer:0},
{id:'form-check',title:'Kontroll og håndverk',body:'Sjekk fysisk form, kanter og integritet med faglig veiledning. En digital simulering er ikke en verksteds- eller sikkerhetsgodkjenning.',q:'Hva dokumenterer den digitale modellen?',choices:['Godkjent fysisk metallstyrke','En konseptuell form','Sikker verkstedsutførelse'],answer:1}];
const tasks=[{id:'form-task1',title:'Hamret metallflate',match:{motif:'hammered',frequency:3,amplitude:3}},{id:'form-task2',title:'Opphøyd repoussé-motiv',match:{motif:'repousse',amplitude:4}},{id:'form-task3',title:'Riflet metallflate',match:{motif:'fluted',frequency:4,curvature:3}}];
function matches(raw,id){const d=normalize(raw),t=tasks.find(t=>t.id===id);return !!t&&Object.entries(t.match).every(([k,v])=>d[k]===v)}
function passed(raw){return [...new Set(Array.isArray(raw)?raw.filter(id=>[...lessons,...tasks].some(t=>t.id===id)):[])]}
function answer(raw,id,index){const p=passed(raw),q=lessons.find(q=>q.id===id),correct=!!q&&index===q.answer;return{passed:correct?passed([...p,id]):p,correct}}
root.JewelryForming={motifs,metals,defaults,normalize,height,geometry,shade,render,lessons,tasks,matches,passed,answer};
})(globalThis);
