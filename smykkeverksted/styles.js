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
const libraryGet=id=>libraryEntries.find(e=>e.id===id)||null;
function libraryNormalize(raw){return [...new Set(Array.isArray(raw)?raw.filter(id=>libraryGet(id)):[])]}
function librarySubmit(raw,id,answers){const passed=libraryNormalize(raw),e=libraryGet(id);if(!e)return{passed,status:'invalid'};if(!Array.isArray(answers)||answers.length!==e.questions.length||answers.some((v,i)=>!Number.isInteger(v)||v<0||v>=e.questions[i].choices.length))return{passed,status:'incomplete'};const score=e.questions.reduce((s,q,i)=>s+Number(q.answer===answers[i]),0);return{passed:score===e.questions.length?libraryNormalize([...passed,id]):passed,status:score===e.questions.length?'passed':'retry',score,total:e.questions.length}}
function librarySearch(query,group='all'){const fold=s=>String(s).toLocaleLowerCase('nb').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ø','o').replaceAll('æ','ae'),words=fold(query||'').trim().split(/\s+/).filter(Boolean);return libraryEntries.filter(e=>(group==='all'||group===e.group)&&words.every(w=>fold([e.title,e.period,e.body,e.study].join(' ')).includes(w)))}
const library={entries:libraryEntries,get:libraryGet,normalize:libraryNormalize,submit:librarySubmit,search:librarySearch,template:id=>{const e=libraryGet(id);return e?{...e.design}:null}};
root.JewelryStyles={entries,get,normalize,answer,template,library};
})(globalThis);
