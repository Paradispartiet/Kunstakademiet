'use strict';
(function(root){
const modules=[
  {
    "id": "species",
    "title": "Mineralart og varietet",
    "group": "grunn",
    "body": "En mineralart har karakteristisk kjemisk sammensetning og struktur. En varietet er en variant innenfor mineralarten, eksempelvis rubin innen korund.",
    "q": "Hvilket par er varieteter av samme mineralart?",
    "choices": [
      "Rubin og safir",
      "Diamant og opal",
      "Perle og rav"
    ],
    "answer": 0,
    "source": "https://www.gia.edu/gia-gubelin-gem-project-research"
  },
  {
    "id": "crystal",
    "title": "Krystallstruktur",
    "group": "grunn",
    "body": "Krystallinske mineraler har en ordnet atomstruktur. Opal har ikke en slik langtrekkende krystallorden; perle er et biogent materiale.",
    "q": "Hva skiller krystallinske mineraler fra amorfe materialer?",
    "choices": [
      "Fargen",
      "Langtrekkende atomorden",
      "Salgsprisen"
    ],
    "answer": 1,
    "source": "https://elearning-samples.gia.edu/Gem_Identification/index.html"
  },
  {
    "id": "hardness",
    "title": "Mohs-hardhet",
    "group": "grunn",
    "body": "Mohs-skalaen beskriver motstand mot riper. Den er ordinal, ikke lineær. Hardhet alene sier ikke hvor godt en stein tåler slag.",
    "q": "Hva måler Mohs-skalaen?",
    "choices": [
      "Tetthet",
      "Slagseighet",
      "Ripehardhet"
    ],
    "answer": 2,
    "source": "https://4cs.gia.edu/en-us/blog/more-than-mohs-scale-gem-durability/"
  },
  {
    "id": "durability",
    "title": "Seighet og stabilitet",
    "group": "grunn",
    "body": "Seighet gjelder motstand mot brudd; stabilitet gjelder blant annet påvirkning fra varme, lys og kjemikalier. Alle tre egenskaper er relevante ved bruk av smykker.",
    "q": "Hvorfor er hardhet alene utilstrekkelig?",
    "choices": [
      "En hard stein kan fortsatt sprekke",
      "Alle harde steiner er myke",
      "Hardhet er det samme som pris"
    ],
    "answer": 0,
    "source": "https://4cs.gia.edu/en-us/blog/more-than-mohs-scale-gem-durability/"
  },
  {
    "id": "origin",
    "title": "Geologisk dannelse",
    "group": "grunn",
    "body": "Edelstensmineraler kan dannes i ulike geologiske miljøer, blant annet magmatiske, metamorfe og hydrotermale. Geografisk opprinnelse kan kreve avanserte undersøkelser.",
    "q": "Kan fargen alene bevise geografisk opprinnelse?",
    "choices": [
      "Ja, alltid",
      "Nei",
      "Bare ved blå steiner"
    ],
    "answer": 1,
    "source": "https://www.gia.edu/gia-gubelin-gem-project-research"
  },
  {
    "id": "natural",
    "title": "Naturlig, syntetisk og imitasjon",
    "group": "grunn",
    "body": "Laboratoriedyrkede steiner kan ha samme grunnleggende sammensetning og struktur som naturlige motstykker. En imitasjon etterligner utseendet, men er et annet materiale.",
    "q": "Hva er en imitasjon?",
    "choices": [
      "Alltid et naturlig mineral",
      "Alltid samme mineralart",
      "Et annet materiale som etterligner utseendet"
    ],
    "answer": 2,
    "source": "https://elearning-samples.gia.edu/Gem_Identification/index.html"
  },
  {
    "id": "color",
    "title": "Farge og sporstoffer",
    "group": "optikk",
    "body": "Farge kan skyldes sporstoffer, strukturelle defekter og andre fysiske prosesser. Lysforhold påvirker også fargeinntrykket.",
    "q": "Hvorfor er farge alene utilstrekkelig til identifikasjon?",
    "choices": [
      "Ulike mineraler kan ha samme farge",
      "Alle mineraler er fargeløse",
      "Farge bestemmer alltid mineralarten"
    ],
    "answer": 0,
    "source": "https://www.gia.edu/gia-gubelin-gem-project-research"
  },
  {
    "id": "ri",
    "title": "Brytningsindeks",
    "group": "optikk",
    "body": "Brytningsindeks beskriver forholdet mellom lyshastighet i vakuum og i materialet. Et refraktometer kan bidra til å skille mineraler, men målinger må tolkes sammen med andre data.",
    "q": "Hvilket instrument brukes tradisjonelt til å måle brytningsindeks?",
    "choices": [
      "Skyvelære",
      "Refraktometer",
      "Gullsmedhammer"
    ],
    "answer": 1,
    "source": "https://elearning-samples.gia.edu/Gem_Identification/index.html"
  },
  {
    "id": "pleochroism",
    "title": "Pleokroisme",
    "group": "optikk",
    "body": "Visse anisotrope krystaller kan vise ulike farger i forskjellige krystallografiske retninger. En dikroskopundersøkelse kan bidra til å observere fenomenet.",
    "q": "Hva beskriver pleokroisme?",
    "choices": [
      "Endring av masse",
      "Ripehardhet",
      "Retningsavhengige farger"
    ],
    "answer": 2,
    "source": "https://elearning-samples.gia.edu/Gem_Identification/index.html"
  },
  {
    "id": "inclusion",
    "title": "Inneslutninger",
    "group": "optikk",
    "body": "Mikroskopiske faste, flytende eller andre inneslutninger kan gi informasjon om en steins veksthistorie. Én observasjon er ikke nødvendigvis tilstrekkelig til å bevise opprinnelse.",
    "q": "Hva kan inneslutninger bidra med?",
    "choices": [
      "Spor om veksthistorien",
      "En garanti for høy pris",
      "En direkte måling av vekt"
    ],
    "answer": 0,
    "source": "https://www.gia.edu/research-instruments"
  },
  {
    "id": "phenomena",
    "title": "Optiske fenomener",
    "group": "optikk",
    "body": "Asterisme fremstår som en stjerneformet lysrefleks. Katteøyeeffekt fremstår som et lysbånd; fargespill i opal har en annen fysisk årsak.",
    "q": "Hva kalles stjerneeffekten?",
    "choices": [
      "Pleokroisme",
      "Asterisme",
      "Hardhet"
    ],
    "answer": 1,
    "source": "https://www.gia.edu/gems-gemology-summary-guide-to-phenomenal-gems"
  },
  {
    "id": "spectroscopy",
    "title": "Spektroskopi",
    "group": "optikk",
    "body": "Instrumenter kan undersøke hvordan materiale absorberer, sprer eller avgir lys. Slike data kan støtte identifikasjon og undersøkelse av behandlinger.",
    "q": "Hva analyserer spektroskopiske metoder?",
    "choices": [
      "Kun vekt",
      "Kun størrelse",
      "Samspill mellom stråling og materiale"
    ],
    "answer": 2,
    "source": "https://www.gia.edu/research-instruments"
  },
  {
    "id": "cut",
    "title": "Slip og proporsjoner",
    "group": "kvalitet",
    "body": "Fasetter og proporsjoner påvirker lysretur og utseende. En god slip må vurderes i lys av steinens materiale, farge og formål.",
    "q": "Hva kan fasettvinkler påvirke?",
    "choices": [
      "Lysreturen",
      "Mineralartens kjemiske identitet",
      "Steinens geologiske alder"
    ],
    "answer": 0,
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "carat",
    "title": "Karat og vekt",
    "group": "kvalitet",
    "body": "En metrisk karat er 0,2 gram. Karat som masse for steiner må ikke forveksles med karatbetegnelse for gullfinhet.",
    "q": "Hvor mye veier 5 ct?",
    "choices": [
      "0,2 g",
      "1 g",
      "5 g"
    ],
    "answer": 1,
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "clarity",
    "title": "Klarhet",
    "group": "kvalitet",
    "body": "Klarhet omhandler blant annet synlige inneslutninger og ytre kjennetegn. Betydningen av disse varierer mellom ulike edelstenstyper.",
    "q": "Hvordan bør klarhet vurderes?",
    "choices": [
      "Med én regel for alle mineraler",
      "Bare etter vekt",
      "I sammenheng med steintypen"
    ],
    "answer": 2,
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "treatment",
    "title": "Behandlinger",
    "group": "kvalitet",
    "body": "Varme, fyllstoffer og andre behandlinger kan endre utseende. Behandlingens karakter kan påvirke vedlikehold og dokumentasjonsbehov.",
    "q": "Hvorfor er behandlingsopplysninger viktige?",
    "choices": [
      "De kan påvirke vedlikehold og vurdering",
      "De gjør alltid steinen naturlig",
      "De erstatter all identifikasjon"
    ],
    "answer": 0,
    "source": "https://www.gia.edu/gem-treatment?lang=en"
  },
  {
    "id": "lab",
    "title": "Laboratorierapport",
    "group": "kvalitet",
    "body": "Profesjonell identifikasjon bygger på flere observasjoner og instrumentdata. En rapport kan beskrive identitet og behandling; geografisk opprinnelse er ikke alltid mulig å fastslå.",
    "q": "Hva bør gjøres ved usikker identitet?",
    "choices": [
      "Gjette ut fra farge",
      "Søke kvalifisert undersøkelse",
      "Utføre risikofylt ripetest på smykket"
    ],
    "answer": 1,
    "source": "https://www.gia.edu/research-instruments"
  },
  {
    "id": "care",
    "title": "Steinvalg og vedlikehold",
    "group": "kvalitet",
    "body": "Velg stein og innfatning etter bruksformål og dokumenterte egenskaper. Ikke anta at samme rengjøringsmetode er trygg for alle steiner.",
    "q": "Hva avgjør egnet rengjøring?",
    "choices": [
      "Kun metallfarge",
      "Kun pris",
      "Steinens egenskaper og behandling"
    ],
    "answer": 2,
    "source": "https://4cs.gia.edu/en-us/blog/more-than-mohs-scale-gem-durability/"
  }
];
const stones=[
  {
    "id": "diamond",
    "name": "Diamant",
    "family": "Karbon",
    "mohs": "10",
    "color": "Fargeløs og ulike farger",
    "note": "Høy ripehardhet, men kan spaltes.",
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "ruby",
    "name": "Rubin",
    "family": "Korund",
    "mohs": "9",
    "color": "Rød",
    "note": "Samme mineralart som safir.",
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "sapphire",
    "name": "Safir",
    "family": "Korund",
    "mohs": "9",
    "color": "Blå og andre ikke-røde farger",
    "note": "Fargen varierer; behandling kan forekomme.",
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "emerald",
    "name": "Smaragd",
    "family": "Beryll",
    "mohs": "7,5–8",
    "color": "Grønn",
    "note": "Sprekker og fyllstoffer kan påvirke vedlikehold.",
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "aquamarine",
    "name": "Akvamarin",
    "family": "Beryll",
    "mohs": "7,5–8",
    "color": "Blå til grønnblå",
    "note": "Varietet av beryll.",
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "amethyst",
    "name": "Ametyst",
    "family": "Kvarts",
    "mohs": "7",
    "color": "Fiolett",
    "note": "Fargevarietet av kvarts.",
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "citrine",
    "name": "Citrin",
    "family": "Kvarts",
    "mohs": "7",
    "color": "Gul til oransje",
    "note": "Fargevarietet av kvarts.",
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "garnet",
    "name": "Granat",
    "family": "Mineralgruppe",
    "mohs": "6,5–7,5",
    "color": "Mange farger",
    "note": "Egenskapene varierer med mineralart.",
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "topaz",
    "name": "Topas",
    "family": "Topas",
    "mohs": "8",
    "color": "Flere farger",
    "note": "Spaltbarhet krever hensyn.",
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "opal",
    "name": "Opal",
    "family": "Amorft silikamateriale",
    "mohs": "5–6,5",
    "color": "Mange farger, eventuelt fargespill",
    "note": "Kan være følsom for miljø og slag.",
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "pearl",
    "name": "Perle",
    "family": "Biogent materiale",
    "mohs": "2,5–4,5",
    "color": "Hvit og mange andre farger",
    "note": "Overflaten kan skades av riper og kjemikalier.",
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "tourmaline",
    "name": "Turmalin",
    "family": "Mineralgruppe",
    "mohs": "7–7,5",
    "color": "Mange farger",
    "note": "Retningsavhengige farger kan forekomme.",
    "source": "https://www.gia.edu/gem-encyclopedia"
  }
];
const cases=[
  {
    "id": "case-corundum",
    "title": "Korundfamilien",
    "q": "En hypotetisk prøve er identifisert som korund, med tydelig rød farge. Hvilken varietet er mest nærliggende?",
    "choices": [
      "Rubin",
      "Akvamarin",
      "Ametyst"
    ],
    "answer": 0,
    "why": "Mineralarten og fargen støtter rubin; naturlig eller syntetisk må avklares separat."
  },
  {
    "id": "case-beryl",
    "title": "Beryllfamilien",
    "q": "To dokumenterte beryllprøver er henholdsvis grønn smaragd og blå akvamarin. Hva har de felles?",
    "choices": [
      "Identisk farge",
      "Mineralarten beryll",
      "Alltid samme opprinnelse"
    ],
    "answer": 1,
    "why": "Varietetene tilhører samme mineralart."
  },
  {
    "id": "case-color",
    "title": "Usikker rød stein",
    "q": "En rød stein uten måledata presenteres i et fotografi. Hva er riktig faglig konklusjon?",
    "choices": [
      "Rubin er bevist",
      "Granat er bevist",
      "Identiteten er uavklart"
    ],
    "answer": 2,
    "why": "Farge og bilde alene er ikke tilstrekkelig."
  },
  {
    "id": "case-carat",
    "title": "Vekt",
    "q": "En løs stein har oppgitt masse på 0,6 gram. Hva er vekten i metriske karat?",
    "choices": [
      "3 ct",
      "0,12 ct",
      "6 ct"
    ],
    "answer": 0,
    "why": "0,6 delt på 0,2 er 3."
  },
  {
    "id": "case-durability",
    "title": "Daglig bruk",
    "q": "En kunde vil ha en ring til daglig bruk. Hva må vurderes sammen med ripehardhet?",
    "choices": [
      "Bare navn",
      "Seighet, stabilitet og innfatning",
      "Bare fargen"
    ],
    "answer": 1,
    "why": "Bruksbestandighet omfatter flere faktorer."
  },
  {
    "id": "case-origin",
    "title": "Opprinnelse",
    "q": "En selger hevder å kjenne en smaragds geografiske opprinnelse ut fra grønnfargen alene. Hva bør eleven gjøre?",
    "choices": [
      "Godta påstanden",
      "Fastsette pris ut fra den",
      "Etterspørre faglig dokumentasjon"
    ],
    "answer": 2,
    "why": "Geografisk opprinnelse krever mer enn fargeinntrykk."
  },
  {
    "id": "case-treatment",
    "title": "Behandlet stein",
    "q": "En dokumentert behandlet stein skal rengjøres. Hva bør avklares først?",
    "choices": [
      "Behandling og anbefalt vedlikehold",
      "Kun karat",
      "Kun logo"
    ],
    "answer": 0,
    "why": "Behandling kan påvirke egnet rengjøring."
  },
  {
    "id": "case-synthetic",
    "title": "Laboratoriedyrket",
    "q": "To steiner har samme mineralart, men én er laboratoriedyrket. Hva er riktig?",
    "choices": [
      "Den dyrkede er alltid glass",
      "Vekstopprinnelsen kan være ulik",
      "De har nødvendigvis ulik kjemisk formel"
    ],
    "answer": 1,
    "why": "Naturlig og laboratoriedyrket materiale kan ha samme mineralart."
  },
  {
    "id": "case-inclusion",
    "title": "Mikroskopi",
    "q": "En observasjon av en inneslutning virker uvanlig. Hva er det neste faglige steget?",
    "choices": [
      "Konkludere umiddelbart",
      "Utføre ripetest på steinen",
      "Sammenholde observasjonen med andre data"
    ],
    "answer": 2,
    "why": "Identifikasjon krever samlet vurdering."
  }
];
const levels=[
  {
    "id": "grunn",
    "title": "Gemmologi I – materialkunnskap",
    "modules": [
      "species",
      "crystal",
      "hardness",
      "durability",
      "origin",
      "natural"
    ],
    "cases": [
      "case-corundum",
      "case-beryl",
      "case-color"
    ]
  },
  {
    "id": "optikk",
    "title": "Gemmologi II – optikk og identifikasjon",
    "modules": [
      "color",
      "ri",
      "pleochroism",
      "inclusion",
      "phenomena",
      "spectroscopy"
    ],
    "cases": [
      "case-carat",
      "case-durability",
      "case-origin"
    ]
  },
  {
    "id": "kvalitet",
    "title": "Gemmologi III – kvalitet og vurdering",
    "modules": [
      "cut",
      "carat",
      "clarity",
      "treatment",
      "lab",
      "care"
    ],
    "cases": [
      "case-treatment",
      "case-synthetic",
      "case-inclusion"
    ]
  }
];
const all=[...modules,...cases];
const get=id=>all.find(x=>x.id===id)||null;
function normalize(raw){return [...new Set(Array.isArray(raw)?raw.filter(id=>get(id)):[])]}
function status(raw){const p=normalize(raw);let previous=true;return levels.map(l=>{const study=l.modules.every(id=>p.includes(id)),ready=previous&&study,certified=ready&&l.cases.every(id=>p.includes(id));const s={id:l.id,ready,certified,study: l.modules.filter(id=>p.includes(id)).length,caseCount:l.cases.filter(id=>p.includes(id)).length};previous=certified;return s})}
function answer(raw,id,index){const passed=normalize(raw),q=get(id);if(!q||!Number.isInteger(index)||index<0||index>=q.choices.length)return {passed,status:'invalid'};if(cases.includes(q)){const l=levels.find(l=>l.cases.includes(id));if(!status(passed).find(s=>s.id===l.id).ready)return {passed,status:'locked'}}return index===q.answer?{passed:normalize([...passed,id]),status:'correct'}:{passed,status:'retry'}}
root.JewelryGemology={modules,stones,cases,levels,get,normalize,status,answer};
})(globalThis);
