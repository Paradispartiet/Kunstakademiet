'use strict';
(function(root){
const tools={"plan":["Skisse og mål","Fastsett form, mål og bruksområde før materialet bearbeides."],"safety":["Sikkerhetskontroll","Kontroller opplæring, arbeidsplass og verneutstyr før praktisk arbeid."],"measure":["Skyvelære og linjal","Kontroller dimensjoner mot skissen."],"mark":["Risseverktøy","Overfør konturen til materialet."],"saw":["Gullsmedsag","Skjær ut den markerte konturen i et egnet, veiledet verksted."],"file":["Fil","Jevn kontur og fjern grader."],"mandrel":["Ringdor og formverktøy","Form ringen og kontroller passformen."],"pliers":["Smykketang","Form og håndter små metallkomponenter."],"join":["Sammenføyning","Velg faglig egnet sammenføyning; varme og kjemikalier krever praktisk opplæring."],"setting":["Innfatningsverktøy","Tilpass steinfestet og kontroller at steinen sitter sikkert."],"finish":["Overflateverktøy","Tilpass finish til materialet, steinen og ønsket uttrykk."],"inspect":["Lupe og sluttkontroll","Kontroller skarpe kanter, forbindelser, steinfeste og funksjon."],"beads":["Perler og tråd","Velg kompatible perler og tråd etter størrelse, vekt og bruk."],"clasp":["Lås og forbindelser","Kontroller at låsen passer konstruksjonen og holder sikkert."]};
const projects=[{"id":"silver-band","title":"En enkel sølvring","type":"ring","desc":"Fra sølvemne til ferdig ring. Lær hva hvert verktøy brukes til.","steps":["plan","safety","measure","mark","saw","file","mandrel","join","finish","inspect"]},{"id":"silver-pendant","title":"Et utskåret sølvanheng","type":"pendant","desc":"Fremstill et anheng av metallplate med en sikker kjedeforbindelse.","steps":["plan","safety","measure","mark","saw","file","join","finish","inspect"]},{"id":"beaded-bracelet","title":"Et perlearmbånd","type":"bead","desc":"Velg perler og tråd, tilpass lengde og kontroller låsen.","steps":["plan","safety","beads","measure","clasp","inspect"]},{"id":"bezel-pendant","title":"Anheng med sarginnfatning","type":"gem","desc":"Et pedagogisk eksempel på produksjonsrekkefølge med steininnfatning. Virkelige prosesser kan variere.","steps":["plan","safety","measure","mark","saw","file","pliers","join","finish","setting","inspect"]},{"id":"earring-pair","title":"Et par øredobber","type":"earrings","desc":"Lag to samsvarende former og kontroller oppheng og kanter.","steps":["plan","safety","measure","mark","saw","file","pliers","join","finish","inspect"]}];
function normalize(raw){const out={};for(const p of projects){const n=raw&&Object.prototype.hasOwnProperty.call(raw,p.id)?raw[p.id]:0;out[p.id]=Number.isInteger(n)?Math.min(p.steps.length,Math.max(0,n)):0}return out}
function optionsFor(id,index){const p=projects.find(p=>p.id===id);if(!p||!Number.isInteger(index)||index<0||index>=p.steps.length)return[];const correct=p.steps[index];const alternatives=Object.keys(tools).filter(k=>k!==correct);const a=alternatives[(index*3+projects.indexOf(p))%alternatives.length];const b=alternatives.filter(k=>k!==a)[(index*5+2)% (alternatives.length-1)];const opts=[a,b];opts.splice((index+projects.indexOf(p))%3,0,correct);return opts}
function advance(raw,id,choice){const progress=normalize(raw),p=projects.find(p=>p.id===id);if(!p)return {progress,status:'unknown'};const index=progress[id];if(index===p.steps.length)return{progress,status:'complete'};if(choice!==p.steps[index])return{progress,status:'retry'};progress[id]++;return{progress,status:progress[id]===p.steps.length?'finished':'correct'}}
function illustration(p,index){const ratio=index/p.steps.length;const done=index===p.steps.length;const metal='#d1d5da',edge='#777e85';let shape='<rect x="85" y="70" width="150" height="92" rx="4" fill="'+metal+'" stroke="'+edge+'" stroke-width="2"/>';
if(ratio>.26&&p.type==='ring')shape=ratio>.55?'<ellipse cx="160" cy="115" rx="59" ry="49" fill="none" stroke="'+edge+'" stroke-width="22"/><ellipse cx="160" cy="112" rx="59" ry="49" fill="none" stroke="'+metal+'" stroke-width="18"/>':'<rect x="57" y="102" width="206" height="25" rx="2" fill="'+metal+'" stroke="'+edge+'" stroke-width="2"/>';
if(ratio>.26&&(p.type==='pendant'||p.type==='gem'))shape='<path d="M160 58 Q217 113 196 151 Q160 182 124 151 Q103 113 160 58Z" fill="'+metal+'" stroke="'+edge+'" stroke-width="2"/>'+(ratio>.65?'<circle cx="160" cy="51" r="10" fill="none" stroke="'+edge+'" stroke-width="4"/>':'')+(p.type==='gem'&&ratio>.85?'<ellipse cx="160" cy="120" rx="22" ry="28" fill="#23815c" stroke="#e7c980" stroke-width="6"/>':'');
if(p.type==='bead')shape=Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return '<circle cx="'+(160+64*Math.cos(a))+'" cy="'+(115+48*Math.sin(a))+'" r="10" fill="'+(ratio>.4?'#e7c7ac':'#ddd7ce')+'" stroke="#8c7468"/>'}).join('');
if(ratio>.26&&p.type==='earrings')shape=[120,200].map(x=>'<ellipse cx="'+x+'" cy="125" rx="23" ry="35" fill="none" stroke="'+metal+'" stroke-width="9"/>'+(ratio>.6?'<path d="M'+x+' 90 q-15 -30 0 -28 q15 0 7 16" fill="none" stroke="'+edge+'" stroke-width="4"/>':'')).join('');
return '<svg viewBox="0 0 320 220" role="img" aria-label="Skjematisk fremstillingsillustrasjon"><rect x="5" y="5" width="310" height="210" rx="12" fill="#eee5d5"/><path d="M15 181H305" stroke="#c9b99e"/>'+shape+(ratio>.2&&ratio<.5?'<path d="M92 85H228 M92 145H228" stroke="#795e3b" stroke-dasharray="5 5" fill="none"/>':'')+(done?'<circle cx="280" cy="34" r="17" fill="#34483b"/><path d="m272 34 6 6 10 -12" stroke="white" stroke-width="3" fill="none"/>':'')+'</svg>'}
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
function gradeQuality(id,answers){
 const exercise=qualityCases.find(c=>c.id===id);
 if(!exercise)return {status:'unknown'};
 if(!Array.isArray(answers)||answers.length!==exercise.questions.length||answers.some((a,i)=>!Number.isInteger(a)||a<0||a>=exercise.questions[i].choices.length))return {status:'incomplete'};
 const results=exercise.questions.map((q,i)=>({correct:answers[i]===q.answer,why:q.why}));
 const score=results.filter(r=>r.correct).length;
 return {status:score===results.length?'passed':'retry',score,total:results.length,results};
}
const api={tools,projects,normalize,optionsFor,advance,illustration,qualityCases,gradeQuality};root.BenchModel=api;
})(typeof globalThis!=='undefined'?globalThis:this);
