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
const profiles={
  "gold": {
    "heading": "Finhet og legering",
    "facts": "585 betyr 58,5 % gull, mens 750 betyr 75 %. Resten er legeringsbestanddeler; finheten alene fastsetter ikke hardhet, farge eller slitestyrke.",
    "design": "Velg legering ut fra bruk og dokumentert sammensetning, ikke bare farge.",
    "q": "En kunde ønsker et varmt gult uttrykk, men spør om 750 alltid er hardere enn 585. Hva svarer du?",
    "choices": [
      "Hardhet avhenger også av legeringen og bearbeidingen.",
      "750 er alltid hardere.",
      "Finhetsstempelet er en hardhetsskala."
    ],
    "answer": 0,
    "why": "Finhet er et mål på gullinnhold, ikke en mekanisk egenskap.",
    "source": "https://4cs.gia.edu/en-us/blog/buying-guide-white-yellow-rose-gold-engagement-rings/"
  },
  "silver": {
    "heading": "Finhet og overflate",
    "facts": "925 angir sølvets masseandel i sterling sølv. Sølvlegeringer kan anløpe og få mørkere overflate; overflateuttrykket er ikke alene bevis på finhet.",
    "design": "Planlegg vedlikehold og vurder om overflatebehandlingen tåler forventet bruk.",
    "q": "En 925-ring har mørknet. Hva er en faglig forsvarlig vurdering?",
    "choices": [
      "Den er nødvendigvis falsk.",
      "Anløping kan forekomme; undersøk materialet og overflaten.",
      "Den er automatisk blitt mindre ren."
    ],
    "answer": 1,
    "why": "Anløping er ikke i seg selv bevis på feil finhet.",
    "source": "https://4cs.gia.edu/en-us/blog/white-gold-vs-silver/"
  },
  "rose": {
    "heading": "Farge og legering",
    "facts": "Kobberinnhold og de øvrige legeringsbestanddelene påvirker roségullets nyanse. Samme finhetsangivelse kan forekomme i flere farger.",
    "design": "Sammenlign dokumenterte legeringer hvis flere deler skal ha samsvarende farge.",
    "q": "To roségullanheng har ulik fargetone, men samme finhet. Hva er mulig?",
    "choices": [
      "Ett må være platina.",
      "De har alltid identisk sammensetning.",
      "Legeringsbestanddelene kan være forskjellige."
    ],
    "answer": 2,
    "why": "Gullandelen alene bestemmer ikke nyansen.",
    "source": "https://4cs.gia.edu/en-us/blog/buying-guide-white-yellow-rose-gold-engagement-rings/"
  },
  "white-gold": {
    "heading": "Legering og belegg",
    "facts": "Hvitt gull kan få lysere overflate gjennom rhodiumbelegg. Belegget kan slites, og legeringens egen farge kan da bli synlig.",
    "design": "Avklar underliggende legering og eventuell overflatebehandling; metallfargen dokumenterer ikke hudtoleranse.",
    "q": "En hvitgullsring har fått varmere tone på utsatte områder. Hva bør undersøkes?",
    "choices": [
      "Om overflatebelegget er slitt.",
      "Om steinens Mohs-tall har økt.",
      "Om ringen er blitt platina."
    ],
    "answer": 0,
    "why": "Beleggets tilstand kan påvirke fargen.",
    "source": "https://4cs.gia.edu/en-us/blog/buying-guide-white-yellow-rose-gold-engagement-rings/"
  },
  "platinum": {
    "heading": "Tetthet og bruk",
    "facts": "Platina er et metall med høy tetthet. To like store smykker i forskjellige metaller kan derfor ha ulik masse, men faktisk masse avhenger av legering og geometri.",
    "design": "Vurder vekten spesielt ved store øredobber og sammenlign faktiske materialdata.",
    "q": "Et stort øresmykke planlegges i platina. Hva bør designeren særlig vurdere?",
    "choices": [
      "Bare hvor hvitt metallet ser ut.",
      "Faktisk masse og komfort.",
      "At alle metaller veier det samme."
    ],
    "answer": 1,
    "why": "Tetthet påvirker massen ved gitt volum.",
    "source": "https://4cs.gia.edu/en-us/blog/holiday-shopping-guide-jewelry-metals/"
  },
  "emerald": {
    "heading": "Holdbarhet og behandling",
    "facts": "Mohs 7,5–8. Smaragd kan inneholde sprekker, og fyllstoffer kan påvirke hvordan den tåler rengjøring og bearbeiding. Ripehardhet beskriver ikke bruddmotstand.",
    "design": "Vurder beskyttelse av kanter og dokumentasjon av eventuell behandling før produksjon eller rengjøring.",
    "q": "En smaragd med ukjent sprekkfylling skal renses. Hva er riktig første vurdering?",
    "choices": [
      "Alle høye Mohs-tall tåler ultralyd.",
      "Bruk alltid varme.",
      "Avklar behandling og velg skånsom metode med faglig veiledning."
    ],
    "answer": 2,
    "why": "Sprekkfylling og tilstand påvirker materialets tåleevne.",
    "source": "https://www.gia.edu/emerald-care-cleaning"
  },
  "ruby": {
    "heading": "Korund og behandling",
    "facts": "Mohs 9. Rubin har normalt god mekanisk holdbarhet, men glassfylling av sprekker kan gjøre steinen mer følsom for varme og kjemikalier.",
    "design": "Ikke anta at en rubin med ukjent behandling tåler samme verkstedprosess som ubehandlet korund.",
    "q": "En rubin med oppgitt glassfylling skal inn i et smykke. Hva bør du gjøre?",
    "choices": [
      "Vurdere behandlingen før valg av fremstillings- og vedlikeholdsmetode.",
      "Behandle den som ubehandlet uansett.",
      "Velge metode bare etter rødfargen."
    ],
    "answer": 0,
    "why": "Fyllstoffene kan ha andre egenskaper enn korunden.",
    "source": "https://www.gia.edu/gem-treatment"
  },
  "sapphire": {
    "heading": "Hardhet og bruddmotstand",
    "facts": "Mohs 9. Korund er vanligvis både ripebestandig og seig, noe som gjør safir egnet til mange brukssmykker. Sprekker og enkelte behandlinger kan endre vurderingen.",
    "design": "Vurder den konkrete steinen og innfatningen før hyppig bruk.",
    "q": "Hva er grunnen til at safir ofte velges i ringer til daglig bruk?",
    "choices": [
      "Den er umulig å skade.",
      "Kombinasjonen av høy ripehardhet og vanligvis god bruddmotstand.",
      "Safir har alltid samme behandling."
    ],
    "answer": 1,
    "why": "Holdbarheten er mer enn bare ripehardhet.",
    "source": "https://www.gia.edu/sapphire-care-cleaning"
  },
  "diamond": {
    "heading": "Ripehardhet og spalting",
    "facts": "Mohs 10. Diamant er svært ripebestandig, men kan få avskallinger eller brudd ved slag, særlig på utsatte kanter. Andre smykkematerialer kan ripes ved kontakt med diamant.",
    "design": "Beskytt utsatte spisser og oppbevar diamant adskilt fra mykere steiner.",
    "q": "En diamant med spiss dråpeform planlegges i en ring. Hva bør du vurdere?",
    "choices": [
      "Spissen trenger aldri beskyttelse.",
      "Diamant kan ikke brekke.",
      "Innfatning som beskytter utsatte punkter."
    ],
    "answer": 2,
    "why": "Høy ripehardhet utelukker ikke slag- og kantskader.",
    "source": "https://www.gia.edu/diamond-care-cleaning"
  },
  "amethyst": {
    "heading": "Kvarts og lys",
    "facts": "Mohs 7. Ametyst er fiolett kvarts. Langvarig sterk lys- eller varmepåvirkning kan endre fargen på enkelte steiner.",
    "design": "Unngå å anta at fargen er stabil under alle utstillings- eller verkstedforhold.",
    "q": "Et ametystsmykke skal ligge i et solbelyst vindu over lang tid. Hva bør vurderes?",
    "choices": [
      "Risiko for fargeendring ved langvarig lyspåvirkning.",
      "At lys alltid øker karatvekten.",
      "At kvarts er upåvirkelig av alle forhold."
    ],
    "answer": 0,
    "why": "Stabilitet er en egen egenskap, uavhengig av ripehardhet.",
    "source": "https://www.gia.edu/amethyst-care-cleaning"
  },
  "garnet": {
    "heading": "En variert mineralgruppe",
    "facts": "Mohs omtrent 6,5–7,5, avhengig av granattypen. Demantoid kan være mykere enn blant annet almandin og tsavoritt.",
    "design": "Identifiser typen fremfor å bruke én universell hardhetsverdi for hele gruppen.",
    "q": "En kunde spør om alle granater har samme ripehardhet. Hva svarer du?",
    "choices": [
      "Ja, alltid Mohs 10.",
      "Nei, verdien varierer med typen.",
      "Granat kan ikke vurderes på Mohs-skalaen."
    ],
    "answer": 1,
    "why": "Granat er en mineralgruppe med varierende egenskaper.",
    "source": "https://www.gia.edu/garnet-care-cleaning"
  },
  "pearl": {
    "heading": "Organisk edelstensmateriale",
    "facts": "Perler har lav ripehardhet, omtrent 2,5–3 på Mohs-skalaen. Overflaten kan påvirkes av grove materialer og kjemikalier som parfyme.",
    "design": "Beskytt overflaten; vurder også trådens tilstand i perlekjeder.",
    "q": "Et perlehalskjede skal oppbevares sammen med en diamantring. Hva er best?",
    "choices": [
      "La dem gnisse mot hverandre.",
      "Bruk slipemiddel for å øke glansen.",
      "Oppbevar perlene separat i myk beskyttelse."
    ],
    "answer": 2,
    "why": "Hardere materialer kan ripe perleoverflaten.",
    "source": "https://www.gia.edu/pearl-care-cleaning"
  },
  "opal": {
    "heading": "Vanninnhold og stabilitet",
    "facts": "Mohs 5–6,5. Opal kan være følsom for varme og raske temperaturendringer. Sammensatte opaler kan ha limte lag som krever særskilt vurdering.",
    "design": "Planlegg beskyttende konstruksjon og avklar om steinen er massiv eller sammensatt.",
    "q": "En opal med ukjent konstruksjon skal brukes i en ring. Hva er et godt første valg?",
    "choices": [
      "Undersøk om den er massiv eller sammensatt og vurder beskyttelse.",
      "Anta at den tåler alle prosesser.",
      "Velg bare etter fargespill."
    ],
    "answer": 0,
    "why": "Konstruksjon og stabilitet påvirker hvordan opalen kan håndteres.",
    "source": "https://www.gia.edu/opal-care-cleaning"
  }
};
for(const e of entries)if(Object.hasOwn(profiles,e.id))e.profile=profiles[e.id];
function practice(id,index){const p=profiles[id];return p&&Number.isInteger(index)&&index>=0&&index<p.choices.length?{correct:index===p.answer,why:p.why}:null}
const categories=[...new Set(entries.map(e=>e.category))];
const fold=s=>String(s??'').toLocaleLowerCase('nb').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ø/g,'o').replace(/æ/g,'ae');
function get(id){return entries.find(e=>e.id===id)||null}
function search(query='',category=''){const terms=fold(query).trim().split(/\s+/).filter(Boolean);return entries.filter(e=>(!category||category===e.category)&&terms.every(t=>fold([e.title,e.category,e.body,e.profile?.facts||'',e.profile?.design||'',e.profile?.q||'',e.profile?.why||'',...e.keywords].join(' ')).includes(t)))}
function normalize(raw){return [...new Set(Array.isArray(raw)?raw.filter(id=>get(id)):[])]}
function answer(raw,id,index){const progress=normalize(raw),e=get(id);if(!e||!Number.isInteger(index)||index<0||index>=e.choices.length)return{progress,status:'invalid'};if(index!==e.answer)return{progress,status:'retry'};return{progress:normalize([...progress,id]),status:'correct'}}
const studioIds=d=>[d.metal,...(d.stone==='none'?[]:[d.stone,d.cut,d.setting])].filter(id=>get(id));

const atlasGems=[
 ['diamond','Diamant','Karbon',[10,10],[2.42,2.42],'#c3dce4','facet','Spisser og utsatte kanter kan skades.'],
 ['ruby','Rubin','Korund',[9,9],[1.762,1.770],'#ad284e','facet','Undersøk eventuell sprekkfylling.'],
 ['sapphire','Safir','Korund',[9,9],[1.762,1.770],'#355cb4','facet','Vurder behandling og tilstand.'],
 ['emerald','Smaragd','Beryll',[7.5,8],[1.577,1.583],'#278f67','facet','Sprekker og fyllstoffer krever omtanke.'],
 ['amethyst','Ametyst','Kvarts',[7,7],[1.544,1.553],'#9460b5','facet','Sterkt lys kan påvirke fargen.'],
 ['garnet','Granat','Mineralgruppe',[6.5,7.5],[1.714,1.888],'#81334a','facet','Egenskaper varierer med art.'],
 ['opal','Opal','Silika',[5,6.5],[1.37,1.47],'#bbd9d6','opal','Vurder varmefølsomhet og konstruksjon.'],
 ['pearl','Perle','Biogent materiale',[2.5,2.5],[1.52,1.69],'#eee2ca','pearl','Myk overflate; unngå kontakt med harde steiner.']
].map(([id,name,family,mohs,ri,color,shape,note])=>({id,name,family,mohs,ri,color,shape,note,source:'https://www.gia.edu/'+id}));
const metalGuide='https://4cs.gia.edu/en-us/blog/buying-guide-white-yellow-rose-gold-engagement-rings/';
const atlasMetals=[
 ['gold','Gult gull','#ccab53','Gulllegering','585 eller 750 er eksempler på finhet.',metalGuide],
 ['rose','Roségull','#d69c88','Gulllegering','Kobber bidrar til rødlig farge.',metalGuide],
 ['white-gold','Hvitt gull','#c7cbd0','Gulllegering','Kan ha rhodiumbelegg.',metalGuide],
 ['silver','Sterling sølv','#c5d0d8','Sølvlegering','925 angir sølvinnhold.','https://4cs.gia.edu/en-us/blog/white-gold-vs-silver/'],
 ['platinum','Platina','#b8b8be','Platinametall / legering','Faktisk sammensetning må dokumenteres.','https://periodic-table.rsc.org/element/78/platinum'],
 ['copper','Kobber','#bf7952','Kobbermetall / legering','Rødlig tone; kan endre overflate.','https://periodic-table.rsc.org/element/29/copper']
].map(([id,name,color,family,note,source])=>({id,name,color,family,note,source}));
const atlasElements=[{id:'Au',name:'Rent gull',density:19.3,source:'https://periodic-table.rsc.org/element/79/gold'},{id:'Ag',name:'Rent sølv',density:10.5,source:'https://periodic-table.rsc.org/element/47/silver'},{id:'Pt',name:'Rent platina',density:21.5,source:'https://periodic-table.rsc.org/element/78/platinum'},{id:'Cu',name:'Rent kobber',density:8.96,source:'https://periodic-table.rsc.org/element/29/copper'}];
const atlasFinishes={polished:{name:'Polert',description:'Skarpere, speilende lysrefleks.'},satin:{name:'Sateng',description:'Mykere og mer diffus lysvirkning.'},brushed:{name:'Børstet',description:'Retningsbestemt, fin overflatestruktur.'}};
const atlasFind=(kind,id)=>({gem:atlasGems,metal:atlasMetals,element:atlasElements}[kind]||[]).find(m=>m.id===id)||null;
function atlasMass(volume){const v=Number(volume);if(volume===null||volume===''||!Number.isFinite(v)||v<=0||v>100)return [];return atlasElements.map(e=>({...e,mass:Math.round(e.density*v*1000)/1000}))}
function atlasSwatch(kind,id,finish='polished'){
 const m=atlasFind(kind,id);if(!m||!['gem','metal'].includes(kind))return '';
 if(kind==='metal'){
  const f=Object.hasOwn(atlasFinishes,finish)?finish:'polished',lines=f==='brushed'?Array.from({length:26},(_,i)=>'<path d="M'+(9+i*4)+' 14v52" stroke="#fff" opacity="'+(i%3===0?.28:.09)+'"/>').join(''):'';
  return '<svg viewBox="0 0 120 80" role="img" aria-label="Skjematisk metallprøve"><rect x="8" y="12" width="104" height="56" rx="8" fill="'+m.color+'"/><path d="M10 17H110V'+(f==='polished'?27:43)+'H10Z" fill="#fff" opacity="'+(f==='polished'?.66:.19)+'"/><path d="M10 59H110V66H10Z" fill="#000" opacity=".16"/>'+lines+'</svg>'
 }
 if(m.shape==='pearl')return '<svg viewBox="0 0 120 80" role="img" aria-label="Skjematisk perle"><circle cx="60" cy="40" r="29" fill="'+m.color+'" stroke="#a49b89"/><ellipse cx="50" cy="29" rx="14" ry="10" fill="#fff" opacity=".72"/><path d="M34 48Q60 74 86 48" fill="none" stroke="#b9ab94" stroke-width="4" opacity=".6"/></svg>';
 if(m.shape==='opal')return '<svg viewBox="0 0 120 80" role="img" aria-label="Skjematisk opal"><ellipse cx="60" cy="40" rx="40" ry="29" fill="'+m.color+'" stroke="#91aaa7"/><path d="M28 37l20-16 16 11-14 18z" fill="#87b99b"/><path d="m65 25 24 12-9 17-20-7z" fill="#d6a99f"/><path d="m45 49 15-13 14 22-22 5z" fill="#a6b1d7"/><ellipse cx="48" cy="26" rx="15" ry="7" fill="#fff" opacity=".6"/></svg>';
 return '<svg viewBox="0 0 120 80" role="img" aria-label="Skjematisk fasettstein"><path d="M26 12H94L108 35 60 70 12 35Z" fill="'+m.color+'" stroke="#38464a" stroke-width=".8"/><path d="M26 12L39 35 60 70 81 35 94 12M12 35H108M39 35L60 12 81 35" fill="none" stroke="#fff" opacity=".75"/><path d="M26 12L39 35 12 35ZM60 12L39 35 81 35Z" fill="#fff" opacity=".22"/><path d="M39 35L60 70 81 35Z" fill="#000" opacity=".15"/></svg>'
}
const atlas={gems:atlasGems,metals:atlasMetals,elements:atlasElements,finishes:atlasFinishes,get:atlasFind,mass:atlasMass,swatch:atlasSwatch};

const harmonyMetals={gold:{name:'Gult gull',color:'#ccab53'},silver:{name:'Sølv',color:'#c5d0d8'},rose:{name:'Roségull',color:'#d69c88'}};
const studioGems={"amethyst":{"name":"Ametyst","dark":"#503078","light":"#c49ce8","shape":"facet","effect":"none"},"garnet":{"name":"Granat","dark":"#581f35","light":"#b94f69","shape":"facet","effect":"none"},"opal":{"name":"Edelopal","dark":"#618f9f","light":"#e1e7c9","shape":"cabochon","effect":"play"},"moonstone":{"name":"Månestein","dark":"#73869e","light":"#e8edf1","shape":"cabochon","effect":"glow"},"labradorite":{"name":"Labradoritt","dark":"#344b5a","light":"#67b7b9","shape":"cabochon","effect":"flash"},"star-sapphire":{"name":"Stjernesafir","dark":"#233d73","light":"#83a3e0","shape":"cabochon","effect":"star"},"cat-eye":{"name":"Katteøye-krysoberyll","dark":"#79532c","light":"#e1bd70","shape":"cabochon","effect":"eye"},"alexandrite":{"name":"Alexandritt","dark":"#235a50","light":"#79bca2","shape":"facet","effect":"change"},"ametrine":{"name":"Ametrin","dark":"#7851a0","light":"#e4b64f","shape":"facet","effect":"zones"},"carnelian":{"name":"Karneol","dark":"#9e3d22","light":"#e89359","shape":"cabochon","effect":"none"},"turquoise":{"name":"Turkis","dark":"#237c82","light":"#75d3cc","shape":"cabochon","effect":"none"},"lapis":{"name":"Lapis lazuli","dark":"#233d88","light":"#6687cb","shape":"cabochon","effect":"none"}};
const harmonyStones={emerald:{name:'Smaragd',color:'#278f67'},ruby:{name:'Rubin',color:'#ad284e'},sapphire:{name:'Safir',color:'#355cb4'},diamond:{name:'Diamant',color:'#dbe9ef'},none:{name:'Ingen stein',color:null}};
for(const [id,g] of Object.entries(studioGems))harmonyStones[id]={name:g.name,color:g.light};
const harmonyPresets=[
 {id:'botanica',name:'Botanica',note:'Grønt og turkis med varm metallramme.',metal:'gold',stone:'emerald',accent:'diamond',a:'green',b:'turquoise',pattern:'alternate'},
 {id:'nordlys',name:'Nordlys',note:'Kjølig blågrønt med lys metallramme.',metal:'silver',stone:'sapphire',accent:'diamond',a:'blue',b:'turquoise',pattern:'alternate'},
 {id:'granate',name:'Granate',note:'Rødt, fiolett og roségull.',metal:'rose',stone:'ruby',accent:'diamond',a:'red',b:'purple',pattern:'pairs'},
 {id:'contrast',name:'Kontrast',note:'Rød og grønn fargekontrast med nøytral ramme.',metal:'silver',stone:'ruby',accent:'emerald',a:'red',b:'green',pattern:'alternate'},
 {id:'sunset',name:'Solnedgang',note:'Varme rav-, rød- og gulltoner.',metal:'gold',stone:'ruby',accent:'none',a:'amber',b:'red',pattern:'pairs'},
 {id:'nocturne',name:'Nocturne',note:'Mørk emalje og lys stein mot sølv.',metal:'silver',stone:'diamond',accent:'none',a:'black',b:'ivory',pattern:'alternate'}
];
const harmonyDefaults={metal:'gold',stone:'emerald',accent:'diamond',a:'green',b:'turquoise',pattern:'alternate'};
const harmonyPatterns={alternate:'Vekselvis A/B',pairs:'To og to A/A/B/B',border:'A med B i ytterkant'};
function harmonyNormalize(raw){const x=raw&&typeof raw==='object'?raw:{},palette=root.JewelryEnamel.palette,choose=(v,o,d)=>Object.hasOwn(o,v)?v:d;return {metal:choose(x.metal,harmonyMetals,'gold'),stone:choose(x.stone,harmonyStones,'emerald'),accent:choose(x.accent,harmonyStones,'diamond'),a:choose(x.a,palette,'green'),b:choose(x.b,palette,'turquoise'),pattern:choose(x.pattern,harmonyPatterns,'alternate')}}
function harmonyHsl(hex){const rgb=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255),[r,g,b]=rgb,max=Math.max(...rgb),min=Math.min(...rgb),delta=max-min,l=(max+min)/2;let h=0;if(delta){h=max===r?(g-b)/delta:max===g?(b-r)/delta+2:(r-g)/delta+4;h=(h*60+360)%360}return {h,s:delta?delta/(1-Math.abs(2*l-1)):0,l}}
function harmonyCompare(raw){const d=harmonyNormalize(raw),p=root.JewelryEnamel.palette,a=harmonyHsl(p[d.a].color),b=harmonyHsl(p[d.b].color),distance=Math.min(Math.abs(a.h-b.h),360-Math.abs(a.h-b.h)),neutral=a.s<.2||b.s<.2,relation=neutral?'noytral':distance<15?'naer':distance<=60?'analog':distance>=150?'motsetning':'kontrast';return {distance:neutral?null:distance,lightness:Math.abs(a.l-b.l),relation}}
function harmonyEnamel(raw,base){const d=harmonyNormalize(raw),m=root.JewelryEnamel,e=m.normalize(base),n=e.colors.length;const colors=Array.from({length:n},(_,i)=>{if(d.pattern==='pairs')return Math.floor(i/2)%2?d.b:d.a;if(d.pattern==='border'){if(e.motif==='mosaic')return i<4||i>=12||i%4===0||i%4===3?d.b:d.a;return i===0||i===n-1?d.b:d.a}return i%2?d.b:d.a});return m.normalize({...e,colors})}
function harmonyDesign(raw,base,normalizeDesign){const d=harmonyNormalize(raw);return normalizeDesign({...base,metal:d.metal,stone:d.stone,accent:d.accent})}
function harmonySwatches(raw){const d=harmonyNormalize(raw),p=root.JewelryEnamel.palette;return [{role:'Metall',...harmonyMetals[d.metal]},{role:'Hovedstein',...harmonyStones[d.stone]},{role:'Aksentstein',...harmonyStones[d.accent]},{role:'Emalje A',...p[d.a]},{role:'Emalje B',...p[d.b]}]}
const harmony={metals:harmonyMetals,stones:harmonyStones,presets:harmonyPresets,patterns:harmonyPatterns,defaults:harmonyDefaults,normalize:harmonyNormalize,hsl:harmonyHsl,compare:harmonyCompare,enamel:harmonyEnamel,design:harmonyDesign,swatches:harmonySwatches};

const ornamentMotifs={petal:'Kronblad',leaf:'Blad',diamond:'Rombe',arc:'Bue',spiral:'Spiral',star:'Stjernespiss',custom:'Egen vektorform'};
const ornamentLayouts={radial:'Rotasjonssymmetri',mirror:'Speilsymmetri',border:'Friserytme'};
const ornamentDefaults={motif:'petal',layout:'radial',count:8,length:72,width:36,rotation:0,inner:14,metal:'gold',color:'green',fill:true,points:[]};
function ornamentNormalize(raw){const x=raw&&typeof raw==='object'?raw:{},num=(v,min,max,def)=>v!==null&&v!==''&&Number.isFinite(Number(v))?Math.max(min,Math.min(max,Number(v))):def,choose=(v,o,d)=>Object.hasOwn(o,v)?v:d,palette=root.JewelryEnamel.palette;
 const points=Array.isArray(x.points)?x.points.slice(0,32).filter(p=>Array.isArray(p)&&p.length===2&&p.every(v=>typeof v==='number'&&Number.isFinite(v))).map(([a,b])=>[num(a,-1,1,0),num(b,0,1,0)]):[];
 return {motif:choose(x.motif,ornamentMotifs,'petal'),layout:choose(x.layout,ornamentLayouts,'radial'),count:Math.round(num(x.count,2,16,8)),length:num(x.length,30,80,72),width:num(x.width,12,60,36),rotation:num(x.rotation,-180,180,0),inner:num(x.inner,0,20,14),metal:choose(x.metal,harmonyMetals,'gold'),color:choose(x.color,palette,'green'),fill:x.fill!==false,points}}
function ornamentBase(raw){const d=ornamentNormalize(raw),path=[];const push=(x,y)=>path.push([x,y]);const n=40;
 if(d.motif==='custom')return {points:d.points.length>=3?d.points:[[0,0],[-.8,.5],[0,1],[.8,.5]],closed:true};
 if(d.motif==='diamond')return {points:[[0,0],[-1,.5],[0,1],[1,.5]],closed:true};
 if(d.motif==='star')return {points:[[0,0],[-.45,.28],[-1,.35],[-.35,.58],[0,1],[.35,.58],[1,.35],[.45,.28]],closed:true};
 if(d.motif==='spiral'){for(let i=0;i<=n;i++){const t=i/n,a=t*3*Math.PI;push(t*Math.sin(a),.5+t*.5*Math.cos(a))}return{points:path,closed:false}}
 if(d.motif==='arc'){for(let i=0;i<=n;i++){const a=Math.PI*i/n;push(Math.cos(a),Math.sin(a))}return{points:path,closed:false}}
 for(let i=0;i<=n;i++){const a=2*Math.PI*i/n,t=(1-Math.cos(a))/2;push(Math.sin(a)*(d.motif==='leaf'?.68+.32*t:1),t)}
 return {points:path,closed:true}
}
function ornamentGeometry(raw){const d=ornamentNormalize(raw),b=ornamentBase(d),rot=d.rotation*Math.PI/180,items=[];
 const transform=(x,y,a,tx,ty)=>[tx+x*Math.cos(a)-y*Math.sin(a),ty+x*Math.sin(a)+y*Math.cos(a)];
 if(d.layout==='radial'){for(let i=0;i<d.count;i++){const a=rot+i*2*Math.PI/d.count;items.push({points:b.points.map(([x,y])=>transform(x*d.width*.5,d.inner+y*d.length,a,0,0)),closed:b.closed})}}
 else if(d.layout==='mirror'){const n=Math.max(1,Math.floor(d.count/2)),step=70/n;for(let i=0;i<n;i++)for(const sign of [-1,1])items.push({points:b.points.map(([x,y])=>{const [u,v]=transform(x*d.width*.32,y*d.length*.7,rot,(i+.5)*step,0);return[sign*u,v-25]}),closed:b.closed})}
 else{const step=180/d.count;for(let i=0;i<d.count;i++)items.push({points:b.points.map(([x,y])=>transform(x*Math.min(step*.43,d.width*.5),y*d.length*.55,rot,-90+step*(i+.5),-20)),closed:b.closed})}
 return items
}
function ornamentRender(raw){const d=ornamentNormalize(raw),g=ornamentGeometry(d),metal=harmonyMetals[d.metal].color,color=root.JewelryEnamel.palette[d.color].color,all=g.flatMap(s=>s.points),max=Math.max(1,...all.flatMap(p=>p.map(Math.abs))),scale=Math.min(1,104/max),at=([x,y])=>[120+x*scale,120-y*scale].map(v=>v.toFixed(3)).join(' ');
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 260" role="img" aria-label="Egen ornamentstudie"><rect width="240" height="260" rx="8" fill="#f3eee3"/><circle cx="120" cy="120" r="108" fill="#fffdf8" stroke="'+metal+'" stroke-width="1.2"/>'+g.map((p,i)=>'<path data-ornament-unit="'+i+'" d="M'+p.points.map(at).join(' L')+(p.closed?' Z':'')+'" fill="'+(p.closed&&d.fill?color:'none')+'" fill-opacity=".72" stroke="'+metal+'" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>').join('')+'<text x="120" y="251" text-anchor="middle" font-size="9" fill="#675d4e">Konseptuell ornamentstudie</text></svg>'
}
const ornamentLessons=[
 {id:'rotation',q:'Hva kjennetegner rotasjonssymmetri?',choices:['En form gjentas rundt et sentrum','En tilfeldig fargeendring','Alle linjer må være rette'],answer:0,why:'Gjentakelsen skjer ved rotasjon om et sentrum.'},
 {id:'mirror',q:'Hva innebærer speilsymmetri?',choices:['Alle deler har ulik størrelse','Motivet speiles over en akse','Motivet roteres uten speiling'],answer:1,why:'Tilsvarende punkter ligger på motsatte sider av speilaksen.'},
 {id:'frieze',q:'Hva skaper rytme i en frise?',choices:['Bare steinens hardhet','Bare metallvalget','Gjentakelse langs en retning'],answer:2,why:'Friserytmen bygger på gjentakelse av en enhet langs en retning.'},
 {id:'negative-space',q:'Hva er negativt rom i en ornamentkomposisjon?',choices:['Rommet omkring og mellom formene','Kun en mørk metallfarge','En beregnet materialpris'],answer:0,why:'Mellomrommene er en aktiv del av komposisjonen.'},
 {id:'variation',q:'Hvordan kan et repetert motiv varieres?',choices:['Bare ved å fjerne hele motivet','Gjennom skala, retning og mellomrom','Bare gjennom mineralidentifikasjon'],answer:1,why:'Flere visuelle parametere kan variere uten at motivfamilien forsvinner.'},
 {id:'construction',q:'Hva må kontrolleres før et digitalt ornament produseres fysisk?',choices:['Kun fargen','Bare antall repetisjoner','Forbindelser, dimensjoner og materialets egenskaper'],answer:2,why:'En visuell komposisjon dokumenterer ikke konstruksjonens holdbarhet.'}
];
function ornamentAnswer(id,index){const l=ornamentLessons.find(l=>l.id===id);return l&&Number.isInteger(index)&&index>=0&&index<l.choices.length?{correct:index===l.answer,why:l.why}:null}
const ornaments={motifs:ornamentMotifs,layouts:ornamentLayouts,defaults:ornamentDefaults,normalize:ornamentNormalize,base:ornamentBase,geometry:ornamentGeometry,render:ornamentRender,lessons:ornamentLessons,answer:ornamentAnswer};

const compositionGuides={none:'Uten hjelpelinjer',axis:'Midtakse',thirds:'Tredelsrutenett',focal:'Fokuspunkter',all:'Alle hjelpelinjer'};
const compositionBands={ring:[[160,128,66,62]],pendant:[[160,150,34,45]],earrings:[[105,125,27,45],[215,125,27,45]],bracelet:[[160,125,105,66]]};
const compositionCenters={ring:[[160,66]],pendant:[[160,150]],earrings:[[105,135],[215,135]],bracelet:[[100,70],[160,59],[220,70]]};
function compositionFeatures(d){const bands=compositionBands[d.type]||compositionBands.ring,result=[];
 const add=(kind,x,y,r,side)=>result.push({kind,x,y,r,side});
 if(d.stone!=='none')for(const [i,[x,y]] of (compositionCenters[d.type]||compositionCenters.ring).entries())add('Hovedstein',x,y,d.size,d.type==='earrings'?(i===0?'left':'right'):'both');
 const place=(p,kind)=>{if(!p)return;const a=p.angle*Math.PI/180;for(const [i,[x,y,rx,ry]] of bands.entries()){if(d.type==='earrings'&&((p.side==='left'&&i===1)||(p.side==='right'&&i===0)))continue;add(kind,x+rx*Math.cos(a),y-ry*Math.sin(a),p.size,d.type==='earrings'?(i===0?'left':'right'):'both')}};
 for(const p of d.components||[])place(p,'Ekstra stein');
 for(const [key,kind] of [['enamelPanel','Emalje'],['engraving','Gravering'],['filigree','Filigran'],['forming','Metallforming'],['casting','Støpt dekor'],['customOrnament','Eget ornament']])place(d[key],kind);
 for(const p of d.extraOrnaments||[])place(p,'Eget ornament');
 return result
}
function compositionContrast(d){const metal=harmonyMetals[d.metal]?.color,stone=harmonyStones[d.stone]?.color;if(!metal||!stone)return null;const luminance=hex=>hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);const a=luminance(metal),b=luminance(stone);return {metal,stone,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)}}
function compositionStudy(d){const features=compositionFeatures(d),w=features.reduce((s,p)=>s+p.r*p.r,0),center=w?{x:features.reduce((s,p)=>s+p.x*p.r*p.r,0)/w,y:features.reduce((s,p)=>s+p.y*p.r*p.r,0)/w}:null;
 const left=features.reduce((s,p)=>s+(Math.abs(p.x-160)<1e-8?p.r*p.r/2:p.x<160?p.r*p.r:0),0),right=w-left;
 const list=[d.customOrnament,...(d.extraOrnaments||[])].filter(Boolean),sides=d.type==='earrings'?['left','right']:['both'];
 const rhythm=sides.map(side=>{const angles=list.filter(p=>side==='both'||p.side==='both'||p.side===side).map(p=>(p.angle%360+360)%360).sort((a,b)=>a-b);return {side,count:angles.length,gaps:angles.length<2?[]:angles.map((a,i)=>(i===angles.length-1?angles[0]+360:angles[i+1])-a)}});
 return {features,center,left:left&&w?left/w:0,right:right&&w?right/w:0,rhythm,contrast:compositionContrast(d),ratio:d.stone==='none'?null:2*d.size/d.width}
}
function compositionOverlay(d,svg,guide='all'){const s=compositionStudy(d);let marks='';const line=(x1,y1,x2,y2)=>'<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" fill="none" stroke="#54758b" stroke-width=".9" stroke-dasharray="4 3"/>';
 if(guide==='axis'||guide==='all')marks+='<g data-composition-guide="axis">'+line(160,0,160,240)+'</g>';
 if(guide==='thirds'||guide==='all')marks+='<g data-composition-guide="thirds">'+line(320/3,0,320/3,240)+line(640/3,0,640/3,240)+line(0,80,320,80)+line(0,160,320,160)+'</g>';
 if(guide==='focal'||guide==='all'){marks+='<g data-composition-guide="focal">'+s.features.map(p=>'<circle data-composition-focus="1" cx="'+p.x+'" cy="'+p.y+'" r="4" fill="none" stroke="#375b71" stroke-width="1.5"/>').join('')+(s.center?'<path data-composition-center="1" d="M'+(s.center.x-6)+' '+s.center.y+'h12M'+s.center.x+' '+(s.center.y-6)+'v12" stroke="#ad503a" stroke-width="2"/>':'')+'</g>'}
 return svg.replace('</svg>',marks+'</svg>')
}
const compositionLessons=[
{id:'balance',q:'Et asymmetrisk smykke kan likevel oppleves balansert. Hvorfor?',choices:['Visuell tyngde kan fordeles med form, størrelse og kontrast.','Begge sider må alltid ha samme antall steiner.','Asymmetri betyr at smykket er ødelagt.'],answer:0,why:'Balanse handler om opplevd fordeling, ikke nødvendigvis identiske sider.'},
{id:'proportion',q:'Hva undersøker proporsjoner?',choices:['Kun smykkets pris.','Størrelsesforholdet mellom delene.','Kun fargen på metallet.'],answer:1,why:'Proporsjoner er forhold mellom dimensjoner, ikke absolutte mål alene.'},
{id:'rhythm',q:'Hvordan skapes en variert rytme langs et bånd?',choices:['Fjern alle mellomrom.','Gjør alle dekorasjoner tilfeldige.','Gjenta en motivfamilie med bevisst variasjon i mellomrom.'],answer:2,why:'Repetisjon og variasjon kan gi en gjenkjennelig rytme.'},
{id:'hierarchy',q:'Hvilket grep kan gjøre hovedsteinen til et tydelig fokuspunkt?',choices:['Gi den kontrast mot roligere omgivelser.','Gi alle elementer maksimal kontrast.','Skjul den bak dekor.'],answer:0,why:'Hierarki oppstår blant annet ved kontrast og forskjell i visuell vekt.'},
{id:'contrast',q:'Hva er en mulig form for kontrast utover farge?',choices:['Identiske former og overflater.','Glatt mot strukturert overflate.','Bare samme metallfinhet.'],answer:1,why:'Kontrast kan være taktil, formmessig eller lyshetsbasert.'},
{id:'space',q:'Hva kan skje når alle mellomrom fylles med ornamenter?',choices:['Smykket blir automatisk lettere.','Alle materialer blir sterkere.','Motivene kan miste tydelighet og hierarki.'],answer:2,why:'Negativt rom kan gi formene tydeligere avgrensning.'},
{id:'guide',q:'Hva viser et tredelsrutenett?',choices:['Et hjelpemiddel til å undersøke plassering.','En obligatorisk regel for god kunst.','Et mål på fysisk tyngdepunkt.'],answer:0,why:'Hjelpelinjer er komposisjonsverktøy, ikke fasit.'},
{id:'physical',q:'Hva kan en visuell komposisjonsstudie ikke dokumentere alene?',choices:['Om smykket har dekor.','Fysisk vektfordeling, passform og styrke.','Om det finnes en midtakse.'],answer:1,why:'Fysisk egnethet krever egne målinger og kontroller.'}
];
function compositionAnswer(id,index){const l=compositionLessons.find(q=>q.id===id);return l&&Number.isInteger(index)&&index>=0&&index<3?{correct:index===l.answer,why:l.why}:null}
const composition={guides:compositionGuides,features:compositionFeatures,study:compositionStudy,contrast:compositionContrast,overlay:compositionOverlay,lessons:compositionLessons,answer:compositionAnswer};

const constructionLimits={components:[5,20],parts:[4,14],enamelPanel:[8,25],engraving:[8,25],filigree:[8,25],forming:[8,25],casting:[8,25],customOrnament:[8,25],extraOrnaments:[8,25]};
function constructionZones(d){const out=[],bands=compositionBands[d.type]||compositionBands.ring;
 const add=(key,index,side,x,y,r,label,movable)=>out.push({id:key+':'+index+':'+side,key,index,side,x,y,r,label,movable});
 if(d.stone!=='none')for(const [i,[x,y]] of (compositionCenters[d.type]||compositionCenters.ring).entries())add('stone',i,d.type==='earrings'?(i?'right':'left'):'both',x,y,mountRadius(d),'Hovedstein '+(i+1),false);
 function place(p,key,index,label,r){if(!p)return;const a=p.angle*Math.PI/180;for(const [i,[x,y,rx,ry]] of bands.entries()){const side=d.type==='earrings'?(i?'right':'left'):'both';if(side!=='both'&&p.side!=='both'&&p.side!==side)continue;add(key,index,side,x+rx*Math.cos(a),y-ry*Math.sin(a),r,label+(side==='left'?' (V)':side==='right'?' (H)':''),true)}}
 for(const [i,p] of (d.components||[]).entries())place(p,'components',i,'Ekstra stein '+(i+1),mountRadius(p));
 for(const [i,p] of (d.parts||[]).entries()){const scale={link:.85,connector:.55,chain:1.5,clasp:1.1,pearl:.6,charm:1.7}[p.kind]||1;place(p,'parts',i,'Komponent '+(i+1)+' · '+p.kind,p.size*scale+2)}
 for(const [key,label,scale] of [['enamelPanel','Emalje',Math.SQRT2],['engraving','Gravering',Math.SQRT2],['filigree','Filigran',Math.SQRT2],['forming','Metallforming',Math.SQRT2],['casting','Støpt dekor',Math.SQRT2],['customOrnament','Ornament 1',Math.SQRT2]])if(d[key])place(d[key],key,0,label,d[key].size*scale+1);
 for(const [i,p] of (d.extraOrnaments||[]).entries())place(p,'extraOrnaments',i,'Ornament '+(i+2),p.size*Math.SQRT2+1);
 if(d.gemCluster){const c=clusterNormalize(d.gemCluster),centers=d.type==='bracelet'?[[160,59]]:compositionCenters[d.type]||compositionCenters.ring;for(const [i,[cx,cy]] of centers.entries()){const side=d.type==='earrings'?(i?'right':'left'):'both';if(side!=='both'&&c.side!=='both'&&c.side!==side)continue;for(const [j,p] of clusterPositions(c).entries())add('gemCluster',j,side,cx+p.x,cy-p.y,mountRadius(p),'Komposisjonsstein '+(j+1)+(side==='left'?' (V)':side==='right'?' (H)':''),false)}}
 return out
}
function constructionClusterReport(d,clearance=2){const s=constructionStudy(d,clearance),byId=new Map(s.zones.map(z=>[z.id,z])),cluster=s.zones.filter(z=>z.key==='gemCluster'),internal=[],external=[];for(const p of s.pairs){const a=byId.get(p.a),b=byId.get(p.b),ac=a.key==='gemCluster',bc=b.key==='gemCluster';if(ac&&bc)internal.push(p);else if(ac||bc)external.push(p)}const outside=cluster.filter(z=>z.x-z.r<0||z.y-z.r<0||z.x+z.r>320||z.y+z.r>240).map(z=>z.id);return{...s,clusterCount:cluster.length,internal,external,outside}}
function constructionClusterSuggest(d,clearance,normalizeDesign){if(!d.gemCluster||!d.gemCluster.stones?.length)return null;const original=clusterNormalize(d.gemCluster),start=constructionClusterReport(d,clearance),rank=r=>[r.external.length+r.outside.length,r.external.reduce((n,p)=>n+Math.max(0,r.threshold-p.gap),0)],better=(a,b)=>a[0]<b[0]||(a[0]===b[0]&&a[1]<b[1]-1e-8);let best=null,score=rank(start);
 for(let angle=-180;angle<180;angle+=15){const design=normalizeDesign({...d,gemCluster:{...original,angle}}),report=constructionClusterReport(design,clearance),r=rank(report);if(report.internal.length>start.internal.length)continue;if(better(r,score)){score=r;best={design,angle,before:{external:start.external.length,outside:start.outside.length},after:{external:report.external.length,outside:report.outside.length}}}}
 return best}
function constructionStudy(d,clearance=2){const zones=constructionZones(d),threshold=Number.isFinite(Number(clearance))?Math.max(0,Math.min(12,Number(clearance))):2,pairs=[];let tested=0;
 for(let i=0;i<zones.length;i++)for(let j=i+1;j<zones.length;j++){const a=zones[i],b=zones[j];if(a.side!==b.side)continue;const gap=Math.hypot(a.x-b.x,a.y-b.y)-a.r-b.r;tested++;if(gap<threshold-1e-8)pairs.push({a:a.id,b:b.id,gap,status:gap< -1e-8?'overlap':'near'})}
 pairs.sort((a,b)=>a.gap-b.gap||a.a.localeCompare(b.a)||a.b.localeCompare(b.b));return{zones,pairs,tested,threshold}
}
function constructionAdjust(d,id,angle,size,normalizeDesign){const z=constructionZones(d).find(z=>z.id===id&&z.movable);if(!z)return null;const p=Array.isArray(d[z.key])?d[z.key][z.index]:d[z.key],limits=constructionLimits[z.key],n=(v,f,min,max)=>v!==null&&v!==''&&Number.isFinite(Number(v))?Math.max(min,Math.min(max,Number(v))):f,next={...p,angle:n(angle,p.angle,-180,180),size:n(size,p.size,...limits)};
 const value=Array.isArray(d[z.key])?d[z.key].map((v,i)=>i===z.index?next:v):next;return normalizeDesign({...d,[z.key]:value})
}
function constructionSuggest(d,id,clearance,normalizeDesign){const z=constructionZones(d).find(z=>z.id===id&&z.movable);if(!z)return null;const p=Array.isArray(d[z.key])?d[z.key][z.index]:d[z.key],study=constructionStudy(d,clearance),related=s=>s.pairs.filter(q=>q.a===id||q.b===id||s.zones.some(v=>v.key===z.key&&v.index===z.index&&(q.a===v.id||q.b===v.id))),score=s=>{const q=related(s);return [q.length,q.reduce((v,p)=>v+Math.max(0,s.threshold-p.gap),0)]};let best=null,rank=score(study);
 for(let offset=15;offset<=180;offset+=15)for(const sign of [1,-1]){const angle=((p.angle+offset*sign+180)%360+360)%360-180,design=constructionAdjust(d,id,angle,p.size,normalizeDesign),s=constructionStudy(design,clearance),r=score(s);if(r[0]<rank[0]||(r[0]===rank[0]&&r[1]<rank[1]-1e-8)){rank=r;best={angle,size:p.size,before:related(study).length,after:r[0],design}}}return best
}
function constructionOverlay(d,svg,clearance=2){const s=constructionStudy(d,clearance),hit=new Set(s.pairs.filter(p=>p.status==='overlap').flatMap(p=>[p.a,p.b])),near=new Set(s.pairs.flatMap(p=>[p.a,p.b]));return svg.replace('</svg>','<g data-construction-overlay="1">'+s.zones.map(z=>'<circle data-construction-zone="'+z.id+'" cx="'+z.x+'" cy="'+z.y+'" r="'+z.r+'" fill="none" stroke="'+(hit.has(z.id)?'#ab3434':near.has(z.id)?'#ad7723':'#527d74')+'" stroke-width="1.3" stroke-dasharray="4 3"/>').join('')+'</g></svg>')}
const constructionLessons=[
{id:'envelope',q:'Hva betyr to overlappende kontrollsirkler?',choices:['Mulig overlapping i skissen, som må undersøkes.','Bevis på fysisk brudd.','At steinene har samme mineraltype.'],answer:0,why:'En kontrollsirkel er en grov omhylling, ikke eksakt geometri.'},
{id:'gap',q:'Hva betyr negativ beregnet avstand mellom to kontrollsoner?',choices:['De er garantert sammenloddet.','Sirklene overlapper i projeksjonen.','Smykket veier mindre.'],answer:1,why:'Senteravstanden er mindre enn summen av sonenes radier.'},
{id:'depth',q:'Kan en 2D-skisse alene avgjøre om to komponenter kolliderer i 3D?',choices:['Ja, alltid.','Ja, hvis de har samme farge.','Nei, høyde og faktisk form må også vurderes.'],answer:2,why:'Projiserte former kan overlappe selv om de ligger på ulike høyder.'},
{id:'placement',q:'Hva kan undersøkes først ved uønsket overlapp mellom ornamenter?',choices:['Plassering og størrelse.','Kun metallfinheten.','Kun prisen.'],answer:0,why:'Å flytte eller skalere kan skape mer plass.'},
{id:'intent',q:'Er all overlapping i et smykkedesign en feil?',choices:['Ja, uten unntak.','Nei, sammenføyninger og dekorlag kan være tilsiktet.','Bare hvis metallet er gull.'],answer:1,why:'Designets hensikt og konstruksjon avgjør om overlapping er ønsket.'},
{id:'strength',q:'Hva gjenstår etter en skisse uten varsler?',choices:['Ingenting, smykket er godkjent.','Bare å velge et navn.','Kontroll av fysisk geometri, forbindelser og materialer.'],answer:2,why:'En avstandssjekk kan ikke dokumentere styrke eller passform.'}
];
function constructionAnswer(id,index){const l=constructionLessons.find(l=>l.id===id);return l&&Number.isInteger(index)&&index>=0&&index<3?{correct:index===l.answer,why:l.why}:null}
const construction={zones:constructionZones,study:constructionStudy,clusterReport:constructionClusterReport,clusterSuggest:constructionClusterSuggest,adjust:constructionAdjust,suggest:constructionSuggest,overlay:constructionOverlay,lessons:constructionLessons,answer:constructionAnswer};
function productionPlan(d){
 const names={ring:"Ring",pendant:"Anheng",earrings:"Øredobber",bracelet:"Armbånd"},metals={gold:"Gult gull",silver:"Sølv",rose:"Roségull"},stones={emerald:"Smaragd",ruby:"Rubin",sapphire:"Safir",diamond:"Diamant",...Object.fromEntries(Object.entries(studioGems).map(([id,g])=>[id,g.name]))},types={link:"Lenke",chain:"Kjedesegment",clasp:"Karabinlås",pearl:"Perle",charm:"Hengende dekor",connector:"Forbindelsesring"};
 const pair=d.type==="earrings", copies=p=>pair&&(!p.side||p.side==="both")?2:1, n=pair?2:1, materials=[],steps=[],tools=new Set(["Måleverktøy","Arbeidsunderlag","Øyevern"]), notes=[];
 function add(label,count,unit,detail){const prev=materials.find(x=>x.label===label&&x.unit===unit&&x.detail===detail);if(prev)prev.count+=count;else materials.push({label,count,unit,detail})}
 function step(id,title,check,ts=[]){steps.push({id,title,check});ts.forEach(t=>tools.add(t))}
 add((metals[d.metal]||"Metall")+" – emne",n,"emner","Legering, tykkelse og faktisk emnemål må bestemmes.");
 step("measure","Fastsett fysiske mål og materialvalg","Bekreft mål, legering, passform og sammenføyningsmetode. Skisseenheter er ikke millimeter.");
 step("mockup","Lag prøvemodell og kontroller proporsjoner","Kontroller passform, vektfordeling og tilgjengelighet før bearbeiding.");
 if(pair)add("Øredobbefeste",2,"stk","Velg kompatibelt feste og kontroller hudkontakt.");
 if(d.type==="pendant")add("Oppheng til anheng",1,"stk","Kontroller åpning og kjedekompatibilitet.");
 if(d.type==="bracelet")notes.push("Velg lukket eller åpningsbar konstruksjon; lås og sikkerhet må avklares.");
 const settings={bezel:"Sarg",prong:"Klør"};
 function stone(p,count,detail){if(!stones[p.stone])return;add(stones[p.stone],count,"stk",detail+"; størrelse og slip må måles fysisk.");add(settings[p.setting]||"Steininnfatning",count,"stk", "Tilpasses den faktiske steinen.");const m=mountNormalize(p.mount);if(m)notes.push(detail+": "+(p.setting==="prong"?m.count+" klør per stein; ":"sarg; ")+"relativ metallbredde "+m.wall+", høyde "+m.height+". Fysiske mål og feste må verifiseres.")}
 stone(d,d.type==="bracelet"?3:n,"Hovedstein");
 if(stones[d.accent])notes.push("Aksentstein "+stones[d.accent]+": antall og innfatning må avklares fra detaljtegning.");
 for(const p of d.components||[])stone(p,copies(p),"Ekstrastein");
 if(d.gemCluster){const c=clusterNormalize(d.gemCluster);for(const p of c.stones)stone(p,copies(c),"Komposisjonsstein");if(c.stones.length)notes.push("Steinkomposisjon: kontroller innfatningsplass, bæring og forbindelser fysisk.");}
 for(const p of d.parts||[])if(types[p.kind])add(types[p.kind]+(p.kind==="pearl"?"":" – "+(metals[p.metal]||metals[d.metal]||"metall")),copies(p),"stk","Skissekomponent; dimensjon og feste må kontrolleres.");
 step("base","Klargjør og form grunnkonstruksjonen","Kontroller mål, kanter og forbindelser før dekorarbeid.",["Gullsmedsag","Fil","Egnet formverktøy"]);
 const special={enamelPanel:["Emaljepanel","Emaljering"],engraving:["Gravering","Gravering"],filigree:["Filigran","Filigranarbeid"],forming:["Formet dekor","Metallforming"],casting:["Støpt dekor","Støpeplan"],customOrnament:["Egendesignet ornament","Ornamentarbeid"]};
 for(const [key,[label,op]] of Object.entries(special)){
 const items=key==="customOrnament"?[d.customOrnament,...(d.extraOrnaments||[])].filter(Boolean):d[key]?[d[key]]:[];
 for(const p of items)add(label,copies(p),"motiver","Materialmengde, teknikk og innfesting må fastsettes.");
 if(items.length)step(key,op+" – planlegg og prøv på testemne","Bekreft kompatibilitet, arbeidsmiljø og rekkefølge med faglærer.");
 }
 if(d.enamel&&d.enamel!=="none"&&!d.enamelPanel){add("Emalje",null,"uavklart","Farge: "+d.enamel+"; mengde og system må avklares.");step("enamel","Planlegg emaljearbeid","Kontroller metallkompatibilitet og faglig godkjent prosess.");}
 if((d.ornament&&d.ornament!=="none")||d.inscription)step("surfaceDecor","Planlegg standarddekor og inskripsjon","Kontroller detaljtegning, plassering og metode.");
 step("assembly","Kontroller sammenføyninger og festedeler","Velg faglig forsvarlig metode; kontroller alle forbindelser før følsomme materialer monteres.",["Lupe","Egnet holdeverktøy"]);
 if(materials.some(x=>x.label==="Sarg"||x.label==="Klør"||x.label==="Steininnfatning"))step("setting","Tilpass innfatninger og monter steiner","Kontroller steinens sårbarhet og innfatning med faglærer.",["Innfatningsverktøy","Lupe"]);
 step("finish","Utfør tilpasset overflatebehandling","Beskytt sårbare materialer; velg egnet finish og kontroller skarpe kanter.",["Egnet poler- eller slipeverktøy"]);
 step("review","Sluttkontroll og dokumentasjon","Kontroller passform, feste, kanter og faktisk materialliste. Krever fysisk vurdering.");
 notes.push("Arbeidsrekkefølgen er et utgangspunkt, ikke en detaljert fremstillingsoppskrift. Varme, støp, kjemikalier og maskiner krever egnet opplæring og utstyr.");
 return {type:names[d.type]||"Smykke",materials,steps,tools:[...tools],notes};
}
const productionLessons=[{"id":"measure","q":"Hva må avklares før innkjøp av metall?","choices":["Faktiske mål og legering","Bare skissefargen","Antall SVG-filer"],"answer":0,"why":"Skisseenheter kan ikke brukes som fysiske mål."},{"id":"stones","q":"Hva må tilpasses en virkelig stein?","choices":["Prosjektnavnet","Innfatning og steinmål","Kun bakgrunnsfargen"],"answer":1,"why":"Innfatning må passe den konkrete steinen."},{"id":"sequence","q":"Hva kan endre arbeidsrekkefølgen?","choices":["Ingenting","Bare elevens navn","Varmefølsomme materialer og sammenføyningsmetode"],"answer":2,"why":"Materialenes egenskaper påvirker når operasjoner kan utføres."},{"id":"pair","q":"Hva må materiallisten for et par øredobber skille mellom?","choices":["Komponenter på én side og på begge sider","Kun gull og sølv","Kun store og små bilder"],"answer":0,"why":"Komponentenes sidevalg bestemmer antall."},{"id":"estimate","q":"Hvordan behandles ukjent metallmengde?","choices":["Angi tilfeldig gramvekt","Merk den som uavklart til måling","Sett den alltid til null"],"answer":1,"why":"Ukjent mengde må avklares før innkjøp."},{"id":"review","q":"Er en fullført digital plan en fysisk godkjenning?","choices":["Ja, ved eksport","Ja, uten varsler","Nei, fysisk kontroll gjenstår"],"answer":2,"why":"Planen dokumenterer forberedelser, ikke utført arbeid."}];
const production={plan:productionPlan,lessons:productionLessons,answer:(id,i)=>{const l=productionLessons.find(l=>l.id===id);return l&&Number.isInteger(i)&&i>=0&&i<3?{correct:i===l.answer,why:l.why}:null}};
function calculateProduction(plan,raw={}){
 const number=(v,min,max)=>v===null||v===undefined||v===""||typeof v==="boolean"||!Number.isFinite(Number(v))||Number(v)<min||Number(v)>max?null:Number(v);
 const mode=raw.mode==="ring"&&plan.type==="Ring"?"ring":"volume",v=number(raw.volume,0.001,1000000),diameter=number(raw.diameter,1,100),width=number(raw.width,.01,100),thickness=number(raw.thickness,.01,30),density=number(raw.density,.01,30),allowance=number(raw.allowance,0,100),price=number(raw.metalPrice,0,1000000),hours=number(raw.hours,0,10000),rate=number(raw.rate,0,1000000),overhead=number(raw.overhead,0,100000000),margin=number(raw.margin,0,95),tax=number(raw.tax,0,100);
 const volume=mode==="ring"?(diameter===null||width===null||thickness===null?null:Math.PI*thickness*(diameter+thickness)*width):v;
 const mass=volume===null||density===null?null:volume*density/1000;
 const purchaseMass=mass===null||allowance===null?null:mass*(1+allowance/100);
 const metal=purchaseMass===null||price===null?null:purchaseMass*price;
 const rows=plan.materials.slice(1).map((p,i)=>{const unitPrice=number(raw.prices?.[i],0,100000000),quantity=p.count===null?number(raw.quantities?.[i],.001,1000000):p.count;return {...p,quantity,unitPrice,cost:quantity===null||unitPrice===null?null:quantity*unitPrice}});
 const extras=number(raw.extras,0,100000000),labor=hours===null||rate===null?null:hours*rate;
 const unresolved=[];
 if(metal===null)unresolved.push("Grunnmetall: mål/volum, tetthet, reserve eller grampris mangler.");
 for(const row of rows)if(row.cost===null)unresolved.push(row.label+": mengde eller pris mangler.");
 if(extras===null)unresolved.push("Andre materialer og ulistede komponenter må budsjetteres.");
 if(labor===null)unresolved.push("Arbeidstid eller timekostnad mangler.");
 if(overhead===null)unresolved.push("Indirekte kostnad mangler.");
 if(raw.confirmExtras!==true)unresolved.push("Kontroller at alle ulistede materialer, aksentsteiner og tillegg er med.");
 const knownCost=(metal??0)+rows.reduce((s,r)=>s+(r.cost??0),0)+(extras??0)+(labor??0)+(overhead??0);
 const cost=unresolved.length?null:knownCost,net=cost===null||margin===null?null:cost/(1-margin/100),gross=net===null||tax===null?null:net*(1+tax/100);
 return {mode,volume,mass,purchaseMass,metal,rows,extras,labor,overhead,knownCost,cost,net,gross,unresolved};
}
const calculationLessons=[{"id":"geometry","q":"Hvilke mål brukes i beregning av et enkelt ringbånd?","choices":["Fysisk innerdiameter, bredde og radiell tykkelse","Skissepikslene alene","Steinens farge"],"answer":0,"why":"Volumet gjelder et ideelt ringbånd med rektangulært tverrsnitt."},{"id":"density","q":"Hvor bør legeringens tetthet hentes fra?","choices":["Et tilfeldig bilde","Leverandørens materialdata eller måling","Metallfargen alene"],"answer":1,"why":"Legeringer med lik farge kan ha ulik tetthet."},{"id":"reserve","q":"Betyr 10 % innkjøpsreserve at 10 % metall går tapt?","choices":["Ja, alltid","Ja, for sølv","Nei, metall kan gjenvinnes eller brukes senere"],"answer":2,"why":"Reserve er ekstra innkjøpsmengde, ikke dokumentert tap."},{"id":"unknown","q":"Hva skjer med full kostnad hvis en steinpris er ukjent?","choices":["Den må stå uavklart","Steinen blir automatisk gratis","Prisen gjettes"],"answer":0,"why":"Ukjente kostnader må ikke forveksles med null."},{"id":"margin","q":"Kostnaden er 800 kr og ønsket margin er 20 %. Hva blir prisen før avgift?","choices":["960 kr","1 000 kr","820 kr"],"answer":1,"why":"800 / (1 − 0,20) = 1 000."},{"id":"tax","q":"Hva betyr en avgiftssats på 0 % i øvingskalkylen?","choices":["At alle smykker er avgiftsfrie","At selgeren er fritatt","At eleven har valgt null i dette regneeksempelet"],"answer":2,"why":"Avgiftsplikten må vurderes separat; kalkylen fastsetter ingen rettslig status."}];
const calculation={calculate:calculateProduction,lessons:calculationLessons,answer:(id,i)=>{const l=calculationLessons.find(l=>l.id===id);return l&&Number.isInteger(i)&&i>=0&&i<3?{correct:i===l.answer,why:l.why}:null}};
function atelierNormalize(raw,normalizeDesign){
 const x=raw&&typeof raw==="object"?raw:{}, str=(v,max=100)=>typeof v==="string"?v.trim().slice(0,max):"", id=v=>typeof v==="string"&&/^[a-zA-Z0-9_-]{1,80}$/.test(v)?v:"", list=(v,max)=>Array.isArray(v)?v.slice(0,max):[], numeric=v=>typeof v==="number"&&Number.isFinite(v)&&v>=0&&v<=1e9?v:null, unique=(rows)=>{const seen=new Set();return rows.filter(r=>r.id&&!seen.has(r.id)&&seen.add(r.id))};
 const suppliers=unique(list(x.suppliers,50).filter(v=>v&&typeof v==="object").map(v=>({id:id(v.id),name:str(v.name),contact:str(v.contact,200)})).filter(v=>v.name));
 const stock=unique(list(x.stock,100).filter(v=>v&&typeof v==="object").map(v=>({id:id(v.id),name:str(v.name),unit:str(v.unit,40),quantity:numeric(v.quantity),supplier:suppliers.some(s=>s.id===v.supplier)?v.supplier:""})).filter(v=>v.name&&v.unit&&v.quantity!==null));
 const projects=unique(list(x.projects,50).filter(v=>v&&typeof v==="object"&&v.design&&typeof v.design==="object").map(v=>{
 const design=normalizeDesign(v.design),plan=productionPlan(design),r=v.inputs&&typeof v.inputs==="object"?v.inputs:{}, val=z=>typeof z==="string"?z.slice(0,40):typeof z==="number"&&Number.isFinite(z)?String(z):"";
 const inputs=Object.fromEntries(["diameter","width","thickness","volume","density","allowance","metalPrice","extras","hours","rate","overhead","margin","tax"].map(k=>[k,val(r[k])]));
 inputs.mode=r.mode==="ring"&&plan.type==="Ring"?"ring":"volume";inputs.confirmExtras=r.confirmExtras===true;
 inputs.prices=plan.materials.slice(1).map((_,i)=>val(r.prices?.[i]));inputs.quantities=plan.materials.slice(1).map((p,i)=>p.count===null?val(r.quantities?.[i]):null);
 const units=["g",...plan.materials.slice(1).map(p=>p.unit==="uavklart"?"":p.unit)];
 const mappings=units.map((u,i)=>stock.some(s=>s.id===v.mappings?.[i]&&u&&s.unit===u)?v.mappings[i]:"");
 return {id:id(v.id),name:str(v.name)||plan.type,collection:str(v.collection)||"Uten kolleksjon",quantity:Number.isInteger(v.quantity)&&v.quantity>=1&&v.quantity<=1000?v.quantity:1,design,inputs,mappings};
 }));
 return {projects,suppliers,stock};
}
function atelierSummary(state,collection=""){
 const projects=state.projects.filter(p=>!collection||p.collection===collection),lines=[],results=[],demand=new Map();let knownCost=0,units=0;
 for(const p of projects){const plan=productionPlan(p.design),c=calculateProduction(plan,p.inputs),n=p.quantity;units+=n;knownCost+=c.knownCost*n;results.push({id:p.id,name:p.name,quantity:n,cost:c.cost===null?null:c.cost*n,net:c.net===null?null:c.net*n,gross:c.gross===null?null:c.gross*n});
 const materialRows=[{label:plan.materials[0].label,unit:"g",quantity:c.purchaseMass},...c.rows];
 materialRows.forEach((r,i)=>{const unit=r.unit==="uavklart"?"":r.unit,quantity=r.quantity===null?null:r.quantity*n,stock=state.stock.find(s=>s.id===p.mappings[i]&&unit&&s.unit===unit);lines.push({project:p.id,label:r.label,unit,quantity,stock:stock?.id||""});if(stock){const d=demand.get(stock.id)||{quantity:0,unknown:false};if(quantity===null)d.unknown=true;else d.quantity+=quantity;demand.set(stock.id,d)}});
 }
 const total=k=>results.every(p=>p[k]!==null)?results.reduce((s,p)=>s+p[k],0):null;
 return {units,knownCost,cost:total("cost"),net:total("net"),gross:total("gross"),results,lines,inventory:state.stock.map(s=>{const d=demand.get(s.id)||{quantity:0,unknown:false};return {...s,required:d.unknown?null:d.quantity,knownRequired:d.quantity,shortage:d.unknown?null:Math.max(0,d.quantity-s.quantity)}}),unmapped:lines.filter(l=>!l.stock||l.quantity===null).length};
}
const atelierLessons=[{"id":"series","q":"Hva betyr tre produksjonsenheter av en modell som er et øredobbpar?","choices":["Tre par","Tre enkeltøredobber","Ett par"],"answer":0,"why":"Antallet gjelder hele designmodellen."},{"id":"inventory","q":"Når kan to materialbehov slås sammen i lageroversikten?","choices":["Når fargen ligner","Når samme kontrollerte vare og enhet er valgt","Når begge er dyre"],"answer":1,"why":"Vareidentitet og enhet må samsvare."},{"id":"shortage","q":"Lageret har 8 g og planlagt innkjøpsbehov er 12 g. Hva mangler?","choices":["20 g","8 g","4 g"],"answer":2,"why":"12 − 8 = 4 g, dersom samme vare brukes."},{"id":"unknown","q":"En modell har ukjent kostnad. Hva kan kolleksjonen vise?","choices":["Et kjent delbeløp, men ikke full kostnad","En garantert total","Null kostnad for modellen"],"answer":0,"why":"Ukjent er ikke null."},{"id":"supplier","q":"Hva bør kontrolleres før en leverandørvare knyttes til en modell?","choices":["Bare navnets lengde","Legering, spesifikasjon og innkjøpsenhet","Bare logoen"],"answer":1,"why":"Varen må oppfylle prosjektets faktiske krav."},{"id":"batch","q":"Hva betyr en planlagt serie i atelieret?","choices":["At lageret er trukket automatisk","At alle smykkene er fysisk godkjent","Et budsjettert behov, ikke utført produksjon"],"answer":2,"why":"En plan er ikke en lagertransaksjon eller fysisk kontroll."}];
const atelier={normalize:atelierNormalize,summary:atelierSummary,lessons:atelierLessons,answer:(id,i)=>{const l=atelierLessons.find(l=>l.id===id);return l&&Number.isInteger(i)&&i>=0&&i<3?{correct:i===l.answer,why:l.why}:null}};
function businessNormalize(raw,normalizeDesign){
 const x=raw&&typeof raw==="object"?raw:{},str=(v,n=100)=>typeof v==="string"?v.trim().slice(0,n):"",id=v=>typeof v==="string"&&/^[a-zA-Z0-9_-]{1,80}$/.test(v)?v:"",list=(v,n)=>Array.isArray(v)?v.slice(0,n):[],unique=rows=>{const seen=new Set();return rows.filter(p=>p.id&&!seen.has(p.id)&&seen.add(p.id))},money=v=>Number.isSafeInteger(v)&&v>=0&&v<=1e10?v:null;
 const date=v=>{if(typeof v!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(v))return "";const t=Date.parse(v+"T00:00:00Z");return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===v?v:""};
 const products=unique(list(x.products,50).filter(p=>p&&typeof p==="object"&&p.design&&typeof p.design==="object").map(p=>({id:id(p.id),source:id(p.source),name:str(p.name)||"Smykke",collection:str(p.collection),description:str(p.description,500),design:normalizeDesign(p.design),photo:root.JewelryPhoto.normalize(p.photo),cost:money(p.cost),net:money(p.net),gross:money(p.gross)})));
 const orders=unique(list(x.orders,100).filter(o=>o&&typeof o==="object").map(o=>({id:id(o.id),product:id(o.product),title:str(o.title)||"Smykke",customer:str(o.customer,80),quantity:Number.isInteger(o.quantity)&&o.quantity>=1&&o.quantity<=1000?o.quantity:1,due:date(o.due),status:["quote","accepted","production","delivered","cancelled"].includes(o.status)?o.status:"quote",cost:money(o.cost),net:money(o.net),gross:money(o.gross)})).filter(o=>o.product&&o.customer&&o.due&&o.net!==null&&o.gross!==null&&o.gross>=o.net));
 return {products,orders};
}
function businessProduct(project,id,photo,normalizeDesign){
 const design=normalizeDesign(project.design),c=calculateProduction(productionPlan(design),project.inputs),cents=v=>v===null||!Number.isFinite(v)||v<0||v>1e8?null:Math.round(v*100);
 return {id,source:project.id,name:project.name,collection:project.collection,description:"",design,photo:root.JewelryPhoto.normalize(photo),cost:cents(c.cost),net:cents(c.net),gross:cents(c.gross)};
}
function businessQuote(product,id,customer,quantity,due){
 if(!product||product.net===null||product.gross===null||!Number.isInteger(quantity)||quantity<1||quantity>1000||typeof customer!=="string"||!customer.trim()||typeof due!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(due))return null;
 const t=Date.parse(due+"T00:00:00Z");if(!Number.isFinite(t)||new Date(t).toISOString().slice(0,10)!==due)return null;
 return {id,product:product.id,title:product.name,customer:customer.trim().slice(0,80),quantity,due,status:"quote",cost:product.cost,net:product.net,gross:product.gross};
}
function businessTransition(state,id,next){
 const allowed={quote:["accepted","cancelled"],accepted:["production","cancelled"],production:["delivered"],delivered:[],cancelled:[]};
 const order=state.orders.find(o=>o.id===id);if(!order||!allowed[order.status]?.includes(next))return null;
 return {...state,orders:state.orders.map(o=>o.id===id?{...o,status:next}:o)};
}
function businessSummary(state){
 const open=state.orders.filter(o=>["accepted","production"].includes(o.status)),delivered=state.orders.filter(o=>o.status==="delivered"),quotes=state.orders.filter(o=>o.status==="quote");
 const sum=(rows,key)=>rows.every(o=>o[key]!==null)?rows.reduce((s,o)=>s+o[key]*o.quantity,0):null;
 const revenue=sum(delivered,"net"),cost=sum(delivered,"cost");
 return {products:state.products.length,quotes:quotes.length,open:open.length,delivered:delivered.length,quotedNet:sum(quotes,"net"),openNet:sum(open,"net"),deliveredNet:revenue,deliveredGross:sum(delivered,"gross"),deliveredCost:cost,result:cost===null||revenue===null?null:revenue-cost,calendar:[...open].sort((a,b)=>a.due.localeCompare(b.due)||a.id.localeCompare(b.id))};
}
const businessLessons=[{"id":"snapshot","q":"Hvorfor lagres prisen i tilbudet når det opprettes?","choices":["Senere katalogendringer skal ikke endre tilbudet","For å fjerne materialkostnaden","For å endre lageret"],"answer":0,"why":"Tilbudet skal beholde sine egne vilkår."},{"id":"revenue","q":"Når regnes en øvingsordre som levert i simulatoren?","choices":["Når katalogen åpnes","Når ordren er markert levert etter produksjon","Når tilbudet opprettes"],"answer":1,"why":"Et tilbud er ikke gjennomført salg."},{"id":"calendar","q":"Hva viser produksjonskalenderen?","choices":["Automatisk bekreftet kapasitet","Alle tidligere tilbud","Aksepterte og påbegynte ordre sortert etter leveringsdato"],"answer":2,"why":"Kalenderen er en plan, ikke en kapasitetsgaranti."},{"id":"image","q":"Hvordan skal en digital smykkeillustrasjon presenteres?","choices":["Merket som konseptillustrasjon","Som et ekte produktfoto","Som bevis på fysisk kvalitet"],"answer":0,"why":"Kunden må kunne skille konsept og fysisk produkt."},{"id":"tax","q":"Hvilket beløp brukes i den forenklede resultatkalkylen?","choices":["Totalpris inkludert valgt avgift","Salgsinntekt før valgt avgift minus budsjettert kostnad","Bare metallkostnaden"],"answer":1,"why":"Avgiftspåslaget er ikke en del av nettoinntekten."},{"id":"privacy","q":"Hvilke kundedata bør brukes i denne øvingen?","choices":["Virkelige betalingskort","Virkelige personnummer","Fiktive kundenavn eller koder"],"answer":2,"why":"Simulatoren krever ikke reelle kundeopplysninger."}];
const business={normalize:businessNormalize,product:businessProduct,quote:businessQuote,transition:businessTransition,summary:businessSummary,lessons:businessLessons,answer:(id,i)=>{const l=businessLessons.find(l=>l.id===id);return l&&Number.isInteger(i)&&i>=0&&i<3?{correct:i===l.answer,why:l.why}:null}};
function operationsDate(v){if(typeof v!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(v))return "";const t=Date.parse(v+"T00:00:00Z");return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===v?v:""}
function operationsNormalize(raw){
 const x=raw&&typeof raw==="object"?raw:{},str=(v,n=100)=>typeof v==="string"?v.trim().slice(0,n):"",id=v=>typeof v==="string"&&/^[a-zA-Z0-9_-]{1,80}$/.test(v)?v:"",list=(v,n)=>Array.isArray(v)?v.slice(0,n):[],unique=(rows,key="id")=>{const seen=new Set();return rows.filter(p=>p[key]&&!seen.has(p[key])&&seen.add(p[key]))},money=v=>Number.isSafeInteger(v)&&v>=0&&v<=1e12?v:null,qty=v=>typeof v==="number"&&Number.isFinite(v)&&v>=0&&v<=1e9?v:null,month=v=>typeof v==="string"&&/^\d{4}-(0[1-9]|1[0-2])$/.test(v)?v:"";
 const periods=unique(list(x.periods,60).filter(Boolean).map(p=>({month:month(p.month),income:money(p.income),expense:money(p.expense),capacity:qty(p.capacity)})),"month");
 const stock=unique(list(x.stock,100).filter(Boolean).map(p=>({id:id(p.id),source:id(p.source),name:str(p.name),unit:str(p.unit,40),opening:qty(p.opening)})).filter(p=>p.name&&p.unit&&p.opening!==null));
 const events=unique(list(x.events,1000).filter(Boolean).map(p=>({id:id(p.id),date:operationsDate(p.date),kind:["income","expense","receipt","purchase","use"].includes(p.kind)?p.kind:"",note:str(p.note,200),amount:money(p.amount),order:id(p.order),item:id(p.item),quantity:qty(p.quantity),net:money(p.net)})).filter(p=>p.date&&p.kind&&p.amount!==null&&(p.kind==="receipt"?p.order&&p.net!==null&&p.net<=p.amount:p.kind==="purchase"||p.kind==="use"?stock.some(s=>s.id===p.item)&&p.quantity>0&&(p.kind!=="use"||p.amount===0):true)));
 const seenReceipts=new Set(),validEvents=[],balances=new Map(stock.map(s=>[s.id,s.opening]));
 for(const e of events){if(e.kind==="receipt"){if(seenReceipts.has(e.order))continue;seenReceipts.add(e.order)}if(e.kind==="purchase"||e.kind==="use"){const current=balances.get(e.item),next=current+(e.kind==="purchase"?e.quantity:-e.quantity);if(next< -1e-8||next>1e9)continue;balances.set(e.item,Math.max(0,next))}validEvents.push(e)}
 const capacity=unique(list(x.capacity,100).filter(Boolean).map(p=>({id:id(p.id),order:id(p.order),month:month(p.month),hours:qty(p.hours)})).filter(p=>p.order&&p.month&&p.hours!==null),"order");
 return {opening:money(x.opening),periods,stock,events:validEvents,capacity};
}
function operationsAdd(state,event,business){
 if(state.events.length>=1000||!event||state.events.some(e=>e.id===event.id))return null;
 let e={...event};
 if(e.kind==="receipt"){const o=business.orders.find(o=>o.id===e.order&&o.status==="delivered");if(!o||state.events.some(x=>x.kind==="receipt"&&x.order===o.id))return null;e={...e,amount:o.gross*o.quantity,net:o.net*o.quantity,note:o.title}}
 const n=operationsNormalize({...state,events:[...state.events,e]});
 return n.events.length===state.events.length+1?n:null;
}
function operationsSummary(state,business,month){
 const p=state.periods.find(p=>p.month===month)||{},events=state.events.filter(e=>e.date.slice(0,7)===month),income=e=>["income","receipt"].includes(e.kind)?e.amount:0,expense=e=>["expense","purchase"].includes(e.kind)?e.amount:0;
 const sum=(rows,fn)=>rows.reduce((s,e)=>s+fn(e),0),incoming=sum(events,income),outgoing=sum(events,expense),prior=state.events.filter(e=>e.date.slice(0,7)<month),opening=state.opening===null?null:state.opening+sum(prior,income)-sum(prior,expense),closing=opening===null?null:opening+incoming-outgoing;
 const receipts=events.filter(e=>e.kind==="receipt"),sales=sum(receipts,e=>e.net),orders=business.orders.filter(o=>["accepted","production"].includes(o.status)),planned=state.capacity.filter(c=>c.month===month&&orders.some(o=>o.id===c.order)),hours=sum(planned,c=>c.hours),unplanned=orders.filter(o=>o.due.slice(0,7)===month&&!state.capacity.some(c=>c.order===o.id)).length;
 const stock=state.stock.map(s=>({...s,balance:s.opening+sum(state.events.filter(e=>e.item===s.id),e=>e.kind==="purchase"?e.quantity:e.kind==="use"?-e.quantity:0)}));
 return {month,opening,incoming,outgoing,closing,budgetIncome:p.income??null,budgetExpense:p.expense??null,incomeVariance:p.income==null?null:incoming-p.income,expenseVariance:p.expense==null?null:p.expense-outgoing,sales,receipts:receipts.length,capacity:p.capacity??null,hours,remaining:p.capacity==null?null:p.capacity-hours,unplanned,stock,events};
}
const operationsLessons=[{"id":"cash","q":"Hvorfor kan omsetning og innbetaling avvike?","choices":["Betalingen kan komme i en annen periode","Alle tilbud betales straks","Omsetning er alltid lik lager"],"answer":0,"why":"Likviditet følger faktiske eller simulerte betalingsdatoer."},{"id":"purchase","q":"Hva skjer ved et simulert kontantinnkjøp av metall?","choices":["Bare lageret endres","Lageret øker og kontantbeholdningen reduseres","Salget øker automatisk"],"answer":1,"why":"Et kontantkjøp gir både varetilgang og utbetaling."},{"id":"use","q":"Gir uttak fra et allerede betalt materiallager en ny kontantutbetaling?","choices":["Alltid","Bare for gull","Nei, ikke i denne modellen"],"answer":2,"why":"Betalingen registreres ved innkjøp, ikke ved materialuttak."},{"id":"budget","q":"Innbetalinger er 800 kr mot budsjett 1 000 kr. Hva er avviket?","choices":["−200 kr","+200 kr","1 800 kr"],"answer":0,"why":"Faktisk innbetaling minus budsjettert innbetaling."},{"id":"capacity","q":"Hva betyr 35 planlagte timer mot 30 tilgjengelige?","choices":["5 timer ledig","5 timer over kapasitet","Ingen belastning"],"answer":1,"why":"Planen må justeres; estimert tid er ikke en garanti."},{"id":"receipt","q":"Hvordan hindres dobbeltregistrering av en betalt øvingsordre?","choices":["Slett produktkatalogen","Registrer samme ordre igjen","Knytt én innbetaling til ordre-ID"],"answer":2,"why":"En unik ordrekobling hindrer dobbel innbetaling i simulatoren."}];
const operations={normalize:operationsNormalize,add:operationsAdd,summary:operationsSummary,lessons:operationsLessons,answer:(id,i)=>{const l=operationsLessons.find(l=>l.id===id);return l&&Number.isInteger(i)&&i>=0&&i<3?{correct:i===l.answer,why:l.why}:null}};
const masterBanks={ornaments:ornamentLessons,composition:compositionLessons,construction:constructionLessons,production:productionLessons,calculation:calculationLessons,atelier:atelierLessons,business:businessLessons,operations:operationsLessons};
const masterStages=[{"id":"design","title":"Smykkekunst og konstruksjon","keys":["ornaments","composition","construction"],"task":"Lagre et design med eget ornament og minst én ekstra stein eller konstruksjonsdel.","route":"design","panel":""},{"id":"production","title":"Produksjon og kalkulasjon","keys":["production","calculation"],"task":"Lagre en produksjonsmappe med komplett kostnad, pris før avgift og pris inkl. valgt avgift.","route":"design","panel":"atelierLab"},{"id":"commerce","title":"Kolleksjon og smykkebedrift","keys":["atelier","business"],"task":"Planlegg minst to ulike smykketyper i samme kolleksjon med en kartlagt materiallinje per modell, og fullfør en simulert ordre.","route":"design","panel":"businessLab"},{"id":"operations","title":"Økonomi og driftsledelse","keys":["operations"],"task":"Registrer åpningsbeholdning, komplett månedsbudsjett, innkjøp og uttak av samme vare, en betalt levert ordre og en ordreplan.","route":"design","panel":"operationsLab"}].map(s=>({...s,questions:s.keys.flatMap(k=>masterBanks[k].map(q=>({...q,id:k+':'+q.id})))}));
const masterFinal={"id":"final","title":"Digital mesterprøve","task":"Bestå de fire nye spesialistprøvene og den tidligere avsluttende prøven.","route":"academy","panel":"curriculumExam","questions":[{"q":"En skisse har et tilsiktet overlapp mellom dekor og grunnemne. Hva er neste steg?","choices":["Forkast alltid skissen","Kontroller faktisk geometri og festemetode","Godkjenn automatisk"],"answer":1,"why":"Projeksjonskontroll kan ikke avgjøre fysisk styrke."},{"q":"Et ringbånd er beregnet til 5 g. Hva er innkjøpsmengden ved 12 % reserve?","choices":["5,6 g","6,2 g","5,12 g"],"answer":0,"why":"5 × 1,12 = 5,6 g."},{"q":"To øredobbpar trenger tre steiner per par. Hva er samlet behov?","choices":["Tre","Fire","Seks"],"answer":2,"why":"Antall designenheter multipliseres med behovet per enhet."},{"q":"En ukjent steinpris hindrer full kostnad. Hva bør du gjøre?","choices":["Registrer null uten grunnlag","Innhent pris og oppdater kalkylen","Bruk tilbudet likevel som bindende pris"],"answer":1,"why":"Ukjent pris er ikke en nullkostnad."},{"q":"To metaller har lik farge, men ulik legering. Kan lagerpostene slås sammen?","choices":["Nei, vareidentiteten må samsvare","Ja, fargen er nok","Ja, hvis samme enhet"],"answer":0,"why":"Spesifikasjon og enhet må begge samsvare."},{"q":"En levert simulert ordre er ennå ikke betalt. Hvor vises den?","choices":["Som kontantinnbetaling allerede","Som negativ lagerbeholdning","Som levert ordre, men ikke som registrert innbetaling"],"answer":2,"why":"Levering og betaling er separate hendelser."},{"q":"Planlagt produksjon overstiger kapasiteten. Hva bør du gjøre?","choices":["Ignorere planen","Justere timeplan eller leveringsløfte","Registrere fiktiv innbetaling"],"answer":1,"why":"Kapasitet og leveringsforpliktelser må avstemmes."},{"q":"Hva dokumenterer dette digitale mesterløpet?","choices":["Beståtte digitale prøver og oppgaver","Offentlig mesterbrev","Godkjent fysisk produksjon"],"answer":0,"why":"Dette er et internt læringsbevis, ikke en offentlig yrkeskvalifikasjon."}]};
function masterEvidence(ctx={}){
 const saved=Array.isArray(ctx.saved)?ctx.saved:[],a=ctx.atelier||{projects:[],stock:[]},b=ctx.business||{orders:[]},o=ctx.operations||{periods:[],events:[],capacity:[]};
 const complete=p=>{const c=calculateProduction(productionPlan(p.design),p.inputs);return c.cost!==null&&c.net!==null&&c.gross!==null};
 const mapped=p=>p.mappings.some((id,i)=>{if(!id)return false;const plan=productionPlan(p.design),c=calculateProduction(plan,p.inputs),u=i===0?"g":c.rows[i-1]?.unit,quantity=i===0?c.purchaseMass:c.rows[i-1]?.quantity;return quantity!==null&&quantity!==undefined&&a.stock.some(s=>s.id===id&&s.unit===u&&u!=="uavklart")});
 const groups=new Map();for(const p of a.projects){if(!complete(p)||!mapped(p))continue;const k=p.collection;if(!groups.has(k))groups.set(k,new Set());groups.get(k).add(p.design.type)}
 const delivered=b.orders.filter(p=>p.status==="delivered"),events=o.events;
 return {design:saved.some(d=>d.customOrnament&&((d.components?.length||0)+(d.parts?.length||0)>0)),production:a.projects.some(complete),commerce:[...groups.values()].some(s=>s.size>=2)&&delivered.length>0,operations:o.opening!==null&&o.opening!==undefined&&o.periods.some(p=>p.income!==null&&p.expense!==null&&p.capacity!==null)&&events.some(p=>p.kind==="purchase"&&events.some(e=>e.kind==="use"&&e.item===p.item))&&events.some(e=>e.kind==="receipt"&&delivered.some(d=>d.id===e.order&&e.amount===d.gross*d.quantity&&e.net===d.net*d.quantity))&&o.capacity.some(c=>b.orders.some(d=>d.id===c.order&&["accepted","production","delivered"].includes(d.status)))};
}
function masterNormalize(raw){
 const a=Array.isArray(raw)?raw:[],out=[];for(const s of masterStages){if(!a.includes(s.id))break;out.push(s.id)}if(out.length===masterStages.length&&a.includes("final"))out.push("final");return out;
}
function masterStatus(ctx,raw){
 const passed=masterNormalize(raw),e=masterEvidence(ctx),rows=masterStages.map((s,i)=>({...s,certified:passed.includes(s.id),evidence:e[s.id],ready:(i===0?ctx.foundation===true:passed.includes(masterStages[i-1].id))&&e[s.id]}));
 return [...rows,{...masterFinal,certified:passed.includes("final"),evidence:ctx.legacyFinal===true,ready:ctx.legacyFinal===true&&masterStages.every(s=>passed.includes(s.id))}];
}
function masterSubmit(ctx,raw,id,answers){
 const passed=masterNormalize(raw),s=masterStatus(ctx,passed).find(s=>s.id===id);if(!s||!s.ready)return{passed,status:"locked"};
 const q=s.questions;if(!Array.isArray(answers)||answers.length!==q.length||answers.some((v,i)=>!Number.isInteger(v)||v<0||v>=q[i].choices.length))return{passed,status:"incomplete"};
 const score=q.reduce((n,x,i)=>n+Number(x.answer===answers[i]),0);return{passed:score===q.length?masterNormalize([...passed,id]):passed,status:score===q.length?"passed":"retry",score,total:q.length};
}
function masterOverview(ctx,raw){const rows=masterStatus(ctx,raw),points=s=>s.questions.length+(s.id==="final"?0:1);return{rows,current:rows.filter(s=>s.certified).reduce((n,s)=>n+points(s),0),total:rows.reduce((n,s)=>n+points(s),0),badges:rows.filter(s=>s.certified).length}}
const masterPracticeDay=86400000;
const masterPracticeIntervals=[1,3,7,14,30];
function masterPracticeNormalize(raw){
 const out={};if(!raw||typeof raw!=='object'||Array.isArray(raw))return out;
 for(const s of [...masterStages,masterFinal])for(let i=0;i<s.questions.length;i++){const id=s.id+':'+i,a=raw[id];if(!a||typeof a!=='object')continue;
  const {attempts,correct,streak,last,due}=a;
  if([attempts,correct,streak,last,due].every(Number.isSafeInteger)&&attempts>=1&&attempts<=1000000&&correct>=0&&correct<=attempts&&streak>=0&&streak<=Math.min(correct,masterPracticeIntervals.length)&&last>=0&&due>=last&&due-last<=30*masterPracticeDay)out[id]={attempts,correct,streak,last,due};
 }return out;
}
function masterPracticeRecord(raw,id,correct,now){
 const out=masterPracticeNormalize(raw);if(typeof correct!=='boolean'||!Number.isSafeInteger(now)||now<0||now>Number.MAX_SAFE_INTEGER-30*masterPracticeDay||![...masterStages,masterFinal].some(s=>s.questions.some((_,i)=>id===s.id+':'+i)))return out;
 const prev=out[id]||{attempts:0,correct:0,streak:0,last:0,due:0};
 if(now<prev.last||prev.attempts>=1000000)return out;
 // Early voluntary repetitions are recorded but do not accelerate the interval ladder.
 const streak=correct?(now>=prev.due?Math.min(prev.streak+1,masterPracticeIntervals.length):prev.streak):0;
 const due=correct?(now>=prev.due?now+masterPracticeIntervals[Math.max(0,streak-1)]*masterPracticeDay:prev.due):now;
 out[id]={attempts:prev.attempts+1,correct:prev.correct+Number(correct),streak,last:now,due};return out;
}
function masterPracticeQueue(profile,history,now){
 const h=masterPracticeNormalize(history),out=[];
 for(const s of [...masterStages,masterFinal])s.questions.forEach((q,i)=>{const id=s.id+':'+i,record=h[id],gap=profile?.[s.id]?.[i]===false;if(gap||record)out.push({s,q,i,id,record,gap,due:!record||record.due<=now})});
 return out.sort((a,b)=>Number(b.due)-Number(a.due)||(a.record?.due||0)-(b.record?.due||0));
}
const masterPracticeVariants=Object.freeze({
 'design:0':{q:'En rosett består av seks like blader fordelt jevnt rundt en midtstein. Hvilket prinsipp beskriver plasseringen?',choices:['Rotasjonssymmetri','Tilfeldig asymmetri','Perspektivisk forkortning'],answer:0,why:'Bladene gjentas ved rotasjon rundt rosettens sentrum.'},
 'design:1':{q:'To øredobber er speilbilder av hverandre. Hvilken geometrisk operasjon forbinder motivene?',choices:['Skalering','Speiling om en akse','Bare parallellforskyvning'],answer:1,why:'Speiling plasserer tilsvarende punkter på motsatt side av en akse.'},
 'design:2':{q:'En bord langs et armbånd består av det samme bladmotivet med jevne mellomrom. Hva skaper rytmen?',choices:['Metallets tetthet','Steinenes brytningsindeks','Gjentakelse langs borden'],answer:2,why:'Friserytmen oppstår når en motivenhet gjentas langs en retning.'},
 'design:3':{q:'En designer gjør åpningene mellom metallmotivene større uten å endre motivene. Hva er endret?',choices:['Det negative rommet','Metallets karat','Steinens hardhet'],answer:0,why:'Åpningene mellom formene er komposisjonens negative rom.'},
 'design:4':{q:'Et bladmotiv beholdes, men hvert andre blad er mindre og rotert. Hva er designgrepet?',choices:['Mineralidentifikasjon','Variasjon i skala og retning','Endring av legering'],answer:1,why:'Skala og retning kan varieres innenfor samme motivfamilie.'},
 'design:5':{q:'En digital brosje har svært tynne forbindelser mellom ornamentene. Hva bør vurderes før fysisk fremstilling?',choices:['Bare bakgrunnsfargen','Bare antallet blader','Dimensjoner, forbindelser og materialegenskaper'],answer:2,why:'En digital visning alene dokumenterer ikke mekanisk holdbarhet.'},
 "design:6":{"q":"En stor mørk stein på venstre side av et anheng skal balanseres uten speiling. Hvilket grep kan fungere?","choices":["Fjern all dekor","Fordel flere mindre kontrasterende elementer på høyre side","Krev identisk geometri"],"answer":1,"why":"Ulik form og størrelse kan gi tilsvarende opplevd visuell vekt."},
 "design:7":{"q":"En stein beholdes på 6 mm, mens ringbåndet økes fra 2 til 4 mm i bredde. Hva har endret seg?","choices":["Legeringens tetthet","Steinens hardhet","Forholdet mellom stein og bånd"],"answer":2,"why":"Forholdet mellom dimensjonene endres selv om steinen er uendret."},
 "design:8":{"q":"Et halskjede har vekselvis korte og lange avstander mellom like perler. Hva gir dette?","choices":["En rytme med gjenkjennelig variasjon","En ny legering","En fysisk styrkeberegning"],"answer":0,"why":"Systematisk variasjon i avstand skaper visuell rytme."},
 "design:9":{"q":"En hovedstein forsvinner visuelt blant like sterke aksenter. Hvilket grep styrker fokuset?","choices":["Øk alle aksentene like mye","Demp kontrasten i aksentene","Skjul hovedsteinen"],"answer":1,"why":"Et tydelig hierarki krever forskjell i visuell vekt."},
 "design:10":{"q":"To sølvflater har samme fargetone, men én er polert og én børstet. Hvilket virkemiddel oppstår?","choices":["Ingen visuell forskjell","Endret metallfinhet","Overflatekontrast"],"answer":2,"why":"Refleksjon og tekstur kan skape kontrast uten ny farge."},
 "design:11":{"q":"Et tett ornamentmønster er vanskelig å avlese. Hva kan bedre lesbarheten?","choices":["Skape tydelige åpninger mellom motivene","Fylle alle åpninger","Øke alle motivene samtidig"],"answer":0,"why":"Mellomrom kan avgrense motivene og klargjøre hierarkiet."},
 "design:12":{"q":"En designer bruker et tredelsrutenett, men velger til slutt sentrert dekor. Hva viser dette?","choices":["Rutenettet måler vekten","Rutenettet er et hjelpemiddel, ikke et krav","Sentrert dekor er ugyldig"],"answer":1,"why":"Komposisjonsguider støtter utforskning, men dikterer ikke løsningen."},
 "design:13":{"q":"En digital brosje ser balansert ut, men har en tung stein på én side. Hva må undersøkes separat?","choices":["Bildets filnavn","Antall farger","Fysisk tyngdepunkt og hvordan brosjen sitter"],"answer":2,"why":"Visuell balanse dokumenterer ikke fysisk vektfordeling."},
 "design:14":{"q":"To grove kontrollsoner for ulike steiner overlapper på skjermen. Hva kan du konkludere med?","choices":["Mulig geometrisk konflikt som må undersøkes","Steinene er nødvendigvis knust","Innfatningen er fysisk godkjent"],"answer":0,"why":"Kontrollsoner er forenklede omhyllinger, ikke eksakte modeller."},
 "design:15":{"q":"To kontrollsirkler har radier 4 og 3 mm og senteravstand 6 mm. Hva viser den idealiserte avstanden?","choices":["1 mm klaring","1 mm overlapp i projeksjonen","7 mm klaring"],"answer":1,"why":"6 − (4 + 3) = −1 mm; kontrollsonene overlapper."},
 "design:16":{"q":"En dekor ligger over en metallplate i toppvisningen. Hvordan undersøker du om delene faktisk kolliderer?","choices":["Sammenlign fargene","Sjekk bare bredden i toppvisningen","Undersøk høyder, snitt og faktisk geometri"],"answer":2,"why":"Overlapp i toppvisningen kan skyldes at delene ligger på ulike nivåer."},
 "design:17":{"q":"To nabomotiver overlapper uønsket i skissen. Hvilken justering er mest direkte?","choices":["Flytt eller reduser ett motiv","Bytt prosjektnavn","Endre metallprisen"],"answer":0,"why":"Plassering og størrelse påvirker den geometriske klaringen."},
 "design:18":{"q":"Et loddefeste er tegnet med bevisst kontakt mellom to komponenter. Er kontakten nødvendigvis en designfeil?","choices":["Ja, alle deler må ha mellomrom","Nei, kontakt kan være tilsiktet, men festet må vurderes","Ja, hvis delene er av sølv"],"answer":1,"why":"Sammenføyninger krever ofte kontakt; fysisk gjennomførbarhet må kontrolleres."},
 "design:19":{"q":"Alle kontrollsirklene i en ringmodell har klaring. Hva kan fortsatt være uavklart?","choices":["Om modellen har et navn","Om kontrollsirklene er synlige","Om ringen tåler bruk og har riktig passform"],"answer":2,"why":"Klaringskontroll alene dokumenterer ikke mekanisk styrke eller passform."},
 "production:0":{"q":"En skisse viser et ringbånd med bredde 40 skjermenheter. Hva må avklares før metall bestilles?","choices":["Fysisk bredde, tykkelse, diameter og legering","Skjermens lysstyrke","Bakgrunnsfargen"],"answer":0,"why":"Skjermenheter alene gir ikke fysisk materialbehov."},
 "production:1":{"q":"En oval stein fra leverandøren avviker litt fra katalogmålet. Hva bør gjøres før innfatningen ferdigstilles?","choices":["Bruk katalogmålet uansett","Mål den konkrete steinen og tilpass innfatningen","Bytt navn på modellen"],"answer":1,"why":"Innfatning må passe faktiske steindimensjoner."},
 "production:2":{"q":"Et anheng skal ha en varmefølsom stein og en sammenføyd metallramme. Hva bør arbeidsplanen ta hensyn til?","choices":["Bare ønsket utsalgspris","Bare rekkefølgen i tegneprogrammet","Materialenes varmefølsomhet og egnet sammenføyningsmetode"],"answer":2,"why":"Arbeidsrekkefølgen må tilpasses materialegenskaper og faglig forsvarlig metode."},
 "production:3":{"q":"Et øredobbpar har én stein på hver side og en ekstra dekor kun på venstre øredobb. Hva er behovet per par?","choices":["To steiner og én ekstra dekor","Én stein og to ekstra dekorasjoner","To steiner og to ekstra dekorasjoner"],"answer":0,"why":"Komponenter på begge sider telles to ganger, ensidige én gang."},
 "production:4":{"q":"Metallvekten for en ny modell mangler. Hva skal materiallisten vise?","choices":["0 g som endelig mengde","Uavklart mengde inntil den er målt eller beregnet","En tilfeldig vekt"],"answer":1,"why":"Manglende data må ikke registreres som kjent null eller et vilkårlig tall."},
 "production:5":{"q":"Arbeidsplanen er eksportert uten varsler. Kan smykket derfor leveres som fysisk godkjent?","choices":["Ja, eksporten er tilstrekkelig","Ja, hvis skissen har farger","Nei, faktisk fremstilling og kontroll må dokumenteres"],"answer":2,"why":"En digital plan beskriver forberedelser, ikke utført arbeid."},
 "production:6":{"q":"Du vil anslå volumet til et enkelt ringbånd med rektangulært tverrsnitt. Hvilke data er relevante?","choices":["Innerdiameter, radiell tykkelse og bredde i fysiske mål","Bildets oppløsning og farge","Antall steiner alene"],"answer":0,"why":"Dimensjonene bestemmer volumet i den idealiserte ringgeometrien."},
 "production:7":{"q":"To hvite legeringer gir ulik beregnet masse for samme volum. Hvilken verdi må verifiseres?","choices":["Skjermens fargetemperatur","Tettheten til hver konkret legering","Prosjektets navn"],"answer":1,"why":"Masse beregnes fra volum og legeringens tetthet."},
 "production:8":{"q":"En modell krever 20 g metall og innkjøpsreserve på 10 %. Hva betyr bestilling av 22 g?","choices":["At nøyaktig 2 g må gå tapt","At modellen veier 22 g ferdig","At det kjøpes 2 g ekstra, uten å fastslå tap"],"answer":2,"why":"Reserve er en planleggingsmengde; overskudd kan være gjenvinnbart."},
 "production:9":{"q":"Metall og arbeid koster til sammen 700 kr, men steinprisen mangler. Hva kan kalkylen vise?","choices":["700 kr kjent delkostnad, full kostnad uavklart","700 kr garantert totalkostnad","0 kr total kostnad"],"answer":0,"why":"Ukjente poster må skilles fra kjente delsummer."},
 "production:10":{"q":"En modell koster 900 kr. Ønsket margin er 25 % av salgspris før avgift. Hva må prisen være?","choices":["1 125 kr","1 200 kr","925 kr"],"answer":1,"why":"900 / (1 − 0,25) = 1 200 kr."},
 "production:11":{"q":"En elev bruker 0 % avgift for å sammenligne to priseksempler. Hva kan utledes?","choices":["Alle smykker er avgiftsfrie","Eleven er automatisk avgiftsfritatt","Bare at denne simulerte kalkylen bruker null prosent"],"answer":2,"why":"Valgt øvingssats fastsetter ingen faktisk avgiftsplikt."},
 "commerce:0":{"q":"En kolleksjon bestiller fire enheter av en modell som selges som øredobbpar. Hvor mange enkeltøredobber er dette?","choices":["Åtte","Fire","To"],"answer":0,"why":"Fire par består av åtte enkeltøredobber."},
 "commerce:1":{"q":"To poster gjelder sølvtråd, men én måles i gram og én i meter. Kan behovene summeres direkte?","choices":["Ja, fordi begge er sølv","Nei, vareidentitet og enhet må avklares","Ja, hvis de har lik pris"],"answer":1,"why":"Ulike enheter kan ikke summeres uten en kontrollert omregning."},
 "commerce:2":{"q":"En serie trenger 18 g av samme legering, og lageret har 11 g tilgjengelig. Hvor mye mangler?","choices":["29 g","11 g","7 g"],"answer":2,"why":"18 − 11 = 7 g, gitt samsvarende vare og enhet."},
 "commerce:3":{"q":"To modeller har kjent kostnad 400 og 600 kr, mens den tredje mangler kostnad. Hva er riktig kolleksjonsrapport?","choices":["Kjent delkostnad 1 000 kr, total uavklart","Endelig total 1 000 kr","Endelig total 0 kr"],"answer":0,"why":"Kjente delbeløp kan summeres uten å late som alle poster er kjent."},
 "commerce:4":{"q":"En leverandør tilbyr tråd som ser lik ut som den prosjekterte tråden. Hva bør kontrolleres før varen kobles til modellen?","choices":["Bare emballasjen","Legering, dimensjon og innkjøpsenhet","Bare leverandørens navn"],"answer":1,"why":"Varespesifikasjon og enhet avgjør om materialet dekker behovet."},
 "commerce:5":{"q":"Atelieret planlegger ti anheng, men ingen er produsert ennå. Hva bør lageret vise?","choices":["Automatisk uttak av ti ferdige anheng","Ti kvalitetsgodkjente produkter","Et planlagt behov uten utført lageruttak"],"answer":2,"why":"Planlagt produksjon er ikke en lagerhendelse."},
 "commerce:6":{"q":"En simulert kunde har mottatt tilbud på 1 500 kr. Katalogprisen endres til 1 800 kr. Hva bør det eksisterende tilbudet vise?","choices":["Den opprinnelige tilbudsprisen 1 500 kr","Automatisk 1 800 kr","Gjennomsnittet av prisene"],"answer":0,"why":"Tilbudets lagrede vilkår skal ikke endres av senere katalogoppdateringer."},
 "commerce:7":{"q":"En kunde har godtatt et tilbud, men smykket er ikke levert. Hvilken status er riktig?","choices":["Levert fordi prisen er kjent","Akseptert, ikke levert","Levert fordi kunden er registrert"],"answer":1,"why":"Aksept og faktisk levering er forskjellige hendelser i ordreflyten."},
 "commerce:8":{"q":"To aksepterte ordre skal leveres samme dag. Hva forteller kalenderen alene?","choices":["At kapasiteten er garantert","At begge ordrene er betalt","At leveringsfristene må planlegges sammen"],"answer":2,"why":"En ordrekalender viser frister, ikke automatisk verifisert kapasitet."},
 "commerce:9":{"q":"En butikk legger ut en datagenerert skisse av et anheng som ikke er laget. Hvordan bør den merkes?","choices":["Digital konseptillustrasjon","Fotografi av ferdig produkt","Dokumentert fysisk kvalitetskontroll"],"answer":0,"why":"Presentasjonen må skille mellom visualisering og faktisk produkt."},
 "commerce:10":{"q":"En simulert ordre har nettopris 1 200 kr, avgiftspåslag 300 kr og budsjettert kostnad 700 kr. Hva er forenklet resultat?","choices":["800 kr","500 kr","1 500 kr"],"answer":1,"why":"Nettopris 1 200 minus kostnad 700 gir 500 kr."},
 "commerce:11":{"q":"En student vil teste ordrefunksjonen. Hvilke opplysninger er tilstrekkelige?","choices":["En ekte kundes betalingskort","En ekte kundes personnummer","En fiktiv kundekode og simulerte ordredata"],"answer":2,"why":"Øving krever ingen virkelige betalings- eller identitetsopplysninger."},
 "operations:0":{"q":"Et smykke leveres i mars, men kunden betaler i april. I hvilken måned registreres kontantinnbetalingen?","choices":["April","Mars uansett","Begge månedene"],"answer":0,"why":"Kontantinnbetaling følger betalingstidspunktet i likviditetsmodellen."},
 "operations:1":{"q":"Verkstedet betaler 600 kr kontant for metall som legges på lager. Hva registreres?","choices":["Kun en salgsinntekt","Materialtilgang og kontantutbetaling","Bare et fremtidig tilbud"],"answer":1,"why":"Kontantinnkjøp gir varetilgang og reduserer kontantbeholdningen."},
 "operations:2":{"q":"Verkstedet bruker 3 g metall fra en tidligere betalt lagerpost. Hva skjer i kontantmodellen ved uttaket?","choices":["En ny betaling til leverandøren","Automatisk inntekt","Lageret reduseres uten ny kontantbetaling"],"answer":2,"why":"Uttaket er ikke et nytt kjøp; kontantbetalingen skjedde tidligere."},
 "operations:3":{"q":"Budsjetterte innbetalinger er 2 400 kr, faktiske er 2 750 kr. Hva er avviket?","choices":["+350 kr","−350 kr","5 150 kr"],"answer":0,"why":"Faktisk minus budsjettert innbetaling er 350 kr."},
 "operations:4":{"q":"Arbeidsplanen krever 42 timer, men bare 36 er tilgjengelige. Hva må planleggeren håndtere?","choices":["6 timer ledig kapasitet","6 timers overbelastning","Ingen avvik"],"answer":1,"why":"42 − 36 = 6 timer over kapasitet."},
 "operations:5":{"q":"En tidligere registrert betaling vises igjen i ordreflyten. Hvordan unngås dobbeltelling?","choices":["Lag ny ordre-ID for samme betaling","Registrer innbetalingen to ganger","Kontroller at ordren allerede har én betalingskobling"],"answer":2,"why":"En unik kobling til ordren hindrer dobbeltregistrering i simulatoren."},
 "final:0":{"q":"En dekor ser ut til å krysse en ring i toppvisning, men kan ligge høyere. Hva er neste faglige kontroll?","choices":["Undersøk høyde, klaring og festemetode","Godkjenn etter fargen","Forkast alle lagdelte modeller"],"answer":0,"why":"Projeksjon alene avgjør verken fysisk kollisjon eller festestyrke."},
 "final:1":{"q":"Et idealisert metallbehov er 8 g. Hvor mye bestilles med 15 % reserve?","choices":["8,15 g","9,2 g","10 g"],"answer":1,"why":"8 × 1,15 = 9,2 g."},
 "final:2":{"q":"Tre øredobbpar trenger fire små steiner per par. Hva er totalbehovet?","choices":["7 steiner","6 steiner","12 steiner"],"answer":2,"why":"3 × 4 = 12 steiner."},
 "final:3":{"q":"En kunde ønsker fast tilbud, men en sentral materialpris er ukjent. Hva er faglig forsvarlig i øvingen?","choices":["Innhent prisen før full kalkyle og endelig tilbud","Sett ukjent pris lik null","Lov uendret pris uten grunnlag"],"answer":0,"why":"En ukjent kostnad må avklares før en komplett kalkyle kan foreligge."},
 "final:4":{"q":"To gullfargede lagerposter har ulike legeringer og samme vektenhet. Kan de behandles som samme vare?","choices":["Ja, fargen er avgjørende","Nei, materialspesifikasjonen må også samsvare","Ja, siden begge måles i gram"],"answer":1,"why":"Enhet alene er ikke tilstrekkelig; vareidentitet må være den samme."},
 "final:5":{"q":"En ordre er levert i dag, med avtalt betaling neste uke. Hva er riktig kontantstatus i dag?","choices":["Innbetalingen er allerede registrert","Ordren er ikke levert","Ordren er levert, men betalingen er ikke registrert"],"answer":2,"why":"Levering og kontantbetaling er separate hendelser."},
 "final:6":{"q":"En ny ordre gjør neste ukes plan åtte timer større enn tilgjengelig kapasitet. Hva bør bedriften gjøre?","choices":["Avstemme plan, ressurser eller leveringsfrist","Registrere en fiktiv betaling","Ignorere overbelastningen"],"answer":0,"why":"En realistisk plan må avstemme kapasitet og forpliktelser."},
 "final:7":{"q":"En student har bestått alle digitale prøver. Hva kan læringsbeviset dokumentere?","choices":["Offentlig godkjenning som gullsmedmester","Gjennomførte digitale læringskrav, ikke offentlig yrkeskvalifikasjon","Sikker fysisk fremstilling av alle modeller"],"answer":1,"why":"Det interne beviset dokumenterer digital læring, ikke formell yrkesgodkjenning."}
});
function masterPracticeQuestion(item){const v=masterPracticeVariants[item.id];return v&&item.record&&item.record.attempts>0?v:item.q}
const masterJournalLimit=2000;
function masterJournalNormalize(raw){
 if(!Array.isArray(raw))return [];
 const rows=[...masterStages,masterFinal],out=[];
 for(const e of raw.slice(-masterJournalLimit)){
  if(!e||!Number.isSafeInteger(e.at)||e.at<0||e.at>8640000000000000)continue;
  if(e.kind==='exam'){
   const s=rows.find(s=>s.id===e.stage);
   if(s&&Number.isInteger(e.score)&&e.score>=0&&e.score<=s.questions.length&&e.total===s.questions.length)out.push({kind:'exam',at:e.at,stage:s.id,score:e.score,total:e.total});
  }else if(e.kind==='practice'&&typeof e.correct==='boolean'&&rows.some(s=>s.questions.some((_,i)=>e.id===s.id+':'+i)))out.push({kind:'practice',at:e.at,id:e.id,correct:e.correct});
 }return out;
}
function masterJournalRecord(raw,event){return masterJournalNormalize([...masterJournalNormalize(raw),event])}
function masterJournalOverview(raw){
 const entries=masterJournalNormalize(raw),exams=entries.filter(e=>e.kind==='exam'),practice=entries.filter(e=>e.kind==='practice');
 const stages=[...masterStages,masterFinal].map(s=>{const items=exams.filter(e=>e.stage===s.id),first=items[0],last=items[items.length-1];return {id:s.id,title:s.title,attempts:items.length,first:first?.score??null,latest:last?.score??null,best:items.length?Math.max(...items.map(e=>e.score)):null,total:s.questions.length}});
 return {exams:exams.length,practice:practice.length,practiceCorrect:practice.filter(e=>e.correct).length,stages,entries:entries.slice().reverse()};
}
function masterJournalCalendar(profile,history,now){
 const queue=masterPracticeQueue(profile,history,now),groups=new Map();
 for(const item of queue){const due=item.record?.due??now,date=new Date(due);
  if(!Number.isFinite(date.getTime()))continue;
  const key=item.due?'due':date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0')+'-'+String(date.getDate()).padStart(2,'0');
  if(!groups.has(key))groups.set(key,{key,due:item.due,at:due,count:0});
  groups.get(key).count++;
 }return [...groups.values()];
}
const master={stages:masterStages,final:masterFinal,evidence:masterEvidence,normalize:masterNormalize,status:masterStatus,submit:masterSubmit,overview:masterOverview,journal:{normalize:masterJournalNormalize,record:masterJournalRecord,overview:masterJournalOverview,calendar:masterJournalCalendar,limit:masterJournalLimit},practice:{normalize:masterPracticeNormalize,record:masterPracticeRecord,queue:masterPracticeQueue,question:masterPracticeQuestion,variants:masterPracticeVariants}};
const lightQuestions=[{"id":"star","q":"Hva skaper stjernen i en stjernesafir?","choices":["Maling","Orienterte inneslutninger som danner kryssende lysbånd","Metallstempel"],"answer":1,"why":"Orienterte inneslutninger kan gi kryssende lysbånd."},{"id":"eye","q":"Hva kan skje når en katteøyestein beveges relativt til lyset?","choices":["Lysstripen flytter seg","Mineralet skifter art","Steinen blir alltid rød"],"answer":0,"why":"Lysstripen avhenger av relativ orientering."},{"id":"glow","q":"Hva kjennetegner adularescens?","choices":["Seks skarpe stråler","Gravert linje","Bevegelig diffus glød"],"answer":2,"why":"Månestein kan vise en diffus, retningsavhengig glød."},{"id":"change","q":"Hva sammenlignes ved alexandrittens fargeskifte?","choices":["Metalllegeringer","Lyskilder med forskjellig spektrum","Steinvekter"],"answer":1,"why":"Fargeskiftet knyttes til lyskildens spektrum."},{"id":"cut","q":"Hvorfor brukes ofte cabochon ved asterisme og katteøye?","choices":["Buet overflate kan fremheve lysbåndene","Den garanterer høy pris","Den fjerner alle inneslutninger"],"answer":0,"why":"Kuppelform og orientering kan fremheve lysfigurene."},{"id":"zones","q":"Hva skiller ametrinens fargesoner fra alexandrittens fargeskifte?","choices":["Ingen forskjell","Sonene er metallbelegg","Sonene er ulike fargeområder i materialet"],"answer":2,"why":"Fargesoner er romlige variasjoner i materialet."},{"id":"play","q":"Kan opalens fargespill variere med betraktningsvinkelen?","choices":["Nei","Ja","Bare hvis den er malt"],"answer":1,"why":"Lys og orientering påvirker fargespillet."},{"id":"model","q":"Hva dokumenterer dette laboratoriet?","choices":["En illustrasjon av et prinsipp","En laboratorieidentifikasjon","En målt optisk respons"],"answer":0,"why":"Modellen erstatter ikke fysisk observasjon."}];
function lightNormalize(raw){const x=raw&&typeof raw==='object'?raw:{},clamp=(v,lo,hi,d)=>typeof v==='number'&&Number.isFinite(v)?Math.min(hi,Math.max(lo,v)):d;return{stone:Object.hasOwn(studioGems,x.stone)?x.stone:'star-sapphire',source:x.source==='warm'?'warm':'day',angle:clamp(x.angle,-60,60,0),light:clamp(x.light,-60,60,0),strength:clamp(x.strength,0,100,75),metal:['gold','silver','rose'].includes(x.metal)?x.metal:'silver'}}
function lightSample(raw,cut){const s=lightNormalize(raw),g=studioGems[s.stone],relative=s.light-s.angle,shift=Math.max(-43,Math.min(43,relative*.65)),kind=cut==='facet'?'facet':'cabochon',visibility=s.strength/100*(kind==='cabochon'?1:.22),colors=g.effect==='change'&&s.source==='warm'?['#581f42','#c78293']:g.effect==='zones'?['#503078','#b28ad1']:[g.dark,g.light];return{...s,cut:kind,effect:g.effect,relative,shift,visibility,colors}}
function lightRender(raw,cut='cabochon'){const x=lightSample(raw,cut),facet=x.cut==='facet',outline=facet?'M60 20H140L180 60V140L140 180H60L20 140V60Z':'M100 15A78 85 0 1 1 100 185A78 85 0 1 1 100 15Z',metal={gold:'#c6a14d',silver:'#b3c1ca',rose:'#c88d7c'}[x.metal],opacity=x.visibility.toFixed(3),line=(d,c,w)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" opacity="'+opacity+'"/>',offset=x.shift;
let e='';
if(x.effect==='star')e=[0,60,120].map(a=>'<g transform="translate('+(100+offset*.65)+' 100) rotate('+a+')">'+line('M-50 0H50','#f2fbff',2.5)+'</g>').join('');
if(x.effect==='eye')e=line('M'+(100+offset)+' 47Q'+(108+offset)+' 100 '+(100+offset)+' 153','#fff1c1',5);
if(x.effect==='glow'||x.effect==='flash')e='<ellipse cx="'+(100+offset)+'" cy="96" rx="24" ry="37" fill="'+(x.effect==='glow'?'#d9efff':'#5de2d5')+'" opacity="'+(x.visibility*.65).toFixed(3)+'" transform="rotate(-25 '+(100+offset)+' 96)"/>';
if(x.effect==='play')e=['#63cfc5','#a1d36b','#edb66c','#cfa0e8'].map((c,i)=>{const a=i*1.57+x.relative/55;return '<ellipse cx="'+(100+Math.cos(a)*30)+'" cy="'+(100+Math.sin(a)*35)+'" rx="14" ry="9" fill="'+c+'" opacity="'+opacity+'"/>'}).join('');
if(x.effect==='zones')e='<path d="'+(facet?'M100 24H138L176 62V138L138 176H100Z':'M100 20A75 80 0 0 1 100 180Z')+'" fill="#e4b64f" opacity=".8"/>';
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="Pedagogisk '+x.cut+' illustrasjon" data-light-cut="'+x.cut+'"><rect width="200" height="200" rx="8" fill="#202936"/><path d="'+outline+'" fill="'+x.colors[0]+'" stroke="'+metal+'" stroke-width="7"/><ellipse cx="82" cy="64" rx="35" ry="27" fill="'+x.colors[1]+'" opacity=".55"/>'+e+(facet?'<path d="M60 20L65 65H135L140 20M20 60L65 65V135L20 140M180 60L135 65V135L180 140M60 180L65 135H135L140 180M65 65L135 135M135 65L65 135" fill="none" stroke="#fff" opacity=".25"/>':'')+'<ellipse cx="'+(80+offset*.35)+'" cy="49" rx="15" ry="7" fill="#fff" opacity="'+(x.strength/100*.45).toFixed(3)+'"/></svg>'}
function lightPassed(raw){return Array.isArray(raw)&&lightQuestions.every(q=>raw.includes(q.id))?lightQuestions.map(q=>q.id):[]}
function lightSubmit(raw,answers){const prior=lightPassed(raw);if(!Array.isArray(answers)||answers.length!==lightQuestions.length||answers.some((v,i)=>!Number.isInteger(v)||v<0||v>=lightQuestions[i].choices.length))return{passed:prior,status:'incomplete'};const score=lightQuestions.reduce((n,q,i)=>n+Number(q.answer===answers[i]),0);return{passed:score===lightQuestions.length?lightQuestions.map(q=>q.id):prior,status:score===lightQuestions.length?'passed':'retry',score,total:lightQuestions.length}}
const gemLight={materials:studioGems,questions:lightQuestions,normalize:lightNormalize,sample:lightSample,render:lightRender,passed:lightPassed,submit:lightSubmit};
const clusterMaterials={emerald:{name:'Smaragd',dark:'#075637',light:'#78cf94'},ruby:{name:'Rubin',dark:'#7d102f',light:'#f1798c'},sapphire:{name:'Safir',dark:'#123e93',light:'#77b9f8'},diamond:{name:'Diamant',dark:'#8c9da5',light:'#eaf3f6'},...studioGems};
const clusterCuts={round:'Rund',oval:'Oval',square:'Firkantet',pear:'Dråpe'};
const clusterLayouts={halo:'Halo',rosette:'Rosett',flower:'Blomst',cluster:'Steinklynge',geometric:'Geometrisk felt',graded:'Gradert rekke'};
const clusterQuestions=[{"id":"focus","q":"Hva kjennetegner en klassisk halo?","choices":["En hovedstein omgitt av mindre steiner","En rekke like metallstempler","En enkelt løs perle"],"answer":0,"why":"En halo har et sentralt fokus og en omgivende steinkrans."},{"id":"rhythm","q":"Hva gir en gradert steinrekke tydelig rytme?","choices":["Tilfeldige størrelser","En kontrollert endring i størrelse","Å fjerne alle mellomrom"],"answer":1,"why":"Gradering organiserer størrelsesovergangen."},{"id":"space","q":"Hva må vurderes mellom nabosteiner?","choices":["Bare fargen","Kun antall fasetter","Plass til innfatninger og forbindelser"],"answer":2,"why":"Steinavstand alene godkjenner ikke innfatningen."},{"id":"color","q":"Hvordan kan en aksentfarge brukes?","choices":["Som et begrenset visuelt fokus","Ved å gjøre alle steiner identiske","Som bevis på mineralidentitet"],"answer":0,"why":"En kontrastfarge kan fremheve et valgt punkt."},{"id":"pair","q":"Hva betyr begge sider i et par øredobber?","choices":["Én steinklynge totalt","To eksemplarer av arrangementet","Bare venstre øredobb"],"answer":1,"why":"En kopi på hver side gir dobbelt materialantall."},{"id":"physical","q":"Hva kan en digital overlappingskontroll fastslå?","choices":["At steinfestet tåler slag","At smykket passer enhver kropp","Mulige konflikter i skissegeometrien"],"answer":2,"why":"Fysisk innfatning, passform og styrke må kontrolleres separat."}];
function clusterNormalize(raw){const x=raw&&typeof raw==='object'?raw:{},clamp=(v,a,b,f)=>typeof v==='number'&&Number.isFinite(v)?Math.min(b,Math.max(a,v)):f,choose=(v,o,f)=>Object.hasOwn(o,v)?v:f;const stones=Array.isArray(x.stones)?x.stones.slice(0,12).filter(s=>s&&Object.hasOwn(clusterMaterials,s.stone)).map(s=>({stone:s.stone,cut:choose(s.cut,clusterCuts,'round'),setting:s.setting==='prong'?'prong':'bezel',size:clamp(s.size,5,20,8),x:clamp(s.x,-50,50,0),y:clamp(s.y,-50,50,0),...(mountNormalize(s.mount)?{mount:mountNormalize(s.mount)}:{})})):[];return{layout:choose(x.layout,clusterLayouts,'halo'),side:['left','right','both'].includes(x.side)?x.side:'both',angle:clamp(x.angle,-180,180,0),scale:clamp(x.scale,.4,1.2,.7),stones}}
function clusterGenerate(layout,count,primary,secondary){const kind=Object.hasOwn(clusterLayouts,layout)?layout:'halo',n=typeof count==='number'&&Number.isFinite(count)?Math.max(3,Math.min(12,Math.round(count))):7,a=Object.hasOwn(clusterMaterials,primary)?primary:'emerald',b=Object.hasOwn(clusterMaterials,secondary)?secondary:'diamond';const stones=[],add=(stone,size,x,y,cut='round')=>stones.push({stone,size,x,y,cut,setting:'bezel'});
if(kind==='halo'||kind==='rosette'||kind==='flower'){add(a,kind==='halo'?15:11,0,0);for(let i=0;i<n-1;i++){const t=i*2*Math.PI/(n-1),r=kind==='halo'?30:kind==='flower'?27:32;add(b,kind==='flower'?9:7,r*Math.cos(t),r*Math.sin(t),kind==='flower'?'oval':'round')}}
else if(kind==='graded'){for(let i=0;i<n;i++){const t=i/(n-1);add(i%2?b:a,5+7*(1-Math.abs(2*t-1)),-45+90*t,0)}}
else if(kind==='geometric'){const cols=Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/cols);for(let i=0;i<n;i++)add(i%2?b:a,7,((i%cols)-(cols-1)/2)*24,(Math.floor(i/cols)-(rows-1)/2)*24,'square')}
else {for(let i=0;i<n;i++){const t=i*2.399963229728653,r=12*Math.sqrt(i);add(i===0?a:b,i===0?13:7,r*Math.cos(t),r*Math.sin(t),i%2?'pear':'round')}}
return clusterNormalize({layout:kind,stones})}
function clusterPositions(raw){const c=clusterNormalize(raw),a=c.angle*Math.PI/180;return c.stones.map(s=>({...s,x:(s.x*Math.cos(a)-s.y*Math.sin(a))*c.scale,y:(s.x*Math.sin(a)+s.y*Math.cos(a))*c.scale,size:s.size*c.scale}))}
function clusterReport(raw){const c=clusterNormalize(raw),p=clusterPositions(c),pairs=[],materials={};for(const s of c.stones)materials[s.stone]=(materials[s.stone]||0)+1;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++){const gap=Math.hypot(p[i].x-p[j].x,p[i].y-p[j].y)-p[i].size-p[j].size;if(gap<0)pairs.push({a:i+1,b:j+1,gap})}return{count:p.length,materials,overlaps:pairs,extent:p.reduce((m,s)=>Math.max(m,Math.hypot(s.x,s.y)+s.size),0)}}
function clusterPassed(raw){return Array.isArray(raw)&&clusterQuestions.every(q=>raw.includes(q.id))?clusterQuestions.map(q=>q.id):[]}
function clusterSubmit(raw,answers){const prior=clusterPassed(raw);if(!Array.isArray(answers)||answers.length!==clusterQuestions.length||answers.some((v,i)=>!Number.isInteger(v)||v<0||v>2))return{passed:prior,status:'incomplete'};const score=clusterQuestions.reduce((n,q,i)=>n+Number(q.answer===answers[i]),0);return{passed:score===clusterQuestions.length?clusterQuestions.map(q=>q.id):prior,status:score===clusterQuestions.length?'passed':'retry',score,total:clusterQuestions.length}}
function clusterRender(raw){const p=clusterPositions(raw),report=clusterReport(raw),bad=new Set(report.overlaps.flatMap(x=>[x.a-1,x.b-1])),bound=Math.max(70,Math.ceil(report.extent+5));return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+(-bound)+' '+(-bound)+' '+(2*bound)+' '+(2*bound)+'" role="img" aria-label="Steinkomposisjon"><rect x="'+(-bound)+'" y="'+(-bound)+'" width="'+(2*bound)+'" height="'+(2*bound)+'" rx="5" fill="#f5f0e7"/><path d="M'+(-bound+5)+' 0H'+(bound-5)+'M0 '+(-bound+5)+'V'+(bound-5)+'" stroke="#d9d0c2" stroke-width=".5"/>'+p.map((s,i)=>{const col=clusterMaterials[s.stone],r=s.size,shape=s.cut==='square'?'<rect x="'+(-r*.707)+'" y="'+(-r*.707)+'" width="'+(r*1.414)+'" height="'+(r*1.414)+'"/>':s.cut==='pear'?'<path d="M0 '+(-r)+'Q'+r+' 0 '+r*.65+' '+r*.65+'Q0 '+r*1.2+' '+(-r*.65)+' '+r*.65+'Q'+(-r)+' 0 0 '+(-r)+'Z"/>':'<ellipse rx="'+(s.cut==='oval'?r*.75:r)+'" ry="'+r+'"/>';return '<g data-cluster-stone="'+i+'" transform="translate('+s.x+' '+(-s.y)+')"><g fill="'+col.light+'" stroke="'+(bad.has(i)?'#b33b30':col.dark)+'" stroke-width="1">'+shape+'</g><circle cx="'+(-r*.2)+'" cy="'+(-r*.25)+'" r="'+r*.18+'" fill="#fff" opacity=".4"/></g>'}).join('')+'</svg>'}
const gemCluster={materials:clusterMaterials,cuts:clusterCuts,layouts:clusterLayouts,questions:clusterQuestions,normalize:clusterNormalize,generate:clusterGenerate,positions:clusterPositions,report:clusterReport,render:clusterRender,passed:clusterPassed,submit:clusterSubmit};

const settingTypes={"prong":{"name":"Kloinnfatning","body":"Separate metallklør holder steinen. Antall, plassering, kontakt og tilstand må vurderes sammen.","risk":"En skadet eller dårlig tilpasset klo kan svekke steinfestet.","source":"https://www.gia.edu/bench-tip-use-vector-tightening-to-overcome-metal-memory-in-prongs"},"bezel":{"name":"Sarginnfatning","body":"En metallkant omslutter hele eller deler av steinens kontur. Kanten kan beskytte steinens utsatte sider.","risk":"Sargen må tilpasses steinens faktiske kontur; en skisse viser ikke kontakt eller trykk.","source":"https://4cs.gia.edu/en-us/blog/guide-to-ring-settings/"},"pave":{"name":"Pavé","body":"Mange små steiner legges tett i en flate, typisk holdt av små metallkorn eller klør.","risk":"Uttak av metall kan svekke underlaget; tetthet alene gir ikke sikker innfatning.","source":"https://www.gia.edu/design-with-melee"},"channel":{"name":"Kanalinnfatning","body":"En rekke steiner ligger mellom to sammenhengende metallvegger.","risk":"Steinenes mål, kanalens anlegg og gjenværende metall må undersøkes fysisk.","source":"https://4cs.gia.edu/en-us/blog/side-stone-settings-for-engagement-rings/"},"tension":{"name":"Spenninnfatning","body":"En faktisk spenninnfatning benytter metallbåndets elastiske kraft og tilpassede anlegg. Den gir et visuelt åpent uttrykk.","risk":"Kraft, legering, dimensjoner og steinens egenskaper må beregnes og verifiseres av fagperson. Modellen beregner ikke spenning.","source":"https://www.gia.edu/gia-news-research/how-protect-diamond-chipping"},"halo":{"name":"Halo","body":"Halo er et arrangement av små steiner rundt en hovedstein, ikke i seg selv en festemetode. Hovedstein og småsteiner trenger egne innfatninger.","risk":"Nabosteiner, festepunkter og rengjøringstilgang må vurderes.","source":"https://4cs.gia.edu/en-us/blog/guide-to-ring-settings/"},"invisible":{"name":"Skjult innfatning","body":"Ved usynlig innfatning skjules støttestrukturen under steinenes synlige flate. Klassiske varianter bruker spesialtilpassede steiner og skjulte fester.","risk":"Reparasjon og utskifting kan være krevende. Skissen viser bare prinsippet, ikke en ferdig skjult mekanisme.","source":"https://4cs.gia.edu/en-us/blog/engagement-ring-settings-that-make-your-diamond-look-bigger/"}};
const settingQuestions=[{"id":"prong","q":"Hva er karakteristisk for kloinnfatning?","choices":["Separate metallklør","En sammenhengende kanal","Bare lim"],"answer":0,"why":"Klør er lokale metallstøtter."},{"id":"bezel","q":"Hva kjennetegner en sarg?","choices":["Et usynlig limlag","En metallkant rundt steinens kontur","En rekke løse steiner"],"answer":1,"why":"Sargen følger steinens omkrets."},{"id":"pave","q":"Hvorfor må pavé planlegges konstruktivt?","choices":["Tetthet gir alltid styrke","Bare fargen betyr noe","Uttak av metall kan svekke underlaget"],"answer":2,"why":"Gjenværende metall og innfatninger må vurderes."},{"id":"channel","q":"Hva organiserer steinene i en kanalinnfatning?","choices":["To metallvegger langs steinrekken","En eneste løs klo","En tekstiltråd"],"answer":0,"why":"Veggene danner kanalens sideanlegg."},{"id":"tension","q":"Hva krever en virkelig spenninnfatning?","choices":["Kun en åpen tegning","Kontrollert elastisk kraft og faglig dimensjonering","At steinen er blå"],"answer":1,"why":"Et åpent visuelt uttrykk dokumenterer ikke sikker kraft."},{"id":"halo","q":"Hva er halo primært?","choices":["En bestemt metall-legering","En garanti mot steintap","Et arrangement rundt en hovedstein"],"answer":2,"why":"Hver stein trenger fortsatt en egnet innfatning."},{"id":"invisible","q":"Hvor ligger den karakteristiske støttestrukturen?","choices":["Under den synlige steinflaten","Som en høy metallvegg over alle steiner","Utenfor smykket"],"answer":0,"why":"Skjult konstruksjon gir en tilsynelatende sammenhengende steinflate."},{"id":"limits","q":"Hva kan en digital kontrollskisse bekrefte?","choices":["At smykket tåler daglig bruk","En planlagt visuell geometri, ikke fysisk steinsikring","At fagbrev er oppnådd"],"answer":1,"why":"Fysisk kontroll og materialkunnskap kreves separat."}];
function settingNormalize(raw){const x=raw&&typeof raw==='object'?raw:{},num=(v,a,b,f)=>typeof v==='number'&&Number.isFinite(v)?Math.max(a,Math.min(b,v)):f;const type=Object.hasOwn(settingTypes,x.type)?x.type:'prong';return{type,metal:Object.hasOwn(harmonyMetals,x.metal)?x.metal:'silver',stone:Object.hasOwn(clusterMaterials,x.stone)?x.stone:'diamond',count:Math.round(num(x.count,type==='prong'?3:3,type==='prong'?8:12,type==='prong'?4:7)),radius:num(x.radius,10,24,17),wall:num(x.wall,1,6,3),height:num(x.height,5,22,12),gap:num(x.gap,0,8,3),angle:num(x.angle,-180,180,0)}}
function settingGeometry(raw){const d=settingNormalize(raw),r=d.radius,w=d.wall,p=[],add=(x,y,r,role='accent')=>p.push({x,y,r,role});
 if(['prong','bezel','tension','halo'].includes(d.type))add(0,0,r,'main');
 if(d.type==='halo')for(let i=0;i<d.count;i++){const a=(i*360/d.count+d.angle)*Math.PI/180,rr=r+r*.27+d.gap;add(rr*Math.cos(a),rr*Math.sin(a),r*.27)}
 if(d.type==='channel')for(let i=0;i<d.count;i++)add((i-(d.count-1)/2)*(r*.8+d.gap),0,r*.4);
 if(d.type==='pave'||d.type==='invisible'){const cols=Math.ceil(Math.sqrt(d.count)),rows=Math.ceil(d.count/cols),step=r*.8+d.gap;for(let i=0;i<d.count;i++)add((i%cols-(cols-1)/2)*step+(d.type==='pave'&&Math.floor(i/cols)%2?step*.25:0),(Math.floor(i/cols)-(rows-1)/2)*step,r*.4)}
 const prongs=d.type==='prong'?Array.from({length:d.count},(_,i)=>{const a=(i*360/d.count+d.angle)*Math.PI/180;return{x:r*Math.cos(a),y:r*Math.sin(a),r:w}}):[];
 let overlaps=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)if(Math.hypot(p[i].x-p[j].x,p[i].y-p[j].y)<p[i].r+p[j].r-1e-8)overlaps++;
 const extent=Math.max(r+2*w,...p.map(z=>Math.max(Math.abs(z.x),Math.abs(z.y))+z.r+2*w));return{design:d,stones:p,prongs,overlaps,extent}}
function settingRender(raw,view='top'){const g=settingGeometry(raw),d=g.design,r=d.radius,w=d.wall,h=d.height,m=harmonyMetals[d.metal].color,c=clusterMaterials[d.stone].light,b=Math.ceil(g.extent+12),t=d.type;
 const circle=(x,y,r,f,stroke='none',sw=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
 const rect=(x,y,width,height,fill,rx=0)=>'<rect x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" fill="'+fill+'" rx="'+rx+'"/>';
 let body='';
 if(view==='side'){const span=Math.max(r+2*w,...g.stones.map(z=>Math.abs(z.x)+z.r+w));body+=rect(-span,-h,2*span,w,m,1);if(t==='prong'){body+=rect(-r-w,-h,w,h+w,m,1)+rect(r,-h,w,h+w,m,1)}else if(t==='tension'){body+=rect(-span,-h,Math.max(w,span-r+w),h+w,m,1)+rect(r-w,-h,Math.max(w,span-r+w),h+w,m,1)}else if(t==='bezel'||t==='channel'){body+=rect(-span,-h,w,h+w,m,1)+rect(span-w,-h,w,h+w,m,1)}else if(t==='invisible'){body+=rect(-span,-h,2*span,w,m)+rect(-span,-h,w,h,m)+rect(span-w,-h,w,h,m)}else body+=rect(-span,-h,2*span,w,m);
 for(const z of g.stones){const a=z.r,xx=z.x;body+='<path d="M'+(xx-a)+' 0L'+(xx-a*.65)+' '+(-a*.5)+'H'+(xx+a*.65)+'L'+(xx+a)+' 0L'+xx+' '+Math.min(h-w,a*.65)+'Z" fill="'+c+'" stroke="#6d7476" stroke-width=".7"/>'}
 }else{if(t==='bezel')body+=circle(0,0,r+w,m);if(t==='channel')body+=rect(-b+5,-r*.4-w,2*b-10,w,m,1)+rect(-b+5,r*.4,2*b-10,w,m,1);if(t==='tension')body+=rect(-b+5,-w*1.5,b-r-5+w,w*3,m,2)+rect(r-w,-w*1.5,b-r-5+w,w*3,m,2);if(t==='pave'||t==='invisible')body+=rect(-g.extent,-g.extent,2*g.extent,2*g.extent,m,3);if(t==='halo')body+=circle(0,0,r+w,m);
 for(const z of g.stones){body+=t==='invisible'?rect(z.x-z.r*.95,z.y-z.r*.95,z.r*1.9,z.r*1.9,c):circle(z.x,z.y,z.r,c,'#586971',.6);if(t==='pave'||t==='halo')for(const a of [0,120,240])body+=circle(z.x+z.r*Math.cos(a*Math.PI/180),z.y+z.r*Math.sin(a*Math.PI/180),Math.min(w*.45,z.r*.22),m)}
 for(const p of g.prongs)body+=circle(p.x,p.y,p.r,m,'#85724e',.5)}
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+(-b)+' '+(-b)+' '+2*b+' '+2*b+'" role="img" aria-label="Prinsippskisse '+settingTypes[t].name+'" data-setting-study="'+t+'"><rect x="'+(-b)+'" y="'+(-b)+'" width="'+2*b+'" height="'+2*b+'" fill="#f5f0e7"/>'+body+'</svg>'}
function settingPassed(raw){return Array.isArray(raw)&&settingQuestions.every(q=>raw.includes(q.id))?settingQuestions.map(q=>q.id):[]}
function settingSubmit(raw,answers){const passed=settingPassed(raw);if(!Array.isArray(answers)||answers.length!==settingQuestions.length||answers.some(a=>!Number.isInteger(a)||a<0||a>2))return{passed,status:'incomplete'};const score=settingQuestions.reduce((n,q,i)=>n+Number(q.answer===answers[i]),0);return{passed:score===settingQuestions.length?settingQuestions.map(q=>q.id):passed,status:score===settingQuestions.length?'passed':'retry',score,total:settingQuestions.length}}
function mountNormalize(raw){if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;const num=(v,a,b,f)=>typeof v==='number'&&Number.isFinite(v)?Math.max(a,Math.min(b,v)):f;return{count:Math.round(num(raw.count,3,8,4)),wall:num(raw.wall,.05,.25,.12),height:num(raw.height,0,.5,.15),angle:num(raw.angle,-180,180,45)}}
function mountValid(raw){const p=mountNormalize(raw);return !!p&&Object.keys(raw).length===4&&Object.keys(p).every(k=>p[k]===raw[k])}
function mountRadius(p){const m=mountNormalize(p.mount);return m?p.size*(p.cut==='square'?1.12:1)*(1+m.wall):p.size+3}
const mountStudio={normalize:mountNormalize,valid:mountValid,radius:mountRadius};
const settingAcademy={types:settingTypes,questions:settingQuestions,normalize:settingNormalize,geometry:settingGeometry,render:settingRender,passed:settingPassed,submit:settingSubmit};
root.JewelryLexicon={entries,categories,get,search,normalize,answer,studioIds,profiles,practice,atlas,harmony,ornaments,composition,construction,production,calculation,atelier,business,operations,master,studioGems,gemLight,gemCluster,settingAcademy,mountStudio};
})(globalThis);
