/* International 24-language target registry; only implemented navigation translations are enabled. */
(() => {
'use strict';
const locales = {
  "nb": [
    "Norsk bokmål",
    "nb-NO"
  ],
  "nn": [
    "Norsk nynorsk",
    "nn-NO"
  ],
  "sv": [
    "Svenska",
    "sv-SE"
  ],
  "da": [
    "Dansk",
    "da-DK"
  ],
  "fi": [
    "Suomi",
    "fi-FI"
  ],
  "is": [
    "Íslenska",
    "is-IS"
  ],
  "en": [
    "English",
    "en"
  ],
  "fr": [
    "Français",
    "fr-FR"
  ],
  "pt": [
    "Português",
    "pt-PT"
  ],
  "es": [
    "Español",
    "es-ES"
  ],
  "de": [
    "Deutsch",
    "de-DE"
  ],
  "zh": [
    "简体中文",
    "zh-Hans"
  ],
  "hi": [
    "हिन्दी",
    "hi-IN"
  ],
  "ar": [
    "العربية",
    "ar"
  ],
  "bn": [
    "বাংলা",
    "bn-BD"
  ],
  "ru": [
    "Русский",
    "ru-RU"
  ],
  "ur": [
    "اردو",
    "ur-PK"
  ],
  "id": [
    "Bahasa Indonesia",
    "id-ID"
  ],
  "ja": [
    "日本語",
    "ja-JP"
  ],
  "ha": [
    "Hausa",
    "ha"
  ],
  "pa": [
    "ਪੰਜਾਬੀ",
    "pa-Guru"
  ],
  "tr": [
    "Türkçe",
    "tr-TR"
  ],
  "vi": [
    "Tiếng Việt",
    "vi-VN"
  ],
  "ko": [
    "한국어",
    "ko-KR"
  ]
};
const messages = {
  "nb": {
    "app": "Smykkeverkstedet",
    "menu": "Meny",
    "close": "Lukk",
    "home": "Forside",
    "academy": "Min utdanning",
    "gallery": "Min kolleksjon",
    "design": "Designstudio",
    "practice": "Verkstedsoppgaver",
    "necklace": "Halskjedestudio",
    "collection-set": "Kolleksjonsverksted",
    "bench": "Gullsmedbenken",
    "beads": "Perleverksted",
    "enamel": "Emaljeverksted",
    "engraving": "Graveringsverksted",
    "filigree": "Filigranverksted",
    "forming": "Metallforming",
    "casting": "Støpeverksted",
    "chains": "Kjede- og lenkeverksted",
    "school": "Smykkeskolen",
    "lexicon": "Smykkeleksikon",
    "styles": "Stilbibliotek",
    "gemology": "Edelstensakademiet",
    "lapidary": "Edelstensliperi",
    "economy": "Materialøkonomi",
    "brand": "Mitt smykkemerke",
    "photo": "Fotostudio",
    "group1": "Design og kolleksjon",
    "group2": "Kunsthåndverk og teknikk",
    "group3": "Fagstudier",
    "group4": "Fra idé til presentasjon",
    "language": "Språk",
    "partial": "Foreløpig er bare navigasjonen oversatt. Faginnholdet er på norsk.",
    "planned": "Planlagt",
    "homeLabel": "Smykkeverkstedet – forside",
    "mainMenu": "Hovedmeny"
  },
  "en": {
    "app": "Jewellery Workshop",
    "menu": "Menu",
    "close": "Close",
    "home": "Home",
    "academy": "My education",
    "gallery": "My collection",
    "design": "Design studio",
    "practice": "Workshop exercises",
    "necklace": "Necklace studio",
    "collection-set": "Collection workshop",
    "bench": "Goldsmith's bench",
    "beads": "Bead workshop",
    "enamel": "Enamelling workshop",
    "engraving": "Engraving workshop",
    "filigree": "Filigree workshop",
    "forming": "Metal forming",
    "casting": "Casting workshop",
    "chains": "Chain and link workshop",
    "school": "Jewellery school",
    "lexicon": "Jewellery encyclopaedia",
    "styles": "Style library",
    "gemology": "Gemstone academy",
    "lapidary": "Gem cutting",
    "economy": "Material economics",
    "brand": "My jewellery brand",
    "photo": "Photo studio",
    "group1": "Design and collection",
    "group2": "Craft and technique",
    "group3": "Specialist studies",
    "group4": "From idea to presentation",
    "language": "Language",
    "partial": "Only navigation is translated so far. Learning content is in Norwegian.",
    "planned": "Planned",
    "homeLabel": "Jewellery Workshop – home",
    "mainMenu": "Main menu"
  },
  "fr": {
    "app": "Atelier de joaillerie",
    "menu": "Menu",
    "close": "Fermer",
    "home": "Accueil",
    "academy": "Ma formation",
    "gallery": "Ma collection",
    "design": "Studio de création",
    "practice": "Exercices d’atelier",
    "necklace": "Studio de colliers",
    "collection-set": "Atelier de collection",
    "bench": "Établi du bijoutier",
    "beads": "Atelier de perles",
    "enamel": "Atelier d’émaillage",
    "engraving": "Atelier de gravure",
    "filigree": "Atelier de filigrane",
    "forming": "Mise en forme du métal",
    "casting": "Atelier de fonte",
    "chains": "Atelier de chaînes et de maillons",
    "school": "École de bijouterie",
    "lexicon": "Encyclopédie de la bijouterie",
    "styles": "Bibliothèque des styles",
    "gemology": "Académie des pierres précieuses",
    "lapidary": "Taille des pierres",
    "economy": "Économie des matériaux",
    "brand": "Ma marque de bijoux",
    "photo": "Studio photo",
    "group1": "Création et collection",
    "group2": "Artisanat et techniques",
    "group3": "Études spécialisées",
    "group4": "De l’idée à la présentation",
    "language": "Langue",
    "partial": "Seule la navigation est traduite pour le moment. Le contenu pédagogique est en norvégien.",
    "planned": "Prévu",
    "homeLabel": "Atelier de joaillerie – accueil",
    "mainMenu": "Menu principal"
  },
  "pt": {
    "app": "Oficina de joalharia",
    "menu": "Menu",
    "close": "Fechar",
    "home": "Início",
    "academy": "A minha formação",
    "gallery": "A minha coleção",
    "design": "Estúdio de design",
    "practice": "Exercícios de oficina",
    "necklace": "Estúdio de colares",
    "collection-set": "Oficina de coleções",
    "bench": "Bancada de ourives",
    "beads": "Oficina de contas",
    "enamel": "Oficina de esmaltação",
    "engraving": "Oficina de gravação",
    "filigree": "Oficina de filigrana",
    "forming": "Conformação de metais",
    "casting": "Oficina de fundição",
    "chains": "Oficina de correntes e elos",
    "school": "Escola de joalharia",
    "lexicon": "Enciclopédia de joalharia",
    "styles": "Biblioteca de estilos",
    "gemology": "Academia de gemas",
    "lapidary": "Lapidação de gemas",
    "economy": "Economia dos materiais",
    "brand": "A minha marca de joias",
    "photo": "Estúdio fotográfico",
    "group1": "Design e coleção",
    "group2": "Artesanato e técnicas",
    "group3": "Estudos especializados",
    "group4": "Da ideia à apresentação",
    "language": "Idioma",
    "partial": "Por enquanto, apenas a navegação está traduzida. O conteúdo didático está em norueguês.",
    "planned": "Previsto",
    "homeLabel": "Oficina de joalharia – início",
    "mainMenu": "Menu principal"
  },
  "es": {
    "app": "Taller de joyería",
    "menu": "Menú",
    "close": "Cerrar",
    "home": "Inicio",
    "academy": "Mi formación",
    "gallery": "Mi colección",
    "design": "Estudio de diseño",
    "practice": "Ejercicios de taller",
    "necklace": "Estudio de collares",
    "collection-set": "Taller de colecciones",
    "bench": "Banco de joyero",
    "beads": "Taller de cuentas",
    "enamel": "Taller de esmaltado",
    "engraving": "Taller de grabado",
    "filigree": "Taller de filigrana",
    "forming": "Conformado de metales",
    "casting": "Taller de fundición",
    "chains": "Taller de cadenas y eslabones",
    "school": "Escuela de joyería",
    "lexicon": "Enciclopedia de joyería",
    "styles": "Biblioteca de estilos",
    "gemology": "Academia de gemas",
    "lapidary": "Talla de gemas",
    "economy": "Economía de materiales",
    "brand": "Mi marca de joyería",
    "photo": "Estudio fotográfico",
    "group1": "Diseño y colección",
    "group2": "Artesanía y técnicas",
    "group3": "Estudios especializados",
    "group4": "De la idea a la presentación",
    "language": "Idioma",
    "partial": "Por ahora solo se ha traducido la navegación. El contenido didáctico está en noruego.",
    "planned": "Previsto",
    "homeLabel": "Taller de joyería – inicio",
    "mainMenu": "Menú principal"
  },
  "de": {
    "app": "Schmuckwerkstatt",
    "menu": "Menü",
    "close": "Schließen",
    "home": "Startseite",
    "academy": "Meine Ausbildung",
    "gallery": "Meine Kollektion",
    "design": "Designstudio",
    "practice": "Werkstattübungen",
    "necklace": "Halskettenstudio",
    "collection-set": "Kollektionswerkstatt",
    "bench": "Goldschmiedewerkbank",
    "beads": "Perlenwerkstatt",
    "enamel": "Emaillewerkstatt",
    "engraving": "Gravurwerkstatt",
    "filigree": "Filigranwerkstatt",
    "forming": "Metallumformung",
    "casting": "Gusswerkstatt",
    "chains": "Ketten- und Gliederwerkstatt",
    "school": "Schmuckschule",
    "lexicon": "Schmucklexikon",
    "styles": "Stilbibliothek",
    "gemology": "Edelsteinakademie",
    "lapidary": "Edelsteinschleiferei",
    "economy": "Materialwirtschaft",
    "brand": "Meine Schmuckmarke",
    "photo": "Fotostudio",
    "group1": "Design und Kollektion",
    "group2": "Kunsthandwerk und Technik",
    "group3": "Fachstudien",
    "group4": "Von der Idee zur Präsentation",
    "language": "Sprache",
    "partial": "Bisher ist nur die Navigation übersetzt. Die Lerninhalte sind auf Norwegisch.",
    "planned": "Geplant",
    "homeLabel": "Schmuckwerkstatt – Startseite",
    "mainMenu": "Hauptmenü"
  },
  "nn": {
    "app": "Smykkeverkstaden",
    "menu": "Meny",
    "close": "Lukk",
    "home": "Framside",
    "academy": "Mi utdanning",
    "gallery": "Min kolleksjon",
    "design": "Designstudio",
    "practice": "Verkstadsoppgåver",
    "necklace": "Halskjedestudio",
    "collection-set": "Kolleksjonsverkstad",
    "bench": "Gullsmedbenken",
    "beads": "Perleverkstad",
    "enamel": "Emaljeverkstad",
    "engraving": "Graveringsverkstad",
    "filigree": "Filigranverkstad",
    "forming": "Metallforming",
    "casting": "Støypeverkstad",
    "chains": "Kjede- og lekkjeverkstad",
    "school": "Smykkeskulen",
    "lexicon": "Smykkeleksikon",
    "styles": "Stilbibliotek",
    "gemology": "Edelsteinsakademiet",
    "lapidary": "Edelsteinssliperi",
    "economy": "Materialøkonomi",
    "brand": "Mitt smykkemerke",
    "photo": "Fotostudio",
    "group1": "Design og kolleksjon",
    "group2": "Kunsthandverk og teknikk",
    "group3": "Fagstudium",
    "group4": "Frå idé til presentasjon",
    "language": "Språk",
    "partial": "Førebels er berre navigasjonen omsett. Faginnhaldet er på norsk.",
    "planned": "Planlagt",
    "homeLabel": "Smykkeverkstaden – framside",
    "mainMenu": "Hovudmeny"
  },
  "sv": {
    "app": "Smyckesverkstaden",
    "menu": "Meny",
    "close": "Stäng",
    "home": "Startsida",
    "academy": "Min utbildning",
    "gallery": "Min kollektion",
    "design": "Designstudio",
    "practice": "Verkstadsövningar",
    "necklace": "Halsbandsstudio",
    "collection-set": "Kollektionsverkstad",
    "bench": "Guldsmedsbänk",
    "beads": "Pärlverkstad",
    "enamel": "Emaljverkstad",
    "engraving": "Gravyrverkstad",
    "filigree": "Filigranverkstad",
    "forming": "Metallformning",
    "casting": "Gjutverkstad",
    "chains": "Kedje- och länkverkstad",
    "school": "Smyckesskolan",
    "lexicon": "Smyckeslexikon",
    "styles": "Stilbibliotek",
    "gemology": "Ädelstensakademin",
    "lapidary": "Ädelstensslipning",
    "economy": "Materialekonomi",
    "brand": "Mitt smyckesmärke",
    "photo": "Fotostudio",
    "group1": "Design och kollektion",
    "group2": "Konsthantverk och teknik",
    "group3": "Fackstudier",
    "group4": "Från idé till presentation",
    "language": "Språk",
    "partial": "Hittills är endast navigeringen översatt. Utbildningsinnehållet är på norska.",
    "planned": "Planerat",
    "homeLabel": "Smyckesverkstaden – startsida",
    "mainMenu": "Huvudmeny"
  },
  "da": {
    "app": "Smykkeværkstedet",
    "menu": "Menu",
    "close": "Luk",
    "home": "Forside",
    "academy": "Min uddannelse",
    "gallery": "Min kollektion",
    "design": "Designstudie",
    "practice": "Værkstedsøvelser",
    "necklace": "Halskædestudie",
    "collection-set": "Kollektionsværksted",
    "bench": "Guldsmedebænk",
    "beads": "Perleværksted",
    "enamel": "Emaljeværksted",
    "engraving": "Graveringsværksted",
    "filigree": "Filigranværksted",
    "forming": "Metalformning",
    "casting": "Støbeværksted",
    "chains": "Kæde- og ledværksted",
    "school": "Smykkeskolen",
    "lexicon": "Smykkeleksikon",
    "styles": "Stilbibliotek",
    "gemology": "Ædelstensakademiet",
    "lapidary": "Ædelstensslibning",
    "economy": "Materialeøkonomi",
    "brand": "Mit smykkemærke",
    "photo": "Fotostudie",
    "group1": "Design og kollektion",
    "group2": "Kunsthåndværk og teknik",
    "group3": "Fagstudier",
    "group4": "Fra idé til præsentation",
    "language": "Sprog",
    "partial": "Indtil videre er kun navigationen oversat. Undervisningsindholdet er på norsk.",
    "planned": "Planlagt",
    "homeLabel": "Smykkeværkstedet – forside",
    "mainMenu": "Hovedmenu"
  },
  "zh": {
    "app": "珠宝工坊",
    "menu": "菜单",
    "close": "关闭",
    "home": "首页",
    "academy": "我的学习",
    "gallery": "我的系列",
    "design": "设计工作室",
    "practice": "工坊练习",
    "necklace": "项链设计室",
    "collection-set": "系列创作工坊",
    "bench": "金工工作台",
    "beads": "串珠工坊",
    "enamel": "珐琅工坊",
    "engraving": "雕刻工坊",
    "filigree": "花丝工坊",
    "forming": "金属成形",
    "casting": "铸造工坊",
    "chains": "链条与链环工坊",
    "school": "珠宝学校",
    "lexicon": "珠宝百科",
    "styles": "风格资料库",
    "gemology": "宝石学院",
    "lapidary": "宝石切磨",
    "economy": "材料经济学",
    "brand": "我的珠宝品牌",
    "photo": "摄影工作室",
    "group1": "设计与系列",
    "group2": "工艺与技术",
    "group3": "专业学习",
    "group4": "从创意到展示",
    "language": "语言",
    "partial": "目前仅翻译了导航，学习内容仍为挪威语。",
    "planned": "计划中",
    "homeLabel": "珠宝工坊 – 首页",
    "mainMenu": "主菜单"
  },
  "ja": {
    "app": "ジュエリー工房",
    "menu": "メニュー",
    "close": "閉じる",
    "home": "ホーム",
    "academy": "マイ学習",
    "gallery": "マイコレクション",
    "design": "デザインスタジオ",
    "practice": "工房演習",
    "necklace": "ネックレススタジオ",
    "collection-set": "コレクション工房",
    "bench": "彫金作業台",
    "beads": "ビーズ工房",
    "enamel": "七宝工房",
    "engraving": "彫刻工房",
    "filigree": "フィリグリー工房",
    "forming": "金属成形",
    "casting": "鋳造工房",
    "chains": "チェーン・リンク工房",
    "school": "ジュエリースクール",
    "lexicon": "ジュエリー事典",
    "styles": "スタイルライブラリ",
    "gemology": "宝石アカデミー",
    "lapidary": "宝石研磨",
    "economy": "材料経済",
    "brand": "マイジュエリーブランド",
    "photo": "写真スタジオ",
    "group1": "デザインとコレクション",
    "group2": "工芸と技術",
    "group3": "専門学習",
    "group4": "アイデアから発表まで",
    "language": "言語",
    "partial": "現在はナビゲーションのみ翻訳されています。学習内容はノルウェー語です。",
    "planned": "予定",
    "homeLabel": "ジュエリー工房 – ホーム",
    "mainMenu": "メインメニュー"
  },
  "ru": {
    "app": "Ювелирная мастерская",
    "menu": "Меню",
    "close": "Закрыть",
    "home": "Главная",
    "academy": "Моё обучение",
    "gallery": "Моя коллекция",
    "design": "Студия дизайна",
    "practice": "Практические задания",
    "necklace": "Студия ожерелий",
    "collection-set": "Мастерская коллекций",
    "bench": "Верстак ювелира",
    "beads": "Мастерская бусин",
    "enamel": "Мастерская эмали",
    "engraving": "Мастерская гравировки",
    "filigree": "Мастерская филиграни",
    "forming": "Формовка металла",
    "casting": "Литейная мастерская",
    "chains": "Мастерская цепей и звеньев",
    "school": "Ювелирная школа",
    "lexicon": "Ювелирная энциклопедия",
    "styles": "Библиотека стилей",
    "gemology": "Академия драгоценных камней",
    "lapidary": "Огранка камней",
    "economy": "Экономика материалов",
    "brand": "Мой ювелирный бренд",
    "photo": "Фотостудия",
    "group1": "Дизайн и коллекция",
    "group2": "Ремесло и техника",
    "group3": "Профессиональное обучение",
    "group4": "От идеи до презентации",
    "language": "Язык",
    "partial": "Пока переведена только навигация. Учебные материалы на норвежском языке.",
    "planned": "Запланировано",
    "homeLabel": "Ювелирная мастерская – главная",
    "mainMenu": "Главное меню"
  }
};
const key = 'smykkeverksted.locale';
const enabled = code => Object.hasOwn(messages,code);
const normalize = code => { const primary = String(code ?? '').trim().toLowerCase().split('-')[0]; return primary === 'no' ? 'nb' : primary; };
const resolve = code => enabled(normalize(code)) ? normalize(code) : 'nb';
const translate = (code,id) => messages[resolve(code)][id] ?? messages.nb[id] ?? id;
globalThis.JewelryI18n = Object.freeze({locales:Object.freeze(locales),enabled,resolve,translate});
if(typeof document === 'undefined') return;
const mount = document.querySelector('.mast-row');
const menu = document.getElementById('studioMenu');
const main = document.querySelector('main');
if(!mount || !menu || !main) return;
let stored;
try { stored = localStorage.getItem(key); } catch {}
const initial = resolve(stored);
const select = document.createElement('select');
select.id = 'studioLanguage';
select.style.cssText = 'width:auto;max-width:9rem;min-height:44px;margin:0;font-size:16px;color:#28251f;background:#fffdf8;';
const label = document.createElement('label');
label.htmlFor = select.id;
label.style.cssText = 'margin:0;display:flex;align-items:center;gap:6px;flex-wrap:wrap;';
const labelText = document.createElement('span');
labelText.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;';
label.append(labelText, select);
for(const [code,[name]] of Object.entries(locales)){
 const option = document.createElement('option');
 option.value = code; option.lang = code; option.textContent = name;
 option.disabled = !enabled(code);
 select.append(option);
}
mount.insertBefore(label,document.getElementById('menuOpen'));
const note = document.createElement('p');
note.id = 'studioLanguageStatus';
note.setAttribute('role','status');
note.style.cssText = 'margin:0 0 12px;padding:8px 12px;font-size:14px;color:#665f53;border:1px solid #ded7ca;border-radius:8px;';
main.prepend(note);
const trailingText = (element,value) => {
 if(!element) return;
 const node = [...element.childNodes].reverse().find(n=>n.nodeType===3 && n.nodeValue.trim());
 if(node) node.nodeValue = value; else element.append(document.createTextNode(value));
};
function apply(code){
 const lang = resolve(code), t = id => translate(lang,id);
 select.value = lang;
 labelText.textContent = t('language');
 for(const option of select.options) if(option.disabled) option.textContent = locales[option.value][0]+' — '+t('planned');
 const title = mount.querySelector('h1 button');
 trailingText(title?.querySelector('span'),t('app'));
 title?.setAttribute('aria-label',t('homeLabel'));
 document.title = t('app')+' | Kunstakademiet';
 trailingText(document.getElementById('menuOpen'),t('menu'));
 trailingText(document.getElementById('menuClose'),t('close'));
 const menuTitle = document.getElementById('menuTitle');
 if(menuTitle) menuTitle.textContent=t('menu');
 const nav = document.getElementById('mainNavigation');
 nav?.setAttribute('aria-label',t('mainMenu'));
 nav?.querySelectorAll('button[data-tab]').forEach(b=>{b.textContent=t(b.dataset.tab);});
 mount.querySelectorAll('.shortcuts button[data-shortcut]').forEach(b=>{b.textContent=t(b.dataset.shortcut);});
 nav?.querySelectorAll('h3').forEach((h,i)=>{h.textContent=t('group'+(i+1));});
 // The body remains Norwegian until content modules are migrated; mark language at the relevant subtree.
 document.documentElement.lang='nb';
 mount.lang=lang; menu.lang=lang; note.lang=lang;
 note.hidden=lang==='nb'; note.textContent=t('partial');
 try { localStorage.setItem(key,lang); } catch {}
}
select.addEventListener('change',()=>apply(select.value));
apply(initial);
})();
