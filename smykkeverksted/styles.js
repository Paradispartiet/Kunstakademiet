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
root.JewelryStyles={entries,get,normalize,answer,template};
})(globalThis);
