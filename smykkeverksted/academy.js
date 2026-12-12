'use strict';
(function(root){
const levels=[
  {
    "id": "grunnkurs",
    "title": "Smykkeelev",
    "requirements": {
      "school": 6,
      "lexicon": 8
    },
    "questions": [
      {
        "q": "Hva angir 925 på sterling sølv?",
        "choices": [
          "92,5 % sølv",
          "92,5 % gull",
          "925 gram"
        ],
        "answer": 0,
        "why": "Finheten angis i tusendeler."
      },
      {
        "q": "Hvilken oppgave har en innfatning?",
        "choices": [
          "Måle fingeren",
          "Holde steinen sikkert",
          "Polere metallet"
        ],
        "answer": 1,
        "why": "Innfatningen sikrer steinen."
      },
      {
        "q": "Hva må avklares før praktisk arbeid med varme?",
        "choices": [
          "Emballasjen",
          "Salgsprisen",
          "Sikkerhet og veiledning"
        ],
        "answer": 2,
        "why": "Praktisk opplæring er nødvendig."
      }
    ]
  },
  {
    "id": "design",
    "title": "Digital smykkedesigner",
    "requirements": {
      "school": 12,
      "lexicon": 16,
      "design": 4,
      "styles": 3
    },
    "questions": [
      {
        "q": "Hva er viktig ved et stort anheng?",
        "choices": [
          "Vekt og balanse",
          "Bare farge",
          "Bare navn"
        ],
        "answer": 0,
        "why": "Komfort og balanse påvirkes av størrelsen."
      },
      {
        "q": "Hva preger art deco?",
        "choices": [
          "Bare organiske kurver",
          "Geometri og kontrast",
          "Uformet råmetall"
        ],
        "answer": 1,
        "why": "Geometriske former er karakteristiske."
      },
      {
        "q": "Hva må kontrolleres før en konseptmodell brukes til produksjon?",
        "choices": [
          "Bakgrunnsfarge",
          "Bildets filnavn",
          "Dimensjoner og toleranser"
        ],
        "answer": 2,
        "why": "Konseptgeometri er ikke en produksjonsgodkjenning."
      }
    ]
  },
  {
    "id": "handverk",
    "title": "Håndverksstudent",
    "requirements": {
      "school": 18,
      "lexicon": 30,
      "design": 4,
      "bench": 5,
      "styles": 6
    },
    "questions": [
      {
        "q": "Hvorfor avgrader man metall?",
        "choices": [
          "Fjerne skarpe kanter",
          "Øke gullinnholdet",
          "Endre steinens art"
        ],
        "answer": 0,
        "why": "Avgrading gir jevnere kanter."
      },
      {
        "q": "Hva er arbeidsherding?",
        "choices": [
          "Oppløsning av stein",
          "Økt hardhet ved deformasjon",
          "Polering av en overflate"
        ],
        "answer": 1,
        "why": "Kald deformasjon kan øke hardheten."
      },
      {
        "q": "Hva beskriver Mohs-skalaen?",
        "choices": [
          "Markedspris",
          "Motstand mot alle slag",
          "Ripehardhet"
        ],
        "answer": 2,
        "why": "Ripehardhet er ikke det samme som seighet."
      }
    ]
  },
  {
    "id": "kolleksjon",
    "title": "Kolleksjonsdesigner",
    "requirements": {
      "school": 18,
      "lexicon": 38,
      "design": 4,
      "bench": 5,
      "styles": 9,
      "economy": 6,
      "portfolio": 3
    },
    "questions": [
      {
        "q": "Hva skaper helhet i en kolleksjon?",
        "choices": [
          "Et gjennomgående formmotiv",
          "Tilfeldige valg",
          "Identiske kopier uten variasjon"
        ],
        "answer": 0,
        "why": "Gjentakelse kan binde ulike design sammen."
      },
      {
        "q": "Hva er margin ved kostnad 1 000 kr og salgspris 1 250 kr ekskl. avgift?",
        "choices": [
          "25 %",
          "20 %",
          "50 %"
        ],
        "answer": 1,
        "why": "Margin er fortjeneste delt på salgsinntekt."
      },
      {
        "q": "Hva må kontrolleres før smykket leveres?",
        "choices": [
          "Kun esken",
          "Bare et fotografi",
          "Kanter, forbindelser, steinfeste og funksjon"
        ],
        "answer": 2,
        "why": "Sluttkontroll omfatter funksjon og sikkerhet."
      }
    ]
  }
];
const labels={school:'Grunnleksjoner',lexicon:'Leksikonartikler',design:'Designoppdrag',bench:'Fremstillingsprosjekter',styles:'Stilhistoriske artikler',economy:'Økonomileksjoner',portfolio:'Ulike lagrede design'};
const get=id=>levels.find(l=>l.id===id)||null;
function normalize(raw){return [...new Set(Array.isArray(raw)?raw.filter(id=>get(id)):[])]}
function count(value){return Number.isFinite(value)?Math.max(0,Math.floor(value)):0}
function status(metrics,raw){const passed=normalize(raw);let previous=true;return levels.map(l=>{const requirements=Object.entries(l.requirements).map(([key,target])=>({key,label:labels[key],target,current:count(metrics?.[key])}));const ready=previous&&requirements.every(r=>r.current>=r.target);const certified=ready&&passed.includes(l.id);const result={id:l.id,ready,certified,requirements,previous};previous=certified;return result})}
function submit(metrics,raw,id,answers){const passed=normalize(raw),l=get(id);if(!l||!status(metrics,passed).find(s=>s.id===id)?.ready)return {passed,status:'locked'};if(!Array.isArray(answers)||answers.length!==l.questions.length||answers.some((a,i)=>!Number.isInteger(a)||a<0||a>=l.questions[i].choices.length))return{passed,status:'incomplete'};const score=l.questions.reduce((n,q,i)=>n+Number(q.answer===answers[i]),0);return{passed:score===l.questions.length?normalize([...passed,id]):passed,status:score===l.questions.length?'passed':'retry',score,total:l.questions.length}}
function uniqueDesigns(saved){return new Set((Array.isArray(saved)?saved:[]).map(d=>JSON.stringify(Object.keys(d).filter(k=>k!=='inscription').sort().map(k=>[k,d[k]])))).size}
root.JewelryAcademy={levels,labels,get,normalize,status,submit,uniqueDesigns};
})(globalThis);
