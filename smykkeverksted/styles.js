'use strict';
(function(root){
const entries=[
  {
    "id": "egypt",
    "title": "Egyptisk smykkekunst",
    "period": "Oldtidens Egypt",
    "body": "Bredkrager, fargede perler og gull kunne markere rang og inngå i gravutstyr. Bredkragen dekket øvre bryst og skuldre. Faience, glass og stein ga ulike fargevirkninger.",
    "principles": "Gjentakelse, fargerytme og brede konturer.",
    "q": "Hvilken form kjennetegner en egyptisk bredkrage?",
    "choices": [
      "Et bredt smykke over bryst og skuldre",
      "En smal signetring",
      "En enkelt ørestift"
    ],
    "answer": 0,
    "source": "https://www.metmuseum.org/art/collection/search/545071",
    "templateTitle": "Gullarmbånd med gjentatte grønne steiner",
    "design": {
      "type": "bracelet",
      "metal": "gold",
      "stone": "emerald",
      "cut": "round",
      "setting": "bezel",
      "width": 14,
      "size": 18,
      "ornament": "geometric",
      "finish": "polished",
      "accent": "diamond",
      "enamel": "blue",
      "inscription": ""
    }
  },
  {
    "id": "hellenistic",
    "title": "Hellenistisk smykkekunst",
    "period": "Ca. 323–31 f.Kr.",
    "body": "I den hellenistiske verden ble forseggjorte gullsmykker brukt blant annet av velstående grupper. Smykkene kunne ha dyrefigurer og detaljerte ornamenter; kontakten mellom ulike regioner preget formspråket.",
    "principles": "Gull, organiske konturer og parvise former.",
    "q": "Hvilket materiale er sentralt i de bevarte praktfulle hellenistiske smykkene?",
    "choices": [
      "Plast",
      "Gull",
      "Rustfritt stål"
    ],
    "answer": 1,
    "source": "https://www.metmuseum.org/essays/hellenistic-jewelry",
    "templateTitle": "Gylne øredobber i par",
    "design": {
      "type": "earrings",
      "metal": "gold",
      "stone": "none",
      "cut": "round",
      "setting": "bezel",
      "width": 12,
      "size": 18,
      "ornament": "granulation",
      "finish": "polished",
      "accent": "none",
      "enamel": "none",
      "inscription": ""
    }
  },
  {
    "id": "roman",
    "title": "Romersk smykkekunst",
    "period": "Romersk keisertid",
    "body": "Romerske ringer kunne bære graverte steiner med portretter eller motiver. En intaglio har et innskåret motiv, i motsetning til et opphøyd relieff.",
    "principles": "Kraftig ringskinne og sentralt motiv.",
    "q": "Hva kjennetegner en intaglio?",
    "choices": [
      "En kjedelås",
      "En glatt metallplate",
      "Et innskåret motiv"
    ],
    "answer": 2,
    "source": "https://www.metmuseum.org/art/collection/search/256197",
    "templateTitle": "Ring inspirert av romerske steinringer (uten gravering)",
    "design": {
      "type": "ring",
      "metal": "gold",
      "stone": "ruby",
      "cut": "oval",
      "setting": "bezel",
      "width": 18,
      "size": 27,
      "ornament": "none",
      "finish": "satin",
      "accent": "none",
      "enamel": "none",
      "inscription": ""
    }
  },
  {
    "id": "norse",
    "title": "Norrøn smykkekunst",
    "period": "Ca. 800–1050",
    "body": "Smykker kunne uttrykke status og også feste klær. Bevarte ringspenner viser betydningen av metallarbeid og dekor. Flettede mønstre og dyreornamentikk forekommer i vikingtidens kunst.",
    "principles": "Metall, båndformer og mønsterrytme.",
    "q": "Hvilken praktisk funksjon kunne en ringspenne ha?",
    "choices": [
      "Feste klær",
      "Måle mineralhardhet",
      "Polere steiner"
    ],
    "answer": 0,
    "source": "https://www.metmuseum.org/art/collection/search/472550",
    "templateTitle": "Sølvbånd inspirert av norrønt metallarbeid",
    "design": {
      "type": "bracelet",
      "metal": "silver",
      "stone": "none",
      "cut": "round",
      "setting": "bezel",
      "width": 18,
      "size": 18,
      "ornament": "braid",
      "finish": "satin",
      "accent": "none",
      "enamel": "none",
      "inscription": ""
    }
  },
  {
    "id": "renaissance",
    "title": "Renessansens smykker",
    "period": "Ca. 1400–1600 i Europa",
    "body": "Renessansens smykkekunst knyttet fargerik emalje og steinbearbeiding til interesse for antikke motiver og portretter. Smykker kunne formidle religion og makt.",
    "principles": "Fargekontraster, tydelige motiver og rik dekor.",
    "q": "Hvilken interesse preget mange renessansesmykker?",
    "choices": [
      "Digital 3D-printing",
      "Antikkens myter og motiver",
      "Industrielle plastmaterialer"
    ],
    "answer": 1,
    "source": "https://www.vam.ac.uk/articles/a-history-of-jewellery",
    "templateTitle": "Fargerikt gullanheng",
    "design": {
      "type": "pendant",
      "metal": "gold",
      "stone": "ruby",
      "cut": "pear",
      "setting": "bezel",
      "width": 12,
      "size": 32,
      "ornament": "floral",
      "finish": "polished",
      "accent": "diamond",
      "enamel": "green",
      "inscription": ""
    }
  },
  {
    "id": "baroque",
    "title": "Barokkens smykker",
    "period": "1600-tallet i Europa",
    "body": "Endringer i moten og større tilgang på steiner gjennom handel gjorde perler og glitrende edelstener viktige i europeisk smykkekunst. Ulike slipeteknikker kunne fremheve lysvirkningene.",
    "principles": "Dramatisk størrelse og lysvirkning.",
    "q": "Hvilket designhensyn var viktig i mange smykker på 1600-tallet?",
    "choices": [
      "At alle smykker var av tre",
      "At steiner aldri reflekterte lys",
      "Edelstenenes glans og lysvirkning"
    ],
    "answer": 2,
    "source": "https://www.vam.ac.uk/articles/a-history-of-jewellery",
    "templateTitle": "Stort dråpeformet anheng",
    "design": {
      "type": "pendant",
      "metal": "gold",
      "stone": "diamond",
      "cut": "pear",
      "setting": "prong",
      "width": 14,
      "size": 36,
      "ornament": "filigree",
      "finish": "polished",
      "accent": "diamond",
      "enamel": "none",
      "inscription": ""
    }
  },
  {
    "id": "nouveau",
    "title": "Art nouveau",
    "period": "Ca. 1895–1910",
    "body": "Organiske linjer og naturmotiver preget mye art nouveau-smykkekunst. René Lalique brukte blant annet glass, horn og emalje for å utforske materialenes uttrykk utover tradisjonelle edelstener.",
    "principles": "Organiske kurver og naturinspirerte former.",
    "q": "Hvilken formretning forbindes særlig med art nouveau?",
    "choices": [
      "Organiske, slyngende linjer",
      "Bare rette maskinlinjer",
      "Kun udekorerte kvadrater"
    ],
    "answer": 0,
    "source": "https://www.vam.ac.uk/articles/objects-of-beauty-art-nouveau-glass-and-jewellery",
    "templateTitle": "Dråpeformede grønne øredobber",
    "design": {
      "type": "earrings",
      "metal": "rose",
      "stone": "emerald",
      "cut": "pear",
      "setting": "bezel",
      "width": 7,
      "size": 26,
      "ornament": "floral",
      "finish": "polished",
      "accent": "none",
      "enamel": "green",
      "inscription": ""
    }
  },
  {
    "id": "deco",
    "title": "Art deco",
    "period": "1920- og 1930-årene",
    "body": "Geometriske mønstre, tydelige kontraster og konsentrerte steinpartier ble viktige i art deco. Formspråket kunne fremheve samtidens interesse for maskiner og modernitet.",
    "principles": "Geometri, symmetri og kontrast.",
    "q": "Hvilket formspråk forbindes ofte med art deco?",
    "choices": [
      "Bare tilfeldige konturer",
      "Skarp geometri og symmetri",
      "Bare uformet råmetall"
    ],
    "answer": 1,
    "source": "https://www.vam.ac.uk/articles/a-history-of-jewellery",
    "templateTitle": "Geometrisk safirring",
    "design": {
      "type": "ring",
      "metal": "silver",
      "stone": "sapphire",
      "cut": "square",
      "setting": "bezel",
      "width": 15,
      "size": 30,
      "ornament": "geometric",
      "finish": "polished",
      "accent": "diamond",
      "enamel": "black",
      "inscription": ""
    }
  },
  {
    "id": "modernist",
    "title": "Modernistisk smykkekunst",
    "period": "1900-tallet, særlig midten",
    "body": "Studiojuvelerer som Ed Wiener utforsket abstrakte former og håndbearbeidet sølv. Smykket kunne fremstå som en liten skulptur, ikke bare som en ramme for kostbare steiner.",
    "principles": "Abstraksjon, metallvolum og rom.",
    "q": "Hva fremhever mange modernistiske studiosmykker?",
    "choices": [
      "At kostbare steiner alltid er påkrevd",
      "At alle smykker kopierer antikke figurer",
      "Form og materialets eget uttrykk"
    ],
    "answer": 2,
    "source": "https://www.metmuseum.org/art/collection/search/742376",
    "templateTitle": "Minimalistisk skulpturelt sølvarmbånd",
    "design": {
      "type": "bracelet",
      "metal": "silver",
      "stone": "none",
      "cut": "oval",
      "setting": "bezel",
      "width": 16,
      "size": 20,
      "ornament": "none",
      "finish": "brushed",
      "accent": "none",
      "enamel": "none",
      "inscription": ""
    }
  }
];
const get=id=>entries.find(e=>e.id===id)||null;
function normalize(raw){return [...new Set(Array.isArray(raw)?raw.filter(id=>get(id)):[])]}
function answer(raw,id,index){const progress=normalize(raw),e=get(id);if(!e||!Number.isInteger(index)||index<0||index>=e.choices.length)return{progress,status:'invalid'};return index===e.answer?{progress:normalize([...progress,id]),status:'correct'}:{progress,status:'retry'}}
function template(id){const e=get(id);return e?{...e.design}:null}
const libraryEntries=[{"id":"etruscan","title":"Etruskisk granulasjon","group":"Tradisjoner","period":"Oldtidens Italia","body":"Etruskiske gullsmeder arbeidet med svært små metallkuler som ble ordnet til mønstre. Et par båtformede øredobber i Mets samling kombinerer punktgranulasjon og filigran. De to teknikkene skaper forskjellig tekstur: punkter og linjer. Gjenstanden viser hvordan overflaten selv kan bære smykkets uttrykk.","study":"Undersøk kontrasten mellom en glatt flate og et avgrenset felt med punktrytme. Bruk granulasjon som digital dekor, ikke som en påstand om faktisk fremstilling.","sources":[["The Met – Gold boat-shaped earrings","https://www.metmuseum.org/art/collection/search/245878"],["The Met – Set of jewelry","https://www.metmuseum.org/art/collection/search/256976"]],"design":{"type":"earrings","metal":"gold","stone":"none","ornament":"granulation","width":12},"questions":[{"q":"Hva kjennetegner granulasjon?","choices":["Dekor av små metallkuler","Slipte fasetter i glass","En type kjedelås"],"answer":0,"why":"Metallkulene danner en punktvis dekor."},{"q":"Hva gir kontrast mellom filigran og granulasjon?","choices":["Lik overflate overalt","Linjer mot punkter","Kun vekten"],"answer":1,"why":"Trådornament og punktdekor har forskjellig visuell struktur."}]},{"id":"moche","title":"Moche – mosaikk og øresmykker","group":"Tradisjoner","period":"Oldtidens nordlige Peru","body":"Moche-kunstnere satte små biter av blant annet skjell og blågrønne steiner inn i komposisjoner på store sirkulære øreornamenter. Et eksempel med vingede løpere viser hvordan fargefelt kan danne figurative bilder. Slike smykker kunne synliggjøre rang; de ble brukt i utvidede øreflipper, ikke som moderne ørestifter.","study":"Lag en moderne sirkelkomposisjon med kontrast mellom gulltone og blågrønne felt. Unngå å fremstille den som en autentisk rituell gjenstand.","sources":[["The Met – Ear ornament with winged runner","https://www.metmuseum.org/art/collection/search/309427"],["The Met – Pair of Ear Ornaments","https://www.metmuseum.org/art/collection/search/760215"]],"design":{"type":"pendant","metal":"gold","stone":"emerald","cut":"round","ornament":"geometric","enamel":"blue"},"questions":[{"q":"Hvordan kunne Moche-kunstnere danne mosaikkbilder?","choices":["Med én hel stein","Med lasergravering","Med små biter av skjell og stein"],"answer":2,"why":"Små innlagte elementer dannet sammenhengende motiver."},{"q":"Hvorfor er en moderne ørestift ikke en direkte rekonstruksjon?","choices":["Historiske øreornamenter kunne bæres i utvidede øreflipper","Alle Moche-smykker var halskjeder","Moderne smykker kan ikke ha farge"],"answer":0,"why":"Historisk bæremåte og konstruksjon er vesentlige forskjeller."}]},{"id":"fatimid","title":"Fatimidisk filigran","group":"Tradisjoner","period":"909–1171, Egypt og tilgrensende områder","body":"Fatimidisk gullarbeid omfatter gjennombrutte trådmønstre, granulasjon og tidvis emalje. Et halvmåneformet anheng i Mets samling har åpne mønstre og små løkker som tidligere kunne bære steiner. Den åpne strukturen gjør tomrommet til en del av komposisjonen.","study":"Utforsk en luftig trådpreget komposisjon og rytme langs ytterkanten. Kontroller senere om forbindelsene er fysisk gjennomførbare.","sources":[["The Met – Pendant","https://www.metmuseum.org/art/collection/search/452516"],["The Met – Fatimid Jewelry","https://www.metmuseum.org/fr/essays/fatimid-jewelry"]],"design":{"type":"pendant","metal":"gold","stone":"none","ornament":"filigree","width":7},"questions":[{"q":"Hva betegner filigran i denne sammenhengen?","choices":["Helstøpt glatt flate","Dekor av fine metalltråder","En edelstens slipgrad"],"answer":1,"why":"Filigran bygger mønstre av metalltråd."},{"q":"Hva blir viktig i en gjennombrutt komposisjon?","choices":["Kun metallprisen","At alt tomrom fylles","Samspillet mellom linjer og åpninger"],"answer":2,"why":"Negativt rom er en aktiv del av formen."}]},{"id":"mughal","title":"Mughal – kundan og minakari","group":"Tradisjoner","period":"Sør-Asia, mogulperioden","body":"Kundan betegner en tradisjon for steininnfatning med bearbeidet gull. Minakari er emaljearbeid, som blant annet ble brukt til fargerike mønstre på smykkets bakside. Met beskriver eksempler der en steinbesatt forside og en dekorert bakside utgjør to sider av det samme kunstverket.","study":"Utform en forside med sentral stein og planlegg et selvstendig emaljemotiv på en separat skisse. Studioets emaljefelt er en forenkling, ikke en modell av kundan-innfatning eller en fysisk bakside.","sources":[["The Met – Three Jewels from South Asia","https://www.metmuseum.org/ja/perspectives/three-jewels-from-south-asia"]],"design":{"type":"pendant","metal":"gold","stone":"ruby","cut":"oval","ornament":"floral","enamel":"green"},"questions":[{"q":"Hva er minakari?","choices":["Emaljearbeid","En kjedelengde","En type poleringsmaskin"],"answer":0,"why":"Minakari viser her til indisk emaljering."},{"q":"Hva viser dekorerte baksider om smykkedesign?","choices":["At baksiden alltid er skjult","At flere sider kan ha et selvstendig uttrykk","At innfatning er unødvendig"],"answer":1,"why":"Smykket kan utformes som en helhet rundt hele objektet."}]},{"id":"qing","title":"Qing – farge i hodeornamenter","group":"Tradisjoner","period":"Kina, 1644–1911","body":"Hodeornamenter fra Qing-dynastiet i Mets samling kombinerer gull, forgylt metall, glass, steiner og isfuglfjær. Fjærene bidro til en særegen fargevirkning. Materiallisten viser at fargen i et historisk smykke ikke nødvendigvis kommer fra emalje eller mineraler.","study":"Studer kontrasten mellom metall og blå felt med moderne, lovlige og etisk forsvarlige materialalternativer. Ikke bruk fuglefjær som historisk materialoppskrift.","sources":[["The Met – Ornaments for a Headdress","https://www.metmuseum.org/art/collection/search/60801"],["The Met – Ornaments for a Woman’s Hat","https://www.metmuseum.org/art/collection/search/60800"]],"design":{"type":"earrings","metal":"gold","stone":"sapphire","ornament":"floral","enamel":"blue"},"questions":[{"q":"Hvilket materiale ga farge i de beskrevne historiske ornamentene?","choices":["Bare plast","Bare diamanter","Blant annet isfuglfjær"],"answer":2,"why":"Museets materialregistrering nevner fjær sammen med metall og andre materialer."},{"q":"Hva er et egnet moderne designstudium?","choices":["Et blått fargefelt med et ansvarlig alternativ","Å samle vernede fugler","Å merke en kopi som original"],"answer":0,"why":"Fargeprinsippet kan undersøkes uten å kopiere historisk materialbruk."}]},{"id":"asante","title":"Asante-Akan – gull og hoffets symboler","group":"Tradisjoner","period":"Vest-Afrika, særlig 1800-tallet i de valgte eksemplene","body":"Sirkulære gullanheng kalt akrafokonmu kunne fungere som embets- og beskyttelsessymboler i Akan-hoftradisjoner, blant annet hos Asante i dagens Ghana. Museumsobjekter viser sentrale relieffer og radiære mønstre. Betydningen knytter seg til hoffets roller og åndelige ansvar, ikke bare dekor.","study":"Undersøk radiær komposisjon og metallrelieff som abstrakte formprinsipper. Unngå å kopiere embetssymboler eller hevde kulturell autentisitet.","sources":[["The Met – Akrafokonmu","https://www.metmuseum.org/art/collection/search/318430"],["Smithsonian – Pendant","https://africa.si.edu/collection/object/nmafa_2010-10-1"]],"design":{"type":"pendant","metal":"gold","stone":"none","ornament":"geometric","finish":"satin"},"questions":[{"q":"Hvilken funksjon kunne akrafokonmu ha?","choices":["Måle hardhet","Markere en hoffrolle og beskyttelse","Feste en moderne klokke"],"answer":1,"why":"Gullskivene hadde betydning innenfor bestemte hofftradisjoner."},{"q":"Hvordan bør eleven bruke denne tradisjonen?","choices":["Selge en kopi som autentisk","Anta at alle motiver betyr det samme","Studere formprinsipper og respektere symbolenes kontekst"],"answer":2,"why":"Form og kulturell funksjon kan ikke ukritisk skilles fra hverandre."}]},{"id":"calder","title":"Alexander Calder – bærbar skulptur","group":"Kunstnere","period":"1900-tallet","body":"Alexander Calder (1898–1976) er kjent for skulptur, men skapte også smykker. Met har vist armbånd, halskjeder, brosjer og andre former, hvor mange var personlige gaver. Smykkene gir et utgangspunkt for å undersøke hvordan linjer og rom kan overføres fra skulptur til kroppsnær form.","study":"Lag et smykke med åpne linjer og tydelig rytme. Vurder visuell balanse og fysisk innfesting hver for seg; malen er ikke en kopi av et Calder-verk.","sources":[["The Met – Calder Jewelry","https://www.metmuseum.org/exhibitions/listings/2008/calder-jewelry"],["The Met – Necklace","https://www.metmuseum.org/art/collection/search/495569"]],"design":{"type":"bracelet","metal":"silver","stone":"none","ornament":"braid","finish":"satin","width":8},"questions":[{"q":"Hvilket annet kunstfelt er Calder særlig kjent for?","choices":["Skulptur","Romanforfatterskap","Filmklipping"],"answer":0,"why":"Hans skulpturpraksis gir en relevant inngang til smykkene."},{"q":"Hva kan eleven undersøke med en åpen smykkeform?","choices":["At faktisk styrke er garantert","Linjenes rytme og forhold til tomrommet","At metallvekt er irrelevant"],"answer":1,"why":"Åpne former gjør rommet synlig i komposisjonen."}]},{"id":"art-smith","title":"Art Smith – modernistisk kroppsnær form","group":"Kunstnere","period":"Midten av 1900-tallet","body":"Art Smith (1917–1982) var en afroamerikansk modernistisk smykkekunstner som virket i New Yorks Greenwich Village. Met beskriver forbindelser til Calder, surrealisme og afrikansk skulptur. Brooklyn Museums samling rommer blant annet Linked Oval Necklace og Ellington Necklace; de gir innganger til å studere smykker som selvstendige kunstneriske former.","study":"Utform en abstrakt silhuett der både metallflater og åpninger er tydelige. Undersøk hvordan formen følger kroppen uten å kopiere en navngitt original.","sources":[["The Met – Art Smith, Necklace","https://www.metmuseum.org/art/collection/search/497596"],["Brooklyn Museum – Linked Oval Necklace","https://opencollection.brooklynmuseum.org/objects/179126"]],"design":{"type":"bracelet","metal":"silver","stone":"none","ornament":"none","width":18,"finish":"brushed"},"questions":[{"q":"Hvilket kunstmiljø knyttes Art Smith til?","choices":["Etruskisk oldtid","Qing-hofet","Modernismen i Greenwich Village"],"answer":2,"why":"Smith virket i New Yorks kunstmiljø i det 20. århundret."},{"q":"Hvilken undersøkelse passer til smykket som skulpturell form?","choices":["Forholdet mellom kropp, silhuett og tomrom","Kun butikkens logo","Bare antall edelsteiner"],"answer":0,"why":"Smykket har et selvstendig romlig uttrykk på kroppen."}]}];
const libraryVolumes=[{id:'I',title:'Verdens smykketradisjoner',ids:libraryEntries.map(e=>e.id)},{id:'II',title:'Nordisk smykkekunst og europeiske mestere',ids:["georg-jensen","rene-lalique","faberge","david-andersen","bunadssolv","sami-risku","arts-crafts","gijs-bakker"]}];
libraryEntries.push(...[{"id":"georg-jensen","title":"Georg Jensen – skulpturelt sølv","group":"Kunstnere","period":"Danmark, tidlig 1900-tall","body":"Georg Jensens sølvverksted åpnet i København i 1904. Nationalmuseums anheng fra perioden viser hvordan blad- og blomstermotiver ble formet i sølv. Organisk ornamentikk og metalloverflatens egen karakter er sentrale i dette eksempelet på nordisk art nouveau.","study":"Lag en sølvkomposisjon der én bladform gjentas i to størrelser. Undersøk hvordan blanke og roligere flater kan skape hierarki.","sources":[["Nationalmuseum – Pendant necklace","https://collection.nationalmuseum.se/en/collection/item/93796/"],["Georg Jensen – verkstedets historie","https://www.georgjensen.com/global/explore/georg-jensen"]],"design":{"type":"pendant","metal":"silver","stone":"none","ornament":"floral","finish":"satin"},"questions":[{"q":"Hvilket materiale preger mange av Jensens tidlige smykker?","choices":["Sølv","Betong","Papir"],"answer":0,"why":"Nationalmuseums eksempel viser sølv med planteornamentikk."},{"q":"Hvordan kan planteformen brukes i et selvstendig design?","choices":["Ved å kopiere et bestemt originalverk","Ved å variere motivets størrelse og rytme","Ved å skjule alle metallflater"],"answer":1,"why":"Formprinsippet kan videreutvikles uten å kopiere originalen."}]},{"id":"rene-lalique","title":"René Lalique – natur og materialpoesi","group":"Kunstnere","period":"Frankrike, omkring 1900","body":"Lalique utvidet smykkekunstens materialpalett med blant annet glass, emalje og horn. Walters Art Museums orkidékam fra 1903–1904 forener planteform og transparent emaljearbeid. Eksempelet viser at materialets visuelle egenskaper kan være viktigere for uttrykket enn råvareprisen.","study":"Utform en asymmetrisk plantekomposisjon med emaljefelt og metallinjer. Bruk moderne ansvarlige materialalternativer; studioet simulerer ikke gjennomsiktig vindusemalje fysisk.","sources":[["Walters Art Museum – Orchid Comb","https://art.thewalters.org/object/57.936/"],["Musée Lalique – Jewellery","https://www.musee-lalique.com/en/discover/the-collections/jewellery/"]],"design":{"type":"pendant","metal":"gold","stone":"none","ornament":"floral","enamel":"green","width":7},"questions":[{"q":"Hvilket grep utvidet Lalique smykkekunstens uttrykk med?","choices":["Bare bruk av diamanter","Bare standardiserte maskindeler","Kombinasjon av glass, emalje og andre materialer"],"answer":2,"why":"Lalique utforsket materialenes uttrykksmuligheter."},{"q":"Hva er et egnet studie av orkidéformen?","choices":["Organisk asymmetri og fargefelt","En priskopi av originalen","En garanti for at emaljen holder"],"answer":0,"why":"Komposisjon kan studeres separat fra fysisk materialstyrke."}]},{"id":"faberge","title":"Peter Carl Fabergé – emalje og verkstedkunst","group":"Kunstnere","period":"Russland, sent 1800- og tidlig 1900-tall","body":"Fabergés firma samordnet spesialiserte håndverkere i komplekse kunstobjekter. Det danske palassegget i Mets samling har rosa emaljefelt og en skjult miniatyrserie. Royal Collection viser også mosaikkeggets sammensatte steinmønster. Eggene er kunstobjekter, ikke nødvendigvis bærbare smykker.","study":"Overfør prinsippet om avgrensede fargefelt og rytmisk inndeling til et lite anheng, uten å kopiere et keiserlig egg. Planlegg hvordan ulike teknikker kan fordele arbeidet.","sources":[["The Met – Danish Palaces Egg","https://www.metmuseum.org/art/collection/search/238736"],["Royal Collection Trust – The Mosaic Egg","https://www.rct.uk/articles/faberge-the-mosaic-egg"]],"design":{"type":"pendant","metal":"gold","stone":"ruby","cut":"oval","ornament":"geometric","enamel":"red"},"questions":[{"q":"Hva kan Fabergé-verkstedets sammensatte gjenstander lære eleven?","choices":["At bare én teknikk er nødvendig","At flere fagspesialiteter kan samordnes","At et smykke aldri trenger en plan"],"answer":1,"why":"Arbeidsdeling er viktig i komplekse kunstobjekter."},{"q":"Hva er den moderne inspirasjonsmalen?","choices":["Et autentisk keiserlig egg","En fysisk rekonstruksjon","Et selvstendig anheng basert på formprinsipper"],"answer":2,"why":"Designstudiet oversetter et prinsipp til en annen gjenstand."}]},{"id":"david-andersen","title":"David-Andersen – norsk emaljekunst","group":"Kunstnere","period":"Norge, fra 1876","body":"Gullsmedfirmaet David-Andersen ble etablert i Christiania i 1876 og utviklet en betydelig emaljetradisjon. Norsk Folkemuseums utstilling om emalje setter firmaet inn i en bredere norsk håndverkshistorie. Ivar David-Andersen arbeidet blant annet med klare farger i emaljen. Farge og metallstruktur kan inngå i samme designidé.","study":"Lag et par øredobber der to emaljefarger kontrasterer med sølv. Bruk emaljeverkstedet til å prøve avgrensede fargefelt.","sources":[["Norsk Folkemuseum – Emalje","https://norskfolkemuseum.no/emalje---gullsmedarbeid-til-hverdag-og-fest"],["Store norske leksikon – Ivar David-Andersen","https://nkl.snl.no/Ivar_David-Andersen"],["David-Andersen – historie","https://david-andersen.no/om-oss/historien"]],"design":{"type":"earrings","metal":"silver","stone":"none","ornament":"floral","enamel":"blue"},"questions":[{"q":"Hvilken teknikk er særlig relevant i firmaets norske håndverkshistorie?","choices":["Emaljering","Tregravering av trykkplater","Papirbretting"],"answer":0,"why":"Emalje er et sentralt fagfelt i firmaets historie."},{"q":"Hvordan kan metall og emalje virke sammen?","choices":["De må alltid ha lik farge","Metallet kan ramme inn kontrasterende fargefelt","Fargefelt erstatter alle forbindelser"],"answer":1,"why":"Metallkonturer kan strukturere emaljens farger."}]},{"id":"bunadssolv","title":"Norsk bunadsølv – drakt og regional variasjon","group":"Tradisjoner","period":"Norske folkedrakter og bunader","body":"Draktsølv omfatter både pynt og funksjonelle draktdeler som søljer, spenner og knapper. Ulike bygder og draktskikker har ulike former. Store norske leksikon beskriver blant annet skålsøljer med faste skåler. Norsk Folkemuseums sølvsmie viderefører håndverk med blant annet filigran.","study":"Undersøk gjentakelse av sirkler og hengende dekor i et moderne anheng. Ved arbeid med en bestemt bunad må kildene til den lokale draktskikken undersøkes; malen er ikke bunadsølv.","sources":[["Store norske leksikon – Smykker til folkedrakt og bunad","https://snl.no/Smykker_til_folkedrakt_og_bunad"],["Store norske leksikon – skålsølje","https://snl.no/sk%C3%A5ls%C3%B8lje"],["Norsk Folkemuseum – Kunsthåndverkerne","https://norskfolkemuseum.no/kunsthandverkerne"]],"design":{"type":"pendant","metal":"silver","stone":"none","ornament":"filigree","finish":"satin"},"questions":[{"q":"Hva kan draktsølv omfatte i tillegg til pynt?","choices":["Kun malerier","Kun edelstener","Spenner og knapper"],"answer":2,"why":"Draktsølv kan ha både praktisk og dekorativ funksjon."},{"q":"Hva må undersøkes ved valg av sølv til en bestemt bunad?","choices":["Den lokale draktskikken","Kun dagens gullpris","At alle regioner bruker samme sølje"],"answer":0,"why":"Drakttradisjoner varierer regionalt."}]},{"id":"sami-risku","title":"Samisk draktsølv – risku og solju","group":"Tradisjoner","period":"Sápmi, historiske og levende tradisjoner","body":"Sølvbrosjer inngår i flere samiske drakttradisjoner. Cambridge-museet registrerer navn som solju og risko i ulike områder. Museum of International Folk Art har nyere risku-eksempler med gravert dekor og små hengende metalldeler. Samisk draktbruk uttrykker tilhørighet og varierer med sted og situasjon.","study":"Undersøk abstrakt sirkelrytme og bevegelse i et eget anheng. Ikke presenter et generelt design som samisk draktsølv, og bruk samiske fagpersoner og kilder ved studier av bestemte drakttradisjoner.","sources":[["Museum of Archaeology and Anthropology – Solju","https://collections.maa.cam.ac.uk/objects/553290/"],["Museum of International Folk Art – Risku","https://collection.internationalfolkart.org/objects/89614/risku"],["Tervo mfl. – samisk drakt og tilhørighet","https://pmc.ncbi.nlm.nih.gov/articles/PMC9578450/"]],"design":{"type":"pendant","metal":"silver","stone":"none","ornament":"geometric","finish":"satin"},"questions":[{"q":"Hva viser de forskjellige navnene på draktbrosjer?","choices":["At samisk draktbruk er identisk overalt","At språk og drakttradisjoner varierer regionalt","At brosjene alltid er moderne oppfinnelser"],"answer":1,"why":"Museumsregistrene viser lokale betegnelser."},{"q":"Hva er en respektfull fremgangsmåte ved et selvstendig design?","choices":["Bruke alle symboler uten kontekst","Merke et generelt anheng som autentisk samisk","Skille formstudium fra autentisk draktarbeid"],"answer":2,"why":"Levende drakttradisjoner har egne kulturelle sammenhenger."}]},{"id":"arts-crafts","title":"Arts and Crafts – håndverk som kunstideal","group":"Tradisjoner","period":"Storbritannia, sent 1800- og tidlig 1900-tall","body":"Arts and Crafts-bevegelsen kritiserte sider ved industrialiseringen og fremhevet håndverk og formgivning. V&A beskriver smykker av blant andre Charles Robert Ashbee som ofte brukte historiske forbilder og et mindre prangende uttrykk. Idealene om tilgjengelig skjønnhet sto tidvis i kontrast til håndarbeidets høye kostnader.","study":"Utform et enkelt anheng der metallkontur og én farget stein bærer uttrykket. Sammenlign arbeidet med en mer ornamentert versjon og kalkuler tidsbruken.","sources":[["V&A – How Arts and Crafts influenced fashion","https://www.vam.ac.uk/articles/how-arts-and-crafts-influenced-fashion"],["V&A – Arts and Crafts collections","https://www.vam.ac.uk/collections/arts-and-crafts"]],"design":{"type":"pendant","metal":"silver","stone":"emerald","cut":"oval","ornament":"none","finish":"satin"},"questions":[{"q":"Hvilken verdi fremhevet Arts and Crafts-bevegelsen?","choices":["Håndverk og gjennomtenkt formgivning","At all dekor må maskinproduseres","At råvarepris er eneste kvalitetsmål"],"answer":0,"why":"Bevegelsen løftet frem håndverkets rolle."},{"q":"Hvorfor kunne håndlagde smykker likevel være kostbare?","choices":["De var alltid laget av diamanter","Tidsbruk og håndverksarbeid koster","De var uten arbeidstid"],"answer":1,"why":"Et demokratisk ideal fjerner ikke produksjonskostnaden."}]},{"id":"gijs-bakker","title":"Gijs Bakker og Emmy van Leersum – kunstsmykkets grenser","group":"Kunstnere","period":"Nederland, fra 1960-årene","body":"Gijs Bakker og Emmy van Leersum samarbeidet om minimalistiske smykker i 1960-årene. Museum of Arts and Design beskriver deres arbeid som del av et moderne nederlandsk formspråk. Bakkers verk finnes også i Museum of Fine Arts, Houstons samling av samtidige studiosmykker. Arbeidene gir anledning til å undersøke hvordan kropp, form og idé kan utfordre vanlige smykkekonvensjoner.","study":"Lag et konseptuelt armbånd med tydelig geometrisk silhuett og uten hovedstein. Vurder hvordan størrelse og negativt rom påvirker uttrykket; faktisk komfort krever fysisk testing.","sources":[["Museum of Arts and Design – Gijs Bakker","https://collections.madmuseum.org/people/63/gijs-bakker/objects"],["Museum of Fine Arts Houston – Gijs Bakker","https://emuseum.mfah.org/people/18883/gijs-bakker/objects"]],"design":{"type":"bracelet","metal":"silver","stone":"none","ornament":"none","width":18,"finish":"brushed"},"questions":[{"q":"Hvilket formspråk forbindes med samarbeidet i 1960-årene?","choices":["Barokkens perleprakt","Etruskisk granulasjon","Minimalistisk modernisme"],"answer":2,"why":"Deres samarbeid utforsket et moderne, redusert uttrykk."},{"q":"Hva bør vurderes i et stort konseptuelt kroppssmykke?","choices":["Både silhuett og faktisk komfort","Kun steinens pris","Bare logoen"],"answer":0,"why":"Kroppsnære former må vurderes både visuelt og fysisk."}]}]);
libraryVolumes.push({id:'III',title:'Ornamentikkens verdensatlas',ids:["celtic-interlace","japanese-seigaiha","islamic-geometry","persian-arabesque","maori-pattern","norwegian-rosemaling","byzantine-ornament","art-deco-geometry"]});
libraryEntries.push(...[{"id":"celtic-interlace","title":"Keltisk flettekunst – insulær ornamentikk","group":"Ornamentikk","period":"Irland og Storbritannia, tidlig middelalder","body":"Tara-brosjen er et fremragende eksempel på tidlig irsk metallkunst. Flettede linjer og dyreformer inngår i den tette dekoren. Sammen med andre insulære kunstgjenstander viser den hvordan små ornamentfelt kan organiseres i et større hele. Flettemotiver har ikke én universell betydning.","study":"Undersøk vekslende over- og underføring i en tegnet båndfrise. Bruk studioets flettemotiv som forenklet inspirasjon, ikke som en kopi av brosjen.","sources":[["National Museum of Ireland – tidlig middelalder","https://source.museum.ie/en-IE/collections-research/irish-antiquities-division-collections/collections-list-%281%29/early-medieval"],["Iconotheca – Tara Brooch","https://iconotheca.com/artworks/unknown-irish-goldsmith-tara-brooch-workshop/tara-brooch-national-museum-ireland/"]],"design":{"type":"bracelet","metal":"silver","stone":"none","ornament":"braid","width":16,"finish":"satin"},"questions":[{"q":"Hva skaper inntrykk av en flettet båndstruktur?","choices":["Veksling mellom over- og underføring","Kun metallfargen","At alle linjer slutter ved første kryss"],"answer":0,"why":"Kryss med vekslende visuell lagdeling gir flettevirkning."},{"q":"Hva bør eleven unngå å hevde?","choices":["At motivet har linjer","At alle keltiske flettemønstre har én bestemt symbolbetydning","At mønstre kan gjentas"],"answer":1,"why":"Betydningen må knyttes til den enkelte gjenstandens kontekst."}]},{"id":"japanese-seigaiha","title":"Japansk seigaiha – bølgemønster","group":"Ornamentikk","period":"Japan, historiske tekstil- og dekortradisjoner","body":"Seigaiha er et bølgepreget mønster der konsentriske buer gjentas i forskjøvne rekker. Det finnes blant annet i japanske tekstiler. En tekstilfragmentregistrering ved Nelson-Atkins Museum kombinerer bølger med stiliserte blomster. Det regelmessige mønsteret gir rytme uten å kreve naturtro bølger.","study":"Tegn forskjøvne rekker av halvsirkler og undersøk hvordan mønsteret kan avsluttes ved en smykkekant. Studioets bueornament er et enkelt formstudium, ikke en full seigaiha-flate.","sources":[["Highlighting Japan – japanske mønstre","https://www.gov-online.go.jp/eng/publicity/book/hlj/html/202212/202212_01_en.html"],["Nelson-Atkins – tekstilfragment","https://art.nelson-atkins.org/objects/12105/fragment-from-aigi-with-stylized-flowers-and-wave-pattern-s"],["JAANUS – seigaiha","https://www.aisf.or.jp/~jaanus/deta/s/seigaiha.htm"]],"design":{"type":"bracelet","metal":"silver","stone":"none","ornament":"none","enamel":"blue","customOrnament":{"motif":"arc","layout":"border","count":5,"size":20,"metal":"silver","color":"blue","fill":false}},"questions":[{"q":"Hvilken form er sentral i seigaiha?","choices":["Trekanter uten buer","Portretter","Gjentatte konsentriske buer"],"answer":2,"why":"Buer som gjentas i rekker gir bølgevirkningen."},{"q":"Hva må vurderes når mønsteret møter en kant?","choices":["Hvordan rapporten avsluttes eller beskæres","Kun smykkets pris","Om alle buer må erstattes med steiner"],"answer":0,"why":"En tydelig kantavslutning binder ornament og smykkeform sammen."}]},{"id":"islamic-geometry","title":"Geometrisk ornament – stjerner og rapporter","group":"Ornamentikk","period":"Islamske kunsttradisjoner, flere regioner og perioder","body":"Geometrisk dekor i islamsk kunst kan bygges fra sirkler, polygoner og stjerneformer. Et grunnmotiv kan gjentas slik at mønsteret tenkes videre utenfor den synlige flaten. Geometriske, vegetale, kalligrafiske og figurative uttrykk finnes i ulike sammenhenger; geometrien er ikke hele den islamske kunsttradisjonen.","study":"Bygg en radiær stjernekomposisjon i ornamentverkstedet. Sammenlign rotasjonssymmetri med en rapport som gjentas langs et bånd.","sources":[["The Met – Geometric Patterns in Islamic Art","https://www.metmuseum.org/es/essays/geometric-patterns-in-islamic-art"],["The Met – Primary Characteristics of Islamic Geometric Decoration","https://www.metmuseum.org/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-three/primary-characteristics-of-islamic-geometric-decoration"]],"design":{"type":"pendant","metal":"gold","stone":"none","ornament":"none","customOrnament":{"motif":"diamond","layout":"radial","count":8,"size":23,"metal":"gold","color":"blue"}},"questions":[{"q":"Hva er en mønsterrapport?","choices":["En faktura","En enhet som gjentas i et mønster","Et bestemt metall"],"answer":1,"why":"Rapporten er den gjentakbare delen av komposisjonen."},{"q":"Hva skiller rotasjonssymmetri fra repetisjon langs et bånd?","choices":["De er alltid identiske","Rotasjon krever edelstener","Rotasjon gjentar formen rundt et sentrum"],"answer":2,"why":"Båndrepetisjon forflytter formen langs en retning."}]},{"id":"persian-arabesque","title":"Persisk ornamentikk – palmetter og slyngranker","group":"Ornamentikk","period":"Iran, særlig safavidisk tid","body":"Safavidiske tepper og manuskriptdekor kan ha blomster, palmetter, slyngende ranker og sentrale medaljonger. Seley-teppet viser et medaljongmotiv kombinert med blomster og skybånd. Mønstre kunne vandre mellom tekstil, bokkunst og arkitektoniske flater.","study":"Undersøk en sentral medaljong med bladformer i en roligere ytterramme. La slynglinjene binde formene sammen; inspirasjonsmalen er et selvstendig smykke, ikke en tepperekonstruksjon.","sources":[["The Met – Seley Carpet","https://www.metmuseum.org/art/collection/search/452921"],["The Met – Anhalt Medallion Carpet","https://www.metmuseum.org/art/collection/search/450716"]],"design":{"type":"pendant","metal":"gold","stone":"ruby","cut":"oval","ornament":"floral","customOrnament":{"motif":"leaf","layout":"radial","count":6,"size":20,"metal":"gold","color":"green"}},"questions":[{"q":"Hva betegner en palmett?","choices":["Et stilisert planteornament","En type betaling","Et instrument for steinmåling"],"answer":0,"why":"Palmetten har en stilisert, ofte vifteaktig planteform."},{"q":"Hva kan medaljongen gjøre i komposisjonen?","choices":["Fjerne all rytme","Etablere et visuelt sentrum","Fastsette metallinnholdet"],"answer":1,"why":"En fremhevet sentral form kan organisere omgivende dekor."}]},{"id":"maori-pattern","title":"Māori-formtradisjoner – kōwhaiwhai og whakairo","group":"Ornamentikk","period":"Aotearoa New Zealand, levende tradisjoner","body":"Kōwhaiwhai er malte mønstre, blant annet i møtehus, mens whakairo omfatter utskjæringskunst. Te Papa forklarer hvordan slike uttrykk kan formidle whakapapa, tilknytning til forfedre og fellesskap. Motivene må derfor forstås i sin kulturelle sammenheng, ikke som en katalog av universelle dekorasjonssymboler.","study":"Studer generelt hvordan en kurve kan variere og vokse. Lag en egen abstrakt form uten å kopiere iwi-spesifikke mønstre eller markedsføre den som autentisk Māori-kunst. Søk veiledning fra relevante Māori-kunstnere ved kulturspesifikt arbeid.","sources":[["Te Papa – patterns of nature within our cultures","https://www.tepapa.govt.nz/learn/for-educators/teaching-resources/ko-au-te-taiao/ko-au-te-taiao-create/who-are-our-ancestors-and-what-are-their-stories/activity-b-exploring-the-patterns-of-nature-within-our-cultures"],["Te Papa – master carver Sam Hauwaho","https://www.tepapa.govt.nz/digital-museum/explore-digital-museum/te-ao-maori-matauranga-culture-language-and-history/watch-master-carver-sam-hauwaho-creating-whaka-iro"]],"design":{"type":"pendant","metal":"silver","stone":"none","ornament":"none","finish":"satin"},"questions":[{"q":"Hva kan kōwhaiwhai formidle?","choices":["Kun en tilfeldig farge","En bestemt metallpris","Slektskap og kulturell tilhørighet"],"answer":2,"why":"Te Papa knytter mønstrene blant annet til whakapapa."},{"q":"Hva er et respektfullt selvstendig formstudium?","choices":["Utvikle egne abstrakte kurver uten å hevde kulturell autentisitet","Kopiere alle mønstre uten kontekst","Bruke en generisk symbolforklaring for alle iwi"],"answer":0,"why":"Et abstrakt formstudium er ikke det samme som autentisk tradisjonsarbeid."}]},{"id":"norwegian-rosemaling","title":"Norsk rosemaling – bladrytme og regional stil","group":"Ornamentikk","period":"Norge, særlig bygdekunst fra 1700- og 1800-tallet","body":"Rosemaling er en del av norsk folkekunst og utviklet ulike regionale uttrykk, blant annet i Hallingdal og Telemark. Malte bruksgjenstander og interiører viser hvordan blomster- og bladformer kan tilpasses en avgrenset flate. Lokale tradisjoner ble også påvirket av impulser utenfra.","study":"Lag en moderne emaljeskisse med bladformer og en begrenset fargepalett. Sammenlign en speilsymmetrisk løsning med en friere komposisjon uten å kalle den en autentisk regional rosemaling.","sources":[["Norsk Folkemuseum – Folkekunst","https://norskfolkemuseum.no/Folkekunst"],["Store norske leksikon – rosemaling","https://snl.no/rosemaling"]],"design":{"type":"earrings","metal":"silver","stone":"none","ornament":"floral","enamel":"red","customOrnament":{"motif":"leaf","layout":"mirror","count":4,"size":18,"metal":"silver","color":"green"}},"questions":[{"q":"Hva kjennetegner norsk rosemaling som tradisjon?","choices":["At alle områder har helt identisk stil","At regionale uttrykk varierer","At den bare brukes på smykker"],"answer":1,"why":"Hallingdal, Telemark og andre områder utviklet særpreg."},{"q":"Hva kan undersøkes i emaljeskissen?","choices":["Bare verkstedets navn","At fysisk emalje er godkjent","Bladrytme og fargeforhold på en begrenset flate"],"answer":2,"why":"Form og farge kan studeres uavhengig av teknisk godkjenning."}]},{"id":"byzantine-ornament","title":"Bysantinsk ornament – gull og gjennombrutt dekor","group":"Ornamentikk","period":"Bysants, senantikken og middelalderen","body":"Bysantinske smykker kunne kombinere gull, ornamenter og kristne symboler. Mets gullhalskjede med ornamenter har blant annet bladformer, kors og små vaseformer adskilt av sekskantede mellomledd. Andre gjenstander viser gjennombrutt dekor i gullplater. De historiske symbolenes religiøse kontekst er viktig.","study":"Arbeid med en serie små bladformer og geometriske mellomrom. Undersøk forskjellen mellom dekorert flate og faktisk gjennombrutt konstruksjon; studioet dokumenterer ikke fysisk styrke.","sources":[["The Met – Gold Necklace with Ornaments","https://www.metmuseum.org/art/collection/search/464034"],["The Met – Crossbow Brooch","https://www.metmuseum.org/art/collection/search/466286?searchField=All"],["The Met – Gold Necklace with Pendant Cross","https://www.metmuseum.org/art/collection/search/464064"]],"design":{"type":"pendant","metal":"gold","stone":"none","ornament":"filigree","customOrnament":{"motif":"leaf","layout":"radial","count":4,"size":18,"metal":"gold","color":"green","fill":false}},"questions":[{"q":"Hva kan mellomledd bidra med i et ornamentert halskjede?","choices":["Rytme og avstand mellom motivene","Endring av mineralhardhet","Automatisk fysisk sertifisering"],"answer":0,"why":"Mellomledd organiserer avstanden og repetisjonen."},{"q":"Hva må kontrolleres ved gjennombrutt dekor?","choices":["Bare prisen","Faktiske forbindelser og styrke","Kun fargen"],"answer":1,"why":"En visuell åpning viser ikke alene om metallet tåler belastning."}]},{"id":"art-deco-geometry","title":"Art deco-geometri – trinn, akser og kontrast","group":"Ornamentikk","period":"Europa og internasjonale designmiljøer, særlig 1920- og 1930-årene","body":"Art deco-smykker bruker ofte tydelig geometri, kontraster og konsentrerte steinpartier. V&A fremhever blant annet Raymond Templiers geometriske smykker og stilens forbindelse med modernitet. Formspråket hadde flere historiske og internasjonale inspirasjonskilder.","study":"Bygg en ringkomposisjon med en firkantet hovedstein, geometrisk dekor og tydelig kontrast mellom stein, metall og emalje. Sammenlign aksebalanse med en forskjøvet komposisjon.","sources":[["V&A – An introduction to Art Deco","https://www.vam.ac.uk/articles/an-introduction-to-art-deco"],["V&A – A history of jewellery","https://www.vam.ac.uk/articles/a-history-of-jewellery"]],"design":{"type":"ring","metal":"silver","stone":"sapphire","cut":"square","ornament":"geometric","enamel":"black","width":15,"customOrnament":{"motif":"diamond","layout":"mirror","count":4,"size":16,"metal":"silver","color":"blue"}},"questions":[{"q":"Hvilken kombinasjon egner seg til dette art deco-studiet?","choices":["Kun tilfeldige organiske linjer","Ingen formkontraster","Tydelige geometriske former og kontraster"],"answer":2,"why":"Geometri og kontrast er sentrale virkemidler i mange art deco-smykker."},{"q":"Hva undersøkes ved å forskyve et motiv fra midtaksen?","choices":["Endringer i balanse og hierarki","Metallets kjemiske sammensetning","Automatisk markedspris"],"answer":0,"why":"Plassering påvirker visuell tyngde og fokus."}]}]);
const libraryGet=id=>libraryEntries.find(e=>e.id===id)||null;
function libraryStatus(raw){const passed=libraryNormalize(raw);return libraryVolumes.map(v=>{const rows=v.ids.map(libraryGet),done=rows.filter(e=>passed.includes(e.id)),points=rows.reduce((n,e)=>n+e.questions.length,0);return {...v,current:done.length,total:rows.length,points,earnedPoints:done.reduce((n,e)=>n+e.questions.length,0),earned:done.length===rows.length}})}
function libraryRecord(raw,id){const v=libraryStatus(raw).find(v=>v.id===id);return v?.earned?{schema:'kunstakademiet.smykkeverksted.art-library-record',version:1,volume:v.id,passed:v.ids,points:v.points,digitalLearningOnly:true,publicQualification:false}:null}

function libraryNormalize(raw){return [...new Set(Array.isArray(raw)?raw.filter(id=>libraryGet(id)):[])]}
function librarySubmit(raw,id,answers){const passed=libraryNormalize(raw),e=libraryGet(id);if(!e)return{passed,status:'invalid'};if(!Array.isArray(answers)||answers.length!==e.questions.length||answers.some((v,i)=>!Number.isInteger(v)||v<0||v>=e.questions[i].choices.length))return{passed,status:'incomplete'};const score=e.questions.reduce((s,q,i)=>s+Number(q.answer===answers[i]),0);return{passed:score===e.questions.length?libraryNormalize([...passed,id]):passed,status:score===e.questions.length?'passed':'retry',score,total:e.questions.length}}
function librarySearch(query,group='all',volume='all'){const fold=s=>String(s).toLocaleLowerCase('nb').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ø','o').replaceAll('æ','ae'),words=fold(query||'').trim().split(/\s+/).filter(Boolean);return libraryEntries.filter(e=>(volume==='all'||libraryVolumes.find(v=>v.id===volume)?.ids.includes(e.id))&&(group==='all'||group===e.group)&&words.every(w=>fold([e.title,e.period,e.body,e.study].join(' ')).includes(w)))}
const library={entries:libraryEntries,volumes:libraryVolumes,status:libraryStatus,record:libraryRecord,get:libraryGet,normalize:libraryNormalize,submit:librarySubmit,search:librarySearch,template:id=>{const e=libraryGet(id);return e?JSON.parse(JSON.stringify(e.design)):null}};
root.JewelryStyles={entries,get,normalize,answer,template,library};
})(globalThis);
