'use strict';
(function(root){
const entries=[
  {
    "id": "gold",
    "category": "Metaller",
    "title": "Gult gull",
    "keywords": [
      "yellow gold",
      "gull",
      "585",
      "750"
    ],
    "body": "Gulllegeringer får den gule fargen fra gull og sammensetningen av legeringen. Finhet angis i tusendeler.",
    "q": "Hva angir finhetsstempelet 585 på gull?",
    "choices": [
      "58,5 % gull",
      "58,5 % kobber",
      "585 gram"
    ],
    "answer": 0,
    "source": null
  },
  {
    "id": "silver",
    "category": "Metaller",
    "title": "Sterling sølv",
    "keywords": [
      "sølv",
      "silver",
      "925"
    ],
    "body": "Sterling sølv har 92,5 prosent sølv. Legeringsbestanddelene påvirker styrke og bearbeiding.",
    "q": "Hva er sølvinnholdet i sterling sølv?",
    "choices": [
      "75 %",
      "92,5 %",
      "99,9 %"
    ],
    "answer": 1,
    "source": null
  },
  {
    "id": "rose",
    "category": "Metaller",
    "title": "Roségull",
    "keywords": [
      "rose gold",
      "rødt gull",
      "kobber"
    ],
    "body": "Roségull er en gulllegering der kobber bidrar til den rosa eller rødlige fargetonen.",
    "q": "Hvilket metall bidrar særlig til roségullets farge?",
    "choices": [
      "Titan",
      "Sølv alene",
      "Kobber"
    ],
    "answer": 2,
    "source": null
  },
  {
    "id": "white-gold",
    "category": "Metaller",
    "title": "Hvitt gull",
    "keywords": [
      "white gold",
      "legering"
    ],
    "body": "Hvitt gull er en gulllegering med lysere farge. Overflaten kan også være belagt med rhodium.",
    "q": "Er hvitt gull nødvendigvis rent gull?",
    "choices": [
      "Nei, det er en legering",
      "Ja, alltid",
      "Det er alltid platina"
    ],
    "answer": 0,
    "source": null
  },
  {
    "id": "platinum",
    "category": "Metaller",
    "title": "Platina",
    "keywords": [
      "platinum",
      "pt"
    ],
    "body": "Platina er et eget metall, ikke en variant av gull. Det har høy tetthet og brukes blant annet i smykkeinnfatninger.",
    "q": "Hva er platina?",
    "choices": [
      "Et gullbelegg",
      "Et eget metall",
      "En slipform"
    ],
    "answer": 1,
    "source": null
  },
  {
    "id": "copper",
    "category": "Metaller",
    "title": "Kobber",
    "keywords": [
      "copper",
      "cu"
    ],
    "body": "Kobber har en rødlig farge og brukes både i egne arbeider og i legeringer.",
    "q": "Hva kan kobber brukes til i smykkekunst?",
    "choices": [
      "Bare som edelstein",
      "Bare som poleringsmiddel",
      "Som metall og legeringsbestanddel"
    ],
    "answer": 2,
    "source": null
  },
  {
    "id": "emerald",
    "category": "Edelstener",
    "title": "Smaragd",
    "keywords": [
      "emerald",
      "beryll",
      "mohs"
    ],
    "body": "Smaragd er grønn beryll. Ripehardheten er 7,5–8 på Mohs-skalaen, men sprekker og behandlinger kan påvirke holdbarheten.",
    "q": "Hva må vurderes i tillegg til ripehardhet?",
    "choices": [
      "Sprekker og behandlinger",
      "Bare steinens navn",
      "Bare innfatningens farge"
    ],
    "answer": 0,
    "source": "https://www.gia.edu/emerald-care-cleaning"
  },
  {
    "id": "ruby",
    "category": "Edelstener",
    "title": "Rubin",
    "keywords": [
      "ruby",
      "korund",
      "rød"
    ],
    "body": "Rubin er rød korund og har Mohs-hardhet 9. Farge og behandling er viktige ved vurdering.",
    "q": "Hvilken mineralart tilhører rubin?",
    "choices": [
      "Kvarts",
      "Korund",
      "Beryll"
    ],
    "answer": 1,
    "source": "https://www.gia.edu/ruby"
  },
  {
    "id": "sapphire",
    "category": "Edelstener",
    "title": "Safir",
    "keywords": [
      "sapphire",
      "korund",
      "blå"
    ],
    "body": "Safir er korund i andre farger enn rubinrødt. Blå safir er velkjent, men safirer finnes i mange farger.",
    "q": "Hvilket utsagn om safir er riktig?",
    "choices": [
      "Safir er alltid rød",
      "Safir er en metalllegering",
      "Safir finnes i flere farger"
    ],
    "answer": 2,
    "source": "https://www.gia.edu/sapphire-care-cleaning"
  },
  {
    "id": "diamond",
    "category": "Edelstener",
    "title": "Diamant",
    "keywords": [
      "diamond",
      "karbon",
      "mohs"
    ],
    "body": "Diamant har Mohs-hardhet 10. Høy ripehardhet betyr ikke at steinen er immun mot slag eller avskalling.",
    "q": "Hva beskriver Mohs-hardhet?",
    "choices": [
      "Ripebestandighet",
      "Pris",
      "Motstand mot alle slag"
    ],
    "answer": 0,
    "source": "https://www.gia.edu/diamond-care-cleaning"
  },
  {
    "id": "amethyst",
    "category": "Edelstener",
    "title": "Ametyst",
    "keywords": [
      "amethyst",
      "kvarts",
      "lilla"
    ],
    "body": "Ametyst er den fiolette varianten av kvarts. Den brukes både som fasettert stein og i andre dekorative former.",
    "q": "Hvilken mineralart er ametyst?",
    "choices": [
      "Korund",
      "Kvarts",
      "Diamant"
    ],
    "answer": 1,
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "garnet",
    "category": "Edelstener",
    "title": "Granat",
    "keywords": [
      "garnet",
      "granatgruppen"
    ],
    "body": "Granat er en mineralgruppe med flere arter og farger, ikke bare mørkerøde steiner.",
    "q": "Hvilket utsagn er riktig?",
    "choices": [
      "Alle granater er identiske",
      "Granat er gull",
      "Granat finnes i flere farger"
    ],
    "answer": 2,
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "pearl",
    "category": "Edelstener",
    "title": "Perle",
    "keywords": [
      "pearl",
      "perlemor"
    ],
    "body": "Perler dannes i bløtdyr. Perlers overflate og organiske bestanddeler krever mer skånsom håndtering enn mange harde mineraler.",
    "q": "Hvor dannes naturlige og dyrkede perler?",
    "choices": [
      "I bløtdyr",
      "I gulllegeringer",
      "I smelteovner"
    ],
    "answer": 0,
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "opal",
    "category": "Edelstener",
    "title": "Opal",
    "keywords": [
      "opal",
      "fargespill"
    ],
    "body": "Opal er et silikabasert edelstensmateriale. Noen opaler viser fargespill; andre gjør det ikke.",
    "q": "Har alle opaler fargespill?",
    "choices": [
      "Ja",
      "Nei",
      "Bare hvis de er metallbelagt"
    ],
    "answer": 1,
    "source": "https://www.gia.edu/gem-encyclopedia"
  },
  {
    "id": "round",
    "category": "Slipformer",
    "title": "Rund form",
    "keywords": [
      "round",
      "oval",
      "slip"
    ],
    "body": "En rund stein har sirkulær omrissform sett ovenfra. Rund form alene sier ikke hvor mange fasetter den har.",
    "q": "Hva beskriver rund form?",
    "choices": [
      "Alltid antall fasetter",
      "Metallets finhet",
      "Omrisset ovenfra"
    ],
    "answer": 2,
    "source": null
  },
  {
    "id": "oval",
    "category": "Slipformer",
    "title": "Oval form",
    "keywords": [
      "oval",
      "ellipse"
    ],
    "body": "Oval omrissform er lengre i én retning enn i den andre. Proporsjonene påvirker uttrykk og plassbehov.",
    "q": "Hva kjennetegner et vanlig ovalt omriss?",
    "choices": [
      "Det er avlangt og avrundet",
      "Det har fire rette sider",
      "Det er alltid sirkulært"
    ],
    "answer": 0,
    "source": null
  },
  {
    "id": "square",
    "category": "Slipformer",
    "title": "Firkantet form",
    "keywords": [
      "square",
      "kvadrat"
    ],
    "body": "Firkantet omriss er en formfamilie. Det er ikke i seg selv en bestemt fasetteringsmetode.",
    "q": "Hva betyr firkantet i designstudioet?",
    "choices": [
      "En bestemt legering",
      "Omrissform",
      "En garantert prinsesseslip"
    ],
    "answer": 1,
    "source": null
  },
  {
    "id": "pear",
    "category": "Slipformer",
    "title": "Dråpeform",
    "keywords": [
      "pear",
      "pære",
      "dråpe"
    ],
    "body": "Dråpeformen har vanligvis en avrundet ende og en spiss ende. Retning og beskyttelse av spissen er relevante designhensyn.",
    "q": "Hva bør særlig vurderes ved en dråpeformet stein?",
    "choices": [
      "Om steinen er metall",
      "Bare antall gram gull",
      "Beskyttelse av spissen"
    ],
    "answer": 2,
    "source": null
  },
  {
    "id": "cabochon",
    "category": "Slipformer",
    "title": "Cabochon",
    "keywords": [
      "cabochon",
      "kabosjon"
    ],
    "body": "En cabochon har typisk en avrundet, glatt topp, i motsetning til en fasettert topp.",
    "q": "Hva kjennetegner en vanlig cabochon?",
    "choices": [
      "Glatt buet topp",
      "Bare plane fasetter",
      "En metallklo"
    ],
    "answer": 0,
    "source": null
  },
  {
    "id": "facets",
    "category": "Slipformer",
    "title": "Fasetter",
    "keywords": [
      "fasett",
      "facet",
      "slip"
    ],
    "body": "Fasetter er plane slipte flater som påvirker lysrefleksjon og steinens visuelle karakter.",
    "q": "Hva er en fasett?",
    "choices": [
      "En kjedelås",
      "En plan slipt flate",
      "Et finhetsstempel"
    ],
    "answer": 1,
    "source": null
  },
  {
    "id": "bezel",
    "category": "Innfatninger",
    "title": "Sarginnfatning",
    "keywords": [
      "bezel",
      "sarg",
      "fatning"
    ],
    "body": "En metallkant omslutter hele eller deler av steinens omkrets. Konstruksjon og passform avgjør sikkerheten.",
    "q": "Hva holder steinen i en sarginnfatning?",
    "choices": [
      "Et kjede",
      "En gravert bokstav",
      "En tilpasset metallkant"
    ],
    "answer": 2,
    "source": "https://4cs.gia.edu/en-us/blog/guide-to-ring-settings/"
  },
  {
    "id": "prong",
    "category": "Innfatninger",
    "title": "Kloinnfatning",
    "keywords": [
      "prong",
      "klør",
      "fatning"
    ],
    "body": "Metallklør holder steinen på plass og lar deler av steinen være synlige fra siden.",
    "q": "Hva er den karakteristiske delen av kloinnfatning?",
    "choices": [
      "Metallklør",
      "Perletråd",
      "En lukket kjedelås"
    ],
    "answer": 0,
    "source": "https://4cs.gia.edu/en-us/blog/guide-to-ring-settings/"
  },
  {
    "id": "pave",
    "category": "Innfatninger",
    "title": "Pavé",
    "keywords": [
      "pavé",
      "pave",
      "småsteiner"
    ],
    "body": "Små steiner settes tett sammen, ofte med små metallkorn som holder dem. Underlaget må ha tilstrekkelig styrke.",
    "q": "Hva kjennetegner pavé?",
    "choices": [
      "En enkelt stor perle på tråd",
      "Tett plasserte små steiner",
      "Kun en gravert linje"
    ],
    "answer": 1,
    "source": "https://4cs.gia.edu/en-us/blog/side-stone-settings-for-engagement-rings/"
  },
  {
    "id": "channel",
    "category": "Innfatninger",
    "title": "Kanalinnfatning",
    "keywords": [
      "channel",
      "kanal"
    ],
    "body": "Steiner plasseres mellom metallvegger i en kanal. Dimensjonering og gjenværende metall er viktige.",
    "q": "Hva holder steinene i en kanalinnfatning?",
    "choices": [
      "Bare en tråd",
      "En poleringsklut",
      "Metallvegger langs kanalen"
    ],
    "answer": 2,
    "source": "https://www.gia.edu/design-with-melee"
  },
  {
    "id": "plan",
    "category": "Håndverk",
    "title": "Skisse og mål",
    "keywords": [
      "plan",
      "skisse",
      "design"
    ],
    "body": "Skissen beskriver form, bruk og dimensjoner før fremstilling.",
    "q": "Hvorfor lager man en skisse?",
    "choices": [
      "For å planlegge form og mål",
      "For å herde alle metaller",
      "For å polere steiner"
    ],
    "answer": 0,
    "source": null
  },
  {
    "id": "safety",
    "category": "Håndverk",
    "title": "Verkstedssikkerhet",
    "keywords": [
      "sikkerhet",
      "verneutstyr"
    ],
    "body": "Fysisk arbeid krever egnet arbeidsplass, risikovurdering og veiledning, særlig ved varme, kjemikalier og maskiner.",
    "q": "Hva kommer før risikofylt praktisk arbeid?",
    "choices": [
      "Bare en digital modell",
      "Opplæring og sikkerhetskontroll",
      "Ferdig emballasje"
    ],
    "answer": 1,
    "source": null
  },
  {
    "id": "measure",
    "category": "Verktøy",
    "title": "Skyvelære",
    "keywords": [
      "skyvelær",
      "caliper",
      "mål"
    ],
    "body": "Skyvelære måler dimensjoner som tykkelse og diameter. Velg riktig målemetode for arbeidsstykket.",
    "q": "Hva brukes skyvelære til?",
    "choices": [
      "Lodding",
      "Fargesortering",
      "Dimensjonsmåling"
    ],
    "answer": 2,
    "source": null
  },
  {
    "id": "mark",
    "category": "Verktøy",
    "title": "Risseverktøy",
    "keywords": [
      "risse",
      "oppmerking"
    ],
    "body": "Risseverktøy brukes til å overføre konturer eller målelinjer til et emne.",
    "q": "Hva brukes risseverktøy til?",
    "choices": [
      "Oppmerking",
      "Steinpolering",
      "Sammenføyning"
    ],
    "answer": 0,
    "source": null
  },
  {
    "id": "saw",
    "category": "Verktøy",
    "title": "Gullsmedsag",
    "keywords": [
      "sag",
      "saging",
      "piercing saw"
    ],
    "body": "En gullsmedsag har et tynt blad til utskjæring av metall. Praktisk saging må læres med korrekt støtte og veiledning.",
    "q": "Hvilken funksjon har gullsmedsagen?",
    "choices": [
      "Måle hardhet",
      "Skjære ut en kontur",
      "Feste en stein"
    ],
    "answer": 1,
    "source": null
  },
  {
    "id": "file",
    "category": "Verktøy",
    "title": "Fil",
    "keywords": [
      "fil",
      "filing",
      "avgrading"
    ],
    "body": "Filen fjerner materiale og brukes til å bearbeide konturer og kanter.",
    "q": "Hva er en typisk bruk av fil?",
    "choices": [
      "Bestemme gullfinhet",
      "Montere perletråd",
      "Avgrading og konturarbeid"
    ],
    "answer": 2,
    "source": null
  },
  {
    "id": "mandrel",
    "category": "Verktøy",
    "title": "Ringdor",
    "keywords": [
      "ringdor",
      "mandrel"
    ],
    "body": "En ringdor gir støtte ved forming av ringer. En egnet måler brukes for å kontrollere ringstørrelsen.",
    "q": "Hvilken oppgave passer ringdoren?",
    "choices": [
      "Støtte og forme en ring",
      "Måle steinens farge",
      "Kutte en kjede"
    ],
    "answer": 0,
    "source": null
  },
  {
    "id": "pliers",
    "category": "Verktøy",
    "title": "Smykketang",
    "keywords": [
      "tang",
      "pliers"
    ],
    "body": "Smykketenger har ulike kjever for å gripe, bøye og forme små deler.",
    "q": "Hvorfor finnes ulike smykketenger?",
    "choices": [
      "De endrer legeringens kjemi",
      "Ulike kjever passer ulike oppgaver",
      "Alle er egentlig måleverktøy"
    ],
    "answer": 1,
    "source": null
  },
  {
    "id": "join",
    "category": "Håndverk",
    "title": "Sammenføyning",
    "keywords": [
      "lodding",
      "join",
      "forbindelse"
    ],
    "body": "Smykkedeler kan sammenføyes mekanisk eller med materialtilpassede metoder. Faglig vurdering og sikkerhetsrutiner er avgjørende.",
    "q": "Hva bestemmer valg av sammenføyning?",
    "choices": [
      "Kun prisen på steinen",
      "Bare fargen på bordet",
      "Materiale, geometri og belastning"
    ],
    "answer": 2,
    "source": null
  },
  {
    "id": "setting",
    "category": "Verktøy",
    "title": "Innfatningsverktøy",
    "keywords": [
      "setting",
      "fatting",
      "steinfeste"
    ],
    "body": "Innfatningsverktøy tilpasser og bearbeider steinfester. Valget må passe metallet, steinen og konstruksjonen.",
    "q": "Hva må verktøyet passe til?",
    "choices": [
      "Stein, metall og innfatning",
      "Bare emballasjen",
      "Bare smykkets navn"
    ],
    "answer": 0,
    "source": null
  },
  {
    "id": "finish",
    "category": "Håndverk",
    "title": "Overflatebehandling",
    "keywords": [
      "polering",
      "børsting",
      "finish"
    ],
    "body": "Polert og børstet metall gir forskjellige lysvirkninger. Metoden må passe materialet og eventuelle steiner.",
    "q": "Hva kjennetegner en børstet finish?",
    "choices": [
      "Alltid speilblank overflate",
      "En retningsbestemt overflatestruktur",
      "En ny metalllegering"
    ],
    "answer": 1,
    "source": null
  },
  {
    "id": "inspect",
    "category": "Verktøy",
    "title": "Lupe og sluttkontroll",
    "keywords": [
      "lupe",
      "inspect",
      "kontroll"
    ],
    "body": "Visuell kontroll med forstørrelse kan avsløre ujevnheter og mangler, men erstatter ikke nødvendig funksjonskontroll.",
    "q": "Hva bør sluttkontrollen omfatte?",
    "choices": [
      "Bare fotografi",
      "Kun farge på esken",
      "Kanter, feste og funksjon"
    ],
    "answer": 2,
    "source": null
  },
  {
    "id": "beads",
    "category": "Håndverk",
    "title": "Perler og tråd",
    "keywords": [
      "perletråd",
      "beads",
      "streng"
    ],
    "body": "Perler, tråd og forbindelser må passe hverandre og forventet bruk. Hullstørrelse og belastning påvirker valget.",
    "q": "Hva må tråden passe til?",
    "choices": [
      "Perlenes hull og belastningen",
      "Bare perlenes navn",
      "Bare metallstempelet"
    ],
    "answer": 0,
    "source": null
  },
  {
    "id": "clasp",
    "category": "Håndverk",
    "title": "Kjedelås",
    "keywords": [
      "lås",
      "clasp",
      "karabin"
    ],
    "body": "En lås åpner og lukker et smykke. Konstruksjonen skal være betjenbar og tilpasset forventet belastning.",
    "q": "Hva er en sentral funksjon ved låsen?",
    "choices": [
      "Øke ripehardheten",
      "Sikker lukking og åpning",
      "Bestemme slipformen"
    ],
    "answer": 1,
    "source": null
  }
];
const categories=[...new Set(entries.map(e=>e.category))];
const fold=s=>String(s??'').toLocaleLowerCase('nb').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ø/g,'o').replace(/æ/g,'ae');
function get(id){return entries.find(e=>e.id===id)||null}
function search(query='',category=''){const terms=fold(query).trim().split(/\s+/).filter(Boolean);return entries.filter(e=>(!category||category===e.category)&&terms.every(t=>fold([e.title,e.category,e.body,...e.keywords].join(' ')).includes(t)))}
function normalize(raw){return [...new Set(Array.isArray(raw)?raw.filter(id=>get(id)):[])]}
function answer(raw,id,index){const progress=normalize(raw),e=get(id);if(!e||!Number.isInteger(index)||index<0||index>=e.choices.length)return{progress,status:'invalid'};if(index!==e.answer)return{progress,status:'retry'};return{progress:normalize([...progress,id]),status:'correct'}}
const studioIds=d=>[d.metal,...(d.stone==='none'?[]:[d.stone,d.cut,d.setting])].filter(id=>get(id));
root.JewelryLexicon={entries,categories,get,search,normalize,answer,studioIds};
})(globalThis);
