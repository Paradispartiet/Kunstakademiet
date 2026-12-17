'use strict';
(function(root){
const tools={"plan":["Skisse og mål","Fastsett form, mål og bruksområde før materialet bearbeides."],"safety":["Sikkerhetskontroll","Kontroller opplæring, arbeidsplass og verneutstyr før praktisk arbeid."],"measure":["Skyvelære og linjal","Kontroller dimensjoner mot skissen."],"mark":["Risseverktøy","Overfør konturen til materialet."],"saw":["Gullsmedsag","Skjær ut den markerte konturen i et egnet, veiledet verksted."],"file":["Fil","Jevn kontur og fjern grader."],"mandrel":["Ringdor og formverktøy","Form ringen og kontroller passformen."],"pliers":["Smykketang","Form og håndter små metallkomponenter."],"join":["Sammenføyning","Velg faglig egnet sammenføyning; varme og kjemikalier krever praktisk opplæring."],"setting":["Innfatningsverktøy","Tilpass steinfestet og kontroller at steinen sitter sikkert."],"finish":["Overflateverktøy","Tilpass finish til materialet, steinen og ønsket uttrykk."],"inspect":["Lupe og sluttkontroll","Kontroller skarpe kanter, forbindelser, steinfeste og funksjon."],"beads":["Perler og tråd","Velg kompatible perler og tråd etter størrelse, vekt og bruk."],"clasp":["Lås og forbindelser","Kontroller at låsen passer konstruksjonen og holder sikkert."]};
const projects=[{"id":"silver-band","title":"En enkel sølvring","type":"ring","desc":"Fra sølvemne til ferdig ring. Lær hva hvert verktøy brukes til.","steps":["plan","safety","measure","mark","saw","file","mandrel","join","finish","inspect"]},{"id":"silver-pendant","title":"Et utskåret sølvanheng","type":"pendant","desc":"Fremstill et anheng av metallplate med en sikker kjedeforbindelse.","steps":["plan","safety","measure","mark","saw","file","join","finish","inspect"]},{"id":"beaded-bracelet","title":"Et perlearmbånd","type":"bead","desc":"Velg perler og tråd, tilpass lengde og kontroller låsen.","steps":["plan","safety","beads","measure","clasp","inspect"]},{"id":"bezel-pendant","title":"Anheng med sarginnfatning","type":"gem","desc":"Et pedagogisk eksempel på produksjonsrekkefølge med steininnfatning. Virkelige prosesser kan variere.","steps":["plan","safety","measure","mark","saw","file","pliers","join","finish","setting","inspect"]},{"id":"earring-pair","title":"Et par øredobber","type":"earrings","desc":"Lag to samsvarende former og kontroller oppheng og kanter.","steps":["plan","safety","measure","mark","saw","file","pliers","join","finish","inspect"]}];
function normalize(raw){const out={};for(const p of projects){const n=raw&&Object.prototype.hasOwnProperty.call(raw,p.id)?raw[p.id]:0;out[p.id]=Number.isInteger(n)?Math.min(p.steps.length,Math.max(0,n)):0}return out}
function optionsFor(id,index){const p=projects.find(p=>p.id===id);if(!p||!Number.isInteger(index)||index<0||index>=p.steps.length)return[];const correct=p.steps[index];const alternatives=Object.keys(tools).filter(k=>k!==correct);const a=alternatives[(index*3+projects.indexOf(p))%alternatives.length];const b=alternatives.filter(k=>k!==a)[(index*5+2)% (alternatives.length-1)];const opts=[a,b];opts.splice((index+projects.indexOf(p))%3,0,correct);return opts}
function advance(raw,id,choice){const progress=normalize(raw),p=projects.find(p=>p.id===id);if(!p)return {progress,status:'unknown'};const index=progress[id];if(index===p.steps.length)return{progress,status:'complete'};if(choice!==p.steps[index])return{progress,status:'retry'};progress[id]++;return{progress,status:progress[id]===p.steps.length?'finished':'correct'}}
// Each stage reflects completed operations. Keep the intended form visible as a reference.
function illustration(p,index){
 const completed=p.steps.slice(0,index);
 const has=key=>completed.includes(key),done=index===p.steps.length;
 const metal='url(#work-metal)',gold='#efce91';
 function form(target){
  const solid=target?'none':metal,stroke=target?gold:'#e2edeb';
  const at=key=>target||has(key);
  const oval=(x,y,rx,ry,fill='none',width=1.4,line=stroke)=>
   `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" stroke="${line}" stroke-width="${width}" fill="${fill}"/>`;
  const path=(d,fill='none',width=1.4)=>`<path d="${d}" stroke="${stroke}" fill="${fill}" stroke-width="${width}"/>`;
  if(p.type==='bead'){
   const strung=at('beads');
   let art=strung?oval(0,0,47,41):'';
   for(let n=0;n<16;n++){
    if(n===12&&at('clasp'))continue;
    const a=n*Math.PI/8;
    const x=strung?47*Math.cos(a):25*(n%4)-38;
    const y=strung?41*Math.sin(a):22*Math.floor(n/4)-33;
    art+=oval(x,y,7.6,7.6,target?'none':'url(#work-pearl)',.9);
   }
   return art+(at('clasp')?path('M-10 -41h4m12 0h4')+oval(0,-41,6,4,solid):'');
  }
  if(!at('saw')){
   return path('M-55 -19 22 -42 55 14 -22 37Z',metal)+
    path('M-55 -19v6l33 56 77-23v-6L-22 37Z','#738e91',1)+
    (at('mark')?'<g stroke-dasharray="3 2">'+path('M-46 -11 24 -32M-40 -2 30 -23')+'</g>':'');
  }
  if(p.type==='ring'){
   if(!at('mandrel'))return path('M-57 10 50 -23 57 -10 -50 23Z',metal)+path('M-50 23v4L57 -6v-4Z','#839892',1);
   return '<g transform="rotate(-25)">'+path('M-50 -9v18a50 34 0 0 0 100 0V-9a50 34 0 0 1-100 0Z',solid)+
    path('M-44 0a44 30 0 0 1 88 0v10a44 27 0 0 0-88 0Z',solid)+oval(0,-9,50,34)+oval(0,-9,44,29)+
    (at('join')?'':path('M-2 25v18M2 25v18'))+'</g>';
  }
  if(p.type==='earrings'){
   return [-30,30].map(x=>`<g transform="translate(${x} 8)">`+
    (at('join')?path('M0 -25c-18 -30 20 -38 8 -12', 'none',2)+oval(0,-25,4,4,solid):'')+
    path('M0 -21Q-39 27 0 33Q39 27 0 -21Z',solid)+path('M0 -10Q-24 23 0 26Q24 23 0 -10Z')+'</g>').join('');
  }
  return (at('join')?oval(0,-41,8,10,solid)+oval(0,-41,5,7):'')+
    path('M0 -34C-95 68 95 68 0 -34Z',solid)+
    (p.type==='gem'&&at('pliers')?oval(0,13,19,22,'none',3,gold):'')+
    (p.type==='gem'&&at('setting')?oval(0,13,16,19,target?'none':'#116858')+path('M0 -6 15 13 0 32 -15 13ZM-15 13h30', 'none',.9):'');
 }
 const stage=done?'Fullført':has('saw')||has('beads')?'Under arbeid':'Materiale';
 return `<svg viewBox="0 0 340 208" role="img" aria-label="${p.title}. ${stage} til venstre og planlagt form til høyre." data-work-sketch="${p.id}">
 <defs>
 <linearGradient id="work-metal" x2="1" y2=".4"><stop stop-color="#819593"/><stop offset=".34" stop-color="#fffff8"/><stop offset=".64" stop-color="#99b0b4"/><stop offset=".89" stop-color="#f6f6ea"/><stop offset="1" stop-color="#b5b7ae"/></linearGradient>
 <radialGradient id="work-pearl" cx=".3" cy=".3" r=".74"><stop stop-color="white"/><stop offset=".5" stop-color="#f3e4c8"/><stop offset="1" stop-color="#997960"/></radialGradient>
 <pattern id="work-grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 16V0H16" fill="none" stroke="#9dd4c5" opacity=".14"/></pattern>
 </defs>
 <rect width="340" height="208" fill="url(#work-grid)"/>
 <path d="M12 26V12H26M314 12H328V26M12 182V196H26M314 196H328V182M158 91h24l-6-6m6 6-6 6" stroke="#c7a873" fill="none"/>
 <g transform="translate(84 91)">${form(false)}</g>
 <g transform="translate(256 91)">${form(true)}</g>
 <g text-anchor="middle" font-size="13" font-family="system-ui,sans-serif"><text x="84" y="172" fill="#f7faf6">${stage}</text><text x="256" y="172" fill="#efce91">Planlagt form</text></g></svg>`;
}
// Fictional educational specifications; not physical acceptance criteria.
const qualityCases=[
  {
    "id": "silver-band",
    "title": "Kontroll av ring",
    "questions": [
      {
        "q": "Øvingsordren angir innvendig diameter 18,0–18,2 mm. Målingen viser 18,3 mm. Hva er riktig vurdering?",
        "choices": [
          "Innenfor toleransen",
          "0,1 mm over øvre grense",
          "0,3 mm under nedre grense"
        ],
        "answer": 1,
        "why": "18,3 − 18,2 = 0,1 mm. Avviket må vurderes før videre arbeid."
      },
      {
        "q": "Lupen viser en synlig åpning i forbindelsen. Hva gjør du?",
        "choices": [
          "Registrerer avviket og holder ringen tilbake for faglig vurdering",
          "Godkjenner ringen fordi diameteren er kjent",
          "Skjuler åpningen med finish"
        ],
        "answer": 0,
        "why": "Dimensjonskontroll erstatter ikke kontroll av forbindelsen."
      },
      {
        "q": "En ny måling er innenfor toleransen, men én kant er skarp. Hva er riktig beslutning?",
        "choices": [
          "Godkjenn fordi målet stemmer",
          "Øk toleransen",
          "Hold tilbake til kanten er faglig vurdert og kontrollert på nytt"
        ],
        "answer": 2,
        "why": "Alle relevante kvalitetskrav må være oppfylt."
      }
    ]
  },
  {
    "id": "silver-pendant",
    "title": "Kontroll av anheng",
    "questions": [
      {
        "q": "Øvingsskissen angir bredde 24 ± 0,2 mm. Målt bredde er 23,7 mm. Hva viser målingen?",
        "choices": [
          "0,1 mm under nedre grense",
          "Innenfor toleransen",
          "0,3 mm over øvre grense"
        ],
        "answer": 0,
        "why": "Nedre grense er 23,8 mm. Målingen ligger 0,1 mm under."
      },
      {
        "q": "Anhenget vipper tydelig når det henger fritt i den digitale modellen. Hva bør undersøkes?",
        "choices": [
          "Bare metallfargen",
          "Opphengets plassering og massefordelingen",
          "Bare salgsprisen"
        ],
        "answer": 1,
        "why": "Oppheng og tyngdepunkt påvirker orienteringen i modellen."
      },
      {
        "q": "Mål og balanse er tilfredsstillende, men opphengets forbindelse er ikke kontrollert. Hva velger du?",
        "choices": [
          "Ferdigmelding",
          "Registrer kontrollen som bestått uten måling",
          "Hold tilbake inntil forbindelsen er kontrollert"
        ],
        "answer": 2,
        "why": "En manglende kontroll er ikke en bestått kontroll."
      }
    ]
  },
  {
    "id": "beaded-bracelet",
    "title": "Kontroll av perlearmbånd",
    "questions": [
      {
        "q": "En idealisert rad har 20 perler med lengde 8 mm hver og en lås som bidrar med 15 mm. Hva er beregnet total lengde uten mellomrom?",
        "choices": [
          "160 mm",
          "175 mm",
          "195 mm"
        ],
        "answer": 1,
        "why": "20 × 8 + 15 = 175 mm. Virkelig brukslengde må måles separat."
      },
      {
        "q": "En perle har et synlig skarpt hullparti. Hva er riktig vurdering?",
        "choices": [
          "Undersøk risiko for slitasje på tråden før bruk",
          "Ignorer fordi perlen er dekorativ",
          "Godkjenn bare på grunn av fargen"
        ],
        "answer": 0,
        "why": "Kontaktpunkter kan påvirke trådens holdbarhet."
      },
      {
        "q": "Låsen er ikke kontrollert i den ferdige konstruksjonen. Hva mangler?",
        "choices": [
          "En ny fargepalett",
          "Et produktnavn",
          "Funksjonskontroll av lås og forbindelser"
        ],
        "answer": 2,
        "why": "En korrekt lengde alene dokumenterer ikke låsens funksjon."
      }
    ]
  },
  {
    "id": "bezel-pendant",
    "title": "Kontroll av steininnfatning",
    "questions": [
      {
        "q": "I en idealisert modell er minste åpning 6,10 mm og største del 6,25 mm. Hva er beregnet klaring?",
        "choices": [
          "0,15 mm",
          "−0,15 mm",
          "6,175 mm"
        ],
        "answer": 1,
        "why": "6,10 − 6,25 = −0,15 mm, en dimensjonskonflikt i modellen."
      },
      {
        "q": "Steinen beveger seg ved kontroll. Hva er riktig beslutning?",
        "choices": [
          "Hold tilbake og få innfatningen faglig vurdert",
          "Godkjenn fordi steinen ser blank ut",
          "Anta at bevegelsen er uten betydning"
        ],
        "answer": 0,
        "why": "Bevegelse kan tyde på mangelfull sikring. En fysisk fagperson må vurdere innfatningen."
      },
      {
        "q": "En stein har ukjent behandling og tåleevne. Hva bør skje før valg av finish?",
        "choices": [
          "Velg prosess ut fra fargen",
          "Bruk samme behandling på alle steiner",
          "Avklar materialet og kompatibel metode med fagperson"
        ],
        "answer": 2,
        "why": "Materiale og behandling kan påvirke hvilke prosesser som er egnede."
      }
    ]
  },
  {
    "id": "earring-pair",
    "title": "Kontroll av øredobbpar",
    "questions": [
      {
        "q": "To øredobber veier 3,2 g og 3,5 g. Øvingskravet tillater høyst 0,2 g forskjell. Hva viser kontrollen?",
        "choices": [
          "0,1 g forskjell",
          "0,3 g forskjell; utenfor kravet",
          "Begge har samme masse"
        ],
        "answer": 1,
        "why": "3,5 − 3,2 = 0,3 g, altså over øvingskravet."
      },
      {
        "q": "Formene samsvarer, men ett oppheng er ikke kontrollert. Hva gjør du?",
        "choices": [
          "Kontroller begge oppheng før ferdigmelding",
          "Godkjenn paret fordi formene er like",
          "Registrer begge som kontrollert"
        ],
        "answer": 0,
        "why": "Hver enkelt del må ha dokumentert funksjonskontroll."
      },
      {
        "q": "Et avvik er rettet. Hva er neste kontrollbeslutning?",
        "choices": [
          "Slett alle registrerte avvik",
          "Godkjenn uten ny kontroll",
          "Registrer rettelsen og gjenta relevant kontroll"
        ],
        "answer": 2,
        "why": "En rettelse må verifiseres før avviket kan lukkes."
      }
    ]
  }
];
// Front views for the five simulated inspection orders. Only local drawing
// constants enter SVG markup. Measurements describe the scenario, not SVG units.
function qualityDrawing(id){
 const silver='url(#qc-metal)',gold='#efd094',ink='#19342f';
 const path=(d,stroke=gold,width=1,fill='none')=>`<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}"/>`;
 const circle=(x,y,r,fill,stroke='none',width=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
 const label=(x,y,value)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#ffe2a6" font-family="system-ui,sans-serif" font-size="17" font-weight="600">${value}</text>`;
 const span=(x1,x2,y)=>path(`M${x1} ${y}H${x2}`,gold,1.3)+path(`M${x1} ${y}l8 -3v6z M${x2} ${y}l-8 -3v6z`,gold,1,gold);
 const axis=(x,y,r)=>`<g stroke-dasharray="9 4 2 4" opacity=".48">${path(`M${x-r} ${y}h${2*r}M${x} ${y-r}v${2*r}`,'#bddbd2')}</g>`;
 const rim=(x,y,r,w)=>circle(x,y,r,silver,'#f7edd5')+circle(x,y,r-3,'none','#657c78',.8)+circle(x,y,r-w,ink,'#fffbea',1.4);
 let alt,art;
 switch(id){
  case 'silver-band':
   alt='Sølvring sett ovenfra. Innvendig diameter er målt til 18,3 mm. Kravet er 18,0–18,2 mm.';
   art=rim(180,92,75,16)+axis(180,92,87)+span(121,239,92)+label(180,81,'18,3 mm')+
    path('M127 39l12 12M129 37l12 12',ink,1.4);
   break;
  case 'silver-pendant':
   alt='Anheng sett forfra. Bredden er målt til 23,7 mm på det bredeste punktet. Kravet er 24 ± 0,2 mm.';
   art=rim(180,26,16,5)+path('M180 35C165 35 112 63 112 88Q112 113 180 130Q248 113 248 88C248 63 195 35 180 35Z','#fffbea',1.3,silver)+
    path('M180 49Q130 76 130 88Q130 100 180 116Q230 100 230 88Q230 76 180 49Z','#516c64',1,ink)+
    path('M180 41V122M125 89Q168 92 180 53Q192 92 235 89',silver,4)+
    path('M112 88V149M248 88V149')+span(112,248,143)+label(180,166,'23,7 mm');
   break;
  case 'beaded-bracelet': {
   alt='Utstrakt armbånd med 20 perler på 8 mm hver og en lås på 15 mm. Modellen ser bort fra mellomrom.';
   const beads=Array.from({length:20},(_,i)=>circle(33+14*i,92,7,'url(#qc-pearl)','#fff1ca',.6)).join('');
   art=path('M18 92H338',gold,2)+beads+path('M307 84H322Q337 92 322 100H307Z','#fff4cc',1,silver)+
    path('M312 87V97M316 87V97',ink,1.2)+path('M26 80V56M306 80V56')+span(26,306,62)+label(166,48,'20 × 8 mm')+
    path('M319 102V131H274')+circle(319,104,2.5,gold)+label(212,137,'Lås 15 mm');
   break;
  }
  case 'bezel-pendant': {
   alt='Sarg til venstre med minste åpning 6,10 mm. Stein til høyre med største bredde 6,25 mm.';
   const facets=Array.from({length:12},(_,i)=>`<g transform="rotate(${i*30} 260 81)">`+
    path('M260 30L285.5 36.83L267 54L253 54Z','#a2e0ce',.65,i%2?'#17877d':'#105955')+
    path('M260 30L253 54L240.3 61.3Z','#b1dbc9',.6,i%3?'#69b6a0':'#cef0d7')+'</g>').join('');
   art=rim(100,81,61,11.2)+axis(100,81,73)+circle(260,81,51,'#20675e','#f5dfae',1.5)+facets+
    path('M253 54H267L279.7 61.3L287 74V88L279.7 100.7L267 108H253L240.3 100.7L233 88V74L240.3 61.3Z','#c8eedb',1,'url(#qc-stone)')+
    span(50.2,149.8,81)+label(100,71,'6,10 mm')+path('M209 81V148M311 81V148')+span(209,311,143)+
    label(100,169,'Sarg')+label(260,169,'Stein · 6,25 mm');
   break;
  }
  case 'earring-pair': {
   alt='To øredobber med lik form. Den venstre veier 3,2 g og den høyre 3,5 g. Tillatt forskjell er høyst 0,2 g.';
   const drop=(x,mass)=>`<g transform="translate(${x} 0)">`+
    path('M-18 48C-26 3 16 3 12 31Q11 39 0 48',silver,3)+circle(0,48,6,'none',gold,2)+
    path('M0 54C-12 70 -32 84 -32 103A32 32 0 0 0 32 103C32 84 12 70 0 54Z','#fff6d8',1.4,silver)+
    path('M0 67C-9 82 -23 88 -23 103A23 23 0 0 0 23 103C23 88 9 82 0 67Z',ink,1,'url(#qc-stone)')+
    path('M0 67L-13 104L0 126L13 104ZM-23 103H23','#93cab9',1)+label(0,162,mass)+'</g>';
   art=drop(106,'3,2 g')+drop(254,'3,5 g');
   break;
  }
  default:return null;
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 184" role="img" aria-label="${alt}" data-quality-drawing="${id}">
 <defs>
 <pattern id="qc-grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 18V0H18" stroke="#a9d8c8" opacity=".15" fill="none"/></pattern>
 <linearGradient id="qc-metal" x2="1" y2=".65"><stop stop-color="#fff9e9"/><stop offset=".26" stop-color="#93aaa7"/><stop offset=".48" stop-color="#fffff6"/><stop offset=".75" stop-color="#819593"/><stop offset=".97" stop-color="#f1ead4"/></linearGradient>
 <linearGradient id="qc-stone" x2=".72" y2="1"><stop stop-color="#58bfa8"/><stop offset=".45" stop-color="#167265"/><stop offset="1" stop-color="#063938"/></linearGradient>
 <radialGradient id="qc-pearl" cx=".33" cy=".3" r=".74"><stop stop-color="white"/><stop offset=".44" stop-color="#f4e3c5"/><stop offset="1" stop-color="#997960"/></radialGradient>
 </defs>
 <rect width="360" height="184" fill="${ink}"/><rect width="360" height="184" fill="url(#qc-grid)"/>
 ${path('M10 25V10H25M335 10H350V25M10 159V174H25M335 174H350V159','#a48e61')}
 ${art}</svg>`;
}
// Clamp integer steps at contact. Ring and pendant use tenths of a
// millimetre, the two magnified views of the setting use hundredths.
function caliperSpec(id){
 if(id==='bezel-opening')return {inside:true,start:510,stop:610,part:'innsiden av sargen',fine:true};
 if(id==='bezel-stone')return {inside:false,start:725,stop:625,part:'steinens ytterkanter',fine:true};
 if(id==='silver-band')return {inside:true,start:100,stop:183,part:'ringens innside'};
 if(id==='silver-pendant')return {inside:false,start:320,stop:237,part:'anhengets ytterkanter'};
 return null;
}
function caliperReading(id,steps){
 const spec=caliperSpec(id);
 if(!spec||!Number.isInteger(steps))return null;
 const low=Math.min(spec.start,spec.stop),high=Math.max(spec.start,spec.stop);
 const opening=Math.min(high,Math.max(low,steps));
 return {opening,contact:opening===spec.stop,mm:(opening/(spec.fine?100:10)).toFixed(spec.fine?2:1).replace('.',',')+' mm'};
}
function jawOffset(id,steps){
 const spec=caliperSpec(id);
 return spec?.fine?steps/5:steps*0.7;
}
function caliperDiagram(id){
 const spec=caliperSpec(id);
 if(!spec)return '';
 const {inside,start,stop}=spec;
 // The workpiece and jaw travel share a scale within each view.
 const x=inside?98:(spec.fine?96:48), r=jawOffset(id,stop)/2, cx=x+r;
 const sample=inside?
  `<circle cx="${cx}" cy="85" r="${r+7}" fill="none" stroke="#e0e2d9" stroke-width="14"/>
   <circle cx="${cx}" cy="85" r="${r+12}" fill="none" stroke="#92a59f"/>`:
  spec.fine?
  `<g transform="translate(${cx} 114)">
    <circle r="${r}" fill="#126359" stroke="#e6d8ad"/>
    ${Array.from({length:12},(_,i)=>'<path transform="rotate('+i*30+')" d="M0 -62.5L31.25 -54.13L8 -33L-8 -33Z" stroke="#b8e9cc" fill="'+(i%2?'#268e7e':'#61ae97')+'"/>').join('')}
    <circle r="33" fill="#0e5b52" stroke="#bee4cc"/>
   </g>`:
  `<g transform="translate(${cx} 145) scale(${r/68})">
   <circle cy="-62" r="10" fill="none" stroke="#ebeee5" stroke-width="5"/>
   <path d="M0 -54C-15 -54 -68 -25 -68 0Q-68 25 0 42Q68 25 68 0C68 -25 15 -54 0 -54Z M0 -39Q-50 -12 -50 0Q-50 12 0 28Q50 12 50 0Q50 -12 0 -39Z" fill-rule="evenodd" fill="#d7e1db"/>
   <path d="M0 -45V30M-55 0Q-12 4 0 -35Q12 4 55 0" stroke="#d7e1db" stroke-width="4" fill="none"/></g>`;
 const jaw=inside?'M0 0H10L16 40V95H0Z':(spec.fine?'M0 0H-8L-16 -35V-92H0Z':'M0 0H-8L-16 -35V-126H0Z');
 const y=inside?85:(spec.fine?114:145),rail=inside?176:26;
 const jawAt=(offset,sign)=>`<path d="${jaw}" transform="translate(${offset} ${y}) scale(${sign} 1)" fill="#dcae62" stroke="#735734" stroke-width="1.2"/><path d="M${offset} ${y}v${inside?15:-15}" stroke="#fff6ce" stroke-width="3"/>`;
 return `<svg viewBox="0 0 340 214" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect width="340" height="214" rx="10" fill="#19342f"/>
  <path d="M15 ${y}H325" stroke="#8eb2a8" stroke-dasharray="6 5"/>
  ${sample}
  <rect x="16" y="${rail-9}" width="308" height="18" fill="#c8d3cd" rx="3"/>
  ${jawAt(x,1)}
  <g data-moving-jaw="" transform="translate(${jawOffset(id,start)} 0)">
   ${jawAt(x,-1)}
   <rect x="${x-23}" y="${rail-16}" width="46" height="32" rx="5" fill="#e3bb79" stroke="#725a34"/>
   <path d="M${x-9} ${rail-8}v16m6 -16v16m6 -16v16m6 -16v16" stroke="#8d703c" stroke-width="2"/>
  </g>
 </svg>`;
}
// Only completed submissions contribute to the device-local record. Never
// persist answer selections or treat a practice score as a qualification.
function normalizeQuality(raw){
 const clean={};
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return clean;
 for(const {id,questions} of qualityCases){
  if(!Object.hasOwn(raw,id))continue;
  const item=raw[id];
  if(!item||typeof item!=='object'||Array.isArray(item))continue;
  const {attempts,best,last}=item;
  if(!Number.isSafeInteger(attempts)||attempts<1)continue;
  if(!Number.isInteger(best)||best<0||best>questions.length)continue;
  if(!Number.isInteger(last)||last<0||last>best||(attempts===1&&last!==best))continue;
  clean[id]={attempts,best,last};
 }
 return clean;
}
function recordQuality(raw,id,result){
 const next=normalizeQuality(raw),exercise=qualityCases.find(c=>c.id===id);
 if(!exercise||!['passed','retry'].includes(result?.status))return next;
 const last=result.score,total=exercise.questions.length;
 if(result.total!==total||!Number.isInteger(last)||last<0||last>total||(result.status==='passed')!==(last===total))return next;
 const prior=next[id];
 next[id]={attempts:Math.min(Number.MAX_SAFE_INTEGER,(prior?.attempts??0)+1),best:Math.max(prior?.best??0,last),last};
 return next;
}
// Mass in tenths of a gram. The tray is part of the gross reading.
// Only a zeroed, empty tray can be used for the two independent weighings.
function weigh(previous,action){
 const masses={empty:0,left:32,right:35},tray=12;
 const state={side:'empty',zeroed:false,left:null,right:null,...previous};
 if(action==='reset')return weigh(null,'empty');
 if(action==='tare'&&state.side==='empty')state.zeroed=true;
 if(Object.hasOwn(masses,action))state.side=action;
 const mass=masses[state.side]+(state.zeroed?0:tray);
 if(state.zeroed&&state.side!=='empty')state[state.side]=mass;
 return {side:state.side,zeroed:state.zeroed,left:state.left,right:state.right,mass};
}
function scaleDrawing(side){
 const drop=side==='left'||side==='right'?
  '<g transform="translate(170 70) rotate('+(side==='left'?-24:24)+')">'+
  '<path d="M-12 -24C-15 -51 15 -49 9 -31Q8 -27 0 -22" stroke="#f7e0ae" stroke-width="3" fill="none"/>'+
  '<circle cy="-20" r="4" stroke="#f8d697" stroke-width="2" fill="none"/>'+
  '<path d="M0 -16C-11 -2 -23 7 -23 20A23 23 0 0 0 23 20C23 7 11 -2 0 -16Z" fill="#14766a" stroke="#fff4cb" stroke-width="5"/>'+
  '<path d="M0 -12L-12 18L0 39L12 18Z M-20 18H20" fill="#379d85" stroke="#ade9d6"/></g>':'';
 return '<svg viewBox="0 0 340 144" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+
  '<defs><linearGradient id="weigh-metal" x2="1" y2=".4"><stop stop-color="#829791"/><stop offset=".42" stop-color="#faf7e8"/><stop offset=".95" stop-color="#93a6a2"/></linearGradient></defs>'+
  '<rect x="25" y="24" width="290" height="112" fill="#0e2724" stroke="#83978c" rx="22"/>'+
  '<ellipse cx="170" cy="77" rx="119" ry="57" fill="#72817c"/>'+
  '<ellipse cx="170" cy="71" rx="119" ry="57" fill="url(#weigh-metal)" stroke="#f3ecd6"/>'+
  '<ellipse cx="170" cy="71" rx="105" ry="47" fill="none" stroke="#647c74"/>'+drop+'</svg>';
}
function qualityDossier(records){
 const clean=normalizeQuality(records);
 const orders=qualityCases.map((item,index)=>{
  const r=clean[item.id];
  return {id:item.id,code:'QC-'+String(index+1).padStart(2,'0'),title:item.title,
   total:item.questions.length,attempts:r?.attempts??0,best:r?.best??null,last:r?.last??null,
   passed:r?.best===item.questions.length};
 });
 return {orders,passed:orders.filter(o=>o.passed).length,total:orders.length,practiceOnly:true};
}
function gradeQuality(id,answers){
 const exercise=qualityCases.find(c=>c.id===id);
 if(!exercise)return {status:'unknown'};
 if(!Array.isArray(answers)||answers.length!==exercise.questions.length||Array.from(answers).some((a,i)=>!Number.isInteger(a)||a<0||a>=exercise.questions[i].choices.length))return {status:'incomplete'};
 const results=exercise.questions.map((q,i)=>({correct:answers[i]===q.answer,why:q.why}));
 const score=results.filter(r=>r.correct).length;
 return {status:score===results.length?'passed':'retry',score,total:results.length,results};
}
const api={tools,projects,normalize,optionsFor,advance,illustration,qualityCases,qualityDrawing,gradeQuality,normalizeQuality,recordQuality,qualityDossier,weigh,scaleDrawing,jawOffset,caliperSpec,caliperReading,caliperDiagram};root.BenchModel=api;
})(typeof globalThis!=='undefined'?globalThis:this);
