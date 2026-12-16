# Kunstakademiet

Selvstendig akademi for kunst, design og håndverk. Fast GitHub-eier: Paradispartiet. Akademiene beholdes under Paradispartiet, med selvstendige repositorier. Ingen eierskapsoverføring til AHA-EchoNet er planlagt.

## Smykkeverksted V3 – publisert og teknisk verifisert 16. desember 2026

**[Åpne Smykkeverkstedet](https://paradispartiet.github.io/Kunstakademiet/smykkeverksted/)**

29 fagbøker, 290 V3-fordypninger, 290 V3-caseoppgaver og 2 208 flervalgsoppgaver (1 338 ordinære + 870 V3). Fordypningsprøver og ordinære prøver har separate lagringsspor.

- [Samlet fagregister- og Chromium-kontroll, CI 836](https://github.com/Paradispartiet/Kunstakademiet/actions/runs/49646393312): alle 290 V3-paneler og 870 V3-spørsmål kontrollert ved 390 × 844, 834 × 1194 og 1280 × 800.
- [Integrering, PR #1](https://github.com/Paradispartiet/Kunstakademiet/pull/1): merget, uten filforskjeller mot godkjent arbeidsgren.
- [Produksjonskontroll 1](https://github.com/Paradispartiet/Kunstakademiet/actions/runs/49760404754): offentlig GitHub Pages fra main, rotmappe. Alle 23 applikasjonsfiler returnerte HTTP 200 og identisk SHA-256 med commit `27df02a9f7ede92525547573a34dab13a52469fa`. Pages rapporterte bygging under kontrollen, men de kontrollerte filene var allerede tilgjengelige og samsvarte.
- Ny produksjonskontroll kjøres ved relevante app-endringer på main eller manuelt via Actions.

Progresjon og design lagres lokalt i nettleseren; ingen skysynkronisering er bekreftet. Bruk full sikkerhetskopi før bytte av nettadresse eller enhet. Utdanningen er et digitalt undervisningsmiljø, ikke offentlig mesterbrev, produksjonsgodkjent CAD eller dokumentert praktisk håndverkskompetanse. Full ekstern faglig kildevalidering og manuell visuell inspeksjon gjenstår.

---

## Historisk produksjonslogg

Avsnittene nedenfor beskriver tidligere utviklingsfaser. Eldre opplysninger om manglende publisering, testgren og gjenstående nettlesertester er historiske og erstattet av statusen ovenfor.

## Smykkeverksted

Åpne `smykkeverksted/index.html` i en nettleser. Piloten har roterbar polygonbasert 3D-konseptmodell med 2D-visning, 18 flervalgsleksjoner, fire praktiske designoppdrag, en virtuell gullsmedbenk med fem fremstillingsprosjekter (46 arbeidssteg og 14 verktøy/kontrollpunkter), frivillige refleksjoner, gradvis progresjon og lokal kolleksjon. 3D-geometrien er pedagogisk og forenklet, ikke målfast produksjons-CAD. Ikke publisert app.

Kjør `node smykkeverksted/verify.mjs` fra repo-roten for regresjonskontroll av geometri, quiz, oppdrag, gullsmedprogresjon og lagringskompatibilitet. Nettlesertest på mobil og iPad gjenstår.

## Smykkeleksikon

38 fagartikler i seks kategorier, hver med flervalg og frivillige notater. Søk tolererer norske diakritiske tegn; designstudioet lenker til valgte materialer, steiner, omriss og innfatninger, og gullsmedbenken til gjennomførte arbeidssteg. Lokal progresjon lagres separat. GIA-lenker er lagt inn for utvalgte edelstener og innfatninger; øvrige artikler er redaksjonelle utkast som trenger faglig sluttkontroll. Leksikonets 211 isolerte kontrollscenarier er inkludert i regresjonsskriptet.

## Stilbibliotek

Ni stilhistoriske artikler og ni redigerbare designmaler, fra oldtidens Egypt til modernistisk studiosmykkekunst. Hver artikkel har flervalgsoppgave, frivillige refleksjoner, museumsreferanse og lokal progresjon. Malene er moderne konseptskisser begrenset til studioets eksisterende parametre, ikke historiske rekonstruksjoner. 67 isolerte kontrollscenarier inngår i regresjonsrunneren.

## Ornamentikk og overflater

Fem ornamentmotiver (geometrisk, blomst, fletting, granulasjonsinspirert og filigraninspirert), tre finishvalg, fire emaljefarger og fire aksentsteiner. Alle fire grunnformer støttes i 2D og forenklet 3D. Frivillig inskripsjon på inntil 24 tegn lagres med smykket og vises som separat tekstprøve, ikke som gravert geometri. Ni stilmaler er oppdatert med passende dekorparametre. Tidligere lagrede design får nøytrale standardverdier. Dekor er pedagogisk konseptgeometri, ikke produksjonsgodkjent filigran, emalje eller steininnfatning.

Isolert regresjonskontroll: 360 dekorvalgkombinasjoner og 720 projeksjoner i tillegg til den opprinnelige matrisen. Nettlesertesting og visuelt/faglig ettersyn gjenstår.

## Materialøkonomi

Kalkyle for idealisert ringskinne med rektangulært tverrsnitt eller manuelt oppgitt metallvolum i mm³. Redigerbar legeringstetthet, materialpåslag, metallpris, steiner, andre materialer, arbeid, indirekte kostnader, margin og valgfritt avgiftspåslag. Materialvalg kan hentes fra studioet; relative 3D-mål blir ikke tolket som millimeter. Prisene er brukeroppgitte eller fiktive øvingspriser. Ingen livekurser eller avgiftsråd. Seks flervalgsleksjoner med lokal progresjon og frivillige notater. 102 isolerte kalkyle- og læringsscenarier bestått i adapter. Ingen faktisk produksjonsvalidering.

## Smykkedesignerutdanning

Fire progressive interne kompetansetrinn: Smykkeelev, Digital smykkedesigner, Håndverksstudent og Kolleksjonsdesigner. Faktiske læringskrav og foregående beståtte trinn låser opp avsluttende prøver med tre flervalgsspørsmål per trinn. Alle må være riktige; ny prøve er mulig. Siste trinn krever tre ulike design i porteføljen, uavhengig av inskripsjon. Læringsbevis er lokale og ikke offentlig akkrediterte. 53 isolerte kontrollscenarier bestått.

## Portefølje og testkontroller

Kolleksjoner kan eksporteres som versjonerte JSON-filer og importeres uten å erstatte eksisterende design. Identiske importdesign hoppes over. Maks 500 design og 1 MiB per import. Sikkerhetskopien omfatter kun design, ikke progresjon eller kalkyler. Studio og kolleksjon støtter 2D SVG-eksport, ikke CAD. 22 nye isolerte kontrollscenarier bestått med adapter.

GitHub Actions kjører `node smykkeverksted/verify.mjs` og Chromium-smoke ved 390×844, 834×1194 og 1280×800, med navigasjon, lokal lagring, nedlasting og import. CI er igangsatt, men ingen bestått nettleserkjøring er bekreftet ennå. Dette er ikke fysiske iOS/Safari-tester.

## Mitt smykkemerke

Merkevareverksted med fire paletter, tre logosymboler, frivillig merke- og kolleksjonsnavn, produktkatalog med kopierte design og manuelle priser, SVG-logo og selvstendig HTML-katalog. Seks flervalgsleksjoner om identitet, målgruppe, produktbeskrivelse, fotografi, pris og lansering. 45 isolerte scenarier bestått. Illustrasjonene er ikke produktfotografier; ingen nettbutikk, rettighetskontroll eller offentlig publisering.

Tidligere GitHub-kjøringer bestod Node-regresjonene, men Playwright 1.51.1 støttet ikke runnerens Ubuntu 26.04. Runneren er derfor låst til Ubuntu 24.04; ny nettleserstatus må verifiseres.

## Digitalt produktfotostudio

Fem bakgrunner, fire forenklede lysprofiler, tre bildeformater, kameravinkel, zoom, skjematisk skygge og podium. Velg gjeldende design, lagret kolleksjonsdesign eller katalogprodukt. SVG-eksport har fast merking som digital konseptillustrasjon, ikke fotografi av et fysisk produkt. Fire nye flervalgsleksjoner og 116 isolerte scenarier bestått. Nettlesertest utvidet med scenevalg, eksport og gjeninnlasting. Fysisk basert rendering og faktisk produktfotografering inngår ikke.

## Avansert steinkomposisjon

Inntil tolv ekstra steinkomponenter per design, hver med stein, omriss, innfatning, relativ størrelse og vinkelposisjon langs metallbånd. For øredobber kan komponenten plasseres til venstre, høyre eller på begge. Støttes i 2D, 3D, kolleksjon, JSON-import, katalog og fotostudio. 137 isolerte kontroller bestått. Tidligere design uten komponenter beholder sitt format. Kostnadskalkylen krever manuell pris og antall for de nye steinene. Ingen kollisjonskontroll, fri 3D-plassering, fysisk innfatningsvalidering eller CAD.

## Metallkomponenter og perler

Inntil 16 ekstra konstruksjonskomponenter per design: lenke, kjedesegment, karabinlås, perle, hengende dekor og forbindelsesring. Individuell metallfarge, relativ størrelse, vinkelplassering og side for øredobber. 2D- og 3D-modeller, portefølje, katalog, fotostudio og JSON-backup bruker den utvidede designmodellen. 86 isolerte kontrollscenarier bestått (72 type-/metallkombinasjoner, to projeksjoner per kombinasjon). Funksjonelle låser, faktiske kjedesammenføyninger, kollisjoner og produksjonsstyrke er ikke validert. Grunnformen er fortsatt utgangspunktet.

## GitHub-testversjon

Vercel-publisering er utsatt. Testgrenen `smykkeverksted/3d-og-grunnkurs` er klargjort som statiske filer for GitHub Pages, med `.nojekyll`. For å aktivere: Settings → Pages → Deploy from a branch → velg `smykkeverksted/3d-og-grunnkurs` og `/(root)` → Save. Forventet appadresse etter vellykket Pages-deploy: `https://paradispartiet.github.io/Kunstakademiet/smykkeverksted/`. Pages-aktivering, tilgang/visibilitet og faktisk URL må kontrolleres før adressen regnes som tilgjengelig. Ingen Vercel-deploy.

## Migrering

- Smykkeverksted-porten er hentet fra History-Go PR #7869, commit b9a4e74c6e9a1a40fefe1a5552ef9039c45e85bf.
- History-Go PR skal ikke merges som primær app. Bevar kilde og historikk som dokumentasjon for den verifiserte porten til Kunstakademiet.
- Eksisterende Kunstskolen i `History-Go/games/art-school/` skal kartlegges og migreres uten tap av fagdata, fremdrift eller stabile referanser. Ingen eksisterende filer skal slettes i denne fasen.
- Skrivekunstakademiet beholdes i sitt eksisterende Paradispartiet-repository med historikk og åpne saker/PR-er bevart.

## Læringsprinsipp

Flervalg og praktiske interaksjoner; aldri obligatorisk fritekst. Gradvis digital sertifisering er ikke offentlig fagbrev.

## Virtuelt edelstensliperi

Fire skjematiske sliptyper, fire representative optiske materialverdier, justerbar bordbredde, kronevinkel, paviljongvinkel og rondisttykkelse. Sideprofil, fasettmønster ovenfra, SVG-eksport og separat demonstrasjon av lysbrytning og totalrefleksjon ved én grenseflate. Åtte flervalgsleksjoner og tre designoppgaver. 254 isolerte kontrollscenarier bestått. Ingen fysisk slipeoppskrift, full lysretursimulering, CAD eller automatisk kvalitetsgradering. Slipemodellen er separat fra smykkedesignmotoren.

## Integrert slipgeometri

Sliperiets fire profiler kan overføres til hovedsteinene i designstudioet. Geometrien lagres som en valgfri `slip`-egenskap med sliptype, bord, krone, paviljong og rondist. Steinvalg og optiske øvingsverdier er adskilt. Støtte i 2D, 3D, portefølje, sikkerhetskopi, katalog og fotostudio. 144 isolerte kontrollscenarier bestått. Fasettmodeller er konseptuelle, uten fysisk innfatningskontroll, full lysretur eller CAD-validering.

## Emaljeverksted

Fire visuelle teknikkmodeller: cloisonné, champlevé, plique-à-jour og malt emalje. Tre motiver med 8–16 fargefelt, åtte farger, tre metalluttrykk og speilvalg. Lokale utkast, opptil 100 lagrede motiver og SVG-eksport. Åtte flervalgsleksjoner og tre komposisjonsoppgaver. 356 isolerte kontrollscenarier bestått. Motiver lagres separat fra smykkedesignstudioet. Ingen simulering av brenning, fysisk materialkompatibilitet eller verkstedgodkjenning.

## Integrerte emaljeflater

Emaljemotiver kan overføres til alle fire smykkegrunnformer med bevart teknikk, fargefelt og metalluttrykk. Individuell størrelse, vinkelplassering og side for øredobber. Støttes i 2D, 3D, portefølje, katalog, fotostudio og JSON-backup. 163 isolerte kontrollscenarier bestått. Plique-à-jour er skjematisk uten permanent bakplate, men 3D-motoren simulerer ikke fysisk transparens eller brytning. Kollisjoner, sammenføyning og brenning er ikke validert.

## Graveringsverksted og relieff

Tre teknikker, seks motivtyper, tre metalluttrykk, opptil fem gjentakelser, rotasjon og relativ dybde. Valgfritt monogram A–Z, lokal motivsamling, SVG-eksport, åtte flervalgsleksjoner og tre praktiske designoppgaver. Motivet kan overføres som dekorflate til alle fire smykkegrunnformer med individuell plassering, størrelse og øredobbside. Støtte i 2D, 3D, portefølje, katalog, fotostudio og JSON-backup. 251 isolerte kontrollscenarier bestått. Gravering og stempel vises med kontrastlinjer, relieff med opphøyde linjer; ingen fysisk materialfjerning, metallstyrke eller produksjonsklar gravering er simulert.

## Filigran og granulasjon

Seks motivtyper, tre metalluttrykk, justerbar trådtykkelse, kulestørrelse, gjentakelser og rotasjon. Åtte flervalgsleksjoner, tre komposisjonsoppgaver, lokal motivsamling og SVG-eksport. Overføring til alle fire smykkegrunnformer med plassering, side og størrelse. 164 isolerte kontrollscenarier bestått. Fysiske sammenføyninger og styrke er ikke validert. Samtidig rettet en duplisert HTML-identifikator i emaljeverkstedet; permanent statisk ID-kontroll er lagt til.

## Metallforming

Seks overflatemodeller: hamring, pregning, repoussé, ciselering, børsting og rifling. Justerbar mønstertetthet, relativ høyde, krumning og rotasjon. Hver overflate har 512 triangulerte flater. Åtte flervalgsleksjoner og tre designoppgaver. Lokal samling, SVG-eksport og overføring til alle fire smykketyper, med støtte i 2D, 3D, katalog, foto og JSON-backup. 165 isolerte kontrollscenarier bestått. Modellen simulerer geometri, ikke metallurgi, verktøykrefter eller fysisk styrke. Forrige nettleser- og Node-kjøring 49027855052 bestått.

## Støpeverksted

Seks skulpturelle former, tre metalluttrykk, justerbar fylde, tykkelse, lengdeproporsjon og rotasjon. Seks skjematiske faser i tapt voks-prosessen, åtte flervalgsleksjoner og tre designoppgaver. 288 geometriske flater per modell, lokal samling og SVG-eksport. Overføring til alle fire smykketyper med støtte i 2D, 3D, katalog, foto og JSON-backup. 164 isolerte kontrollscenarier bestått. Skissene simulerer ikke varme, materialflyt, krymping, støpefeil eller faktisk verkstedutførelse.

## Kjede- og lenkeverksted

Fem skjematiske lenketyper: anker, panser, figaro, venetiansk og bysantinsk inspirert. Tre komposisjoner (halskjede, armbånd, rett kjedestykke), tre metalluttrykk, 12–64 lenkeposisjoner, justerbar trådtykkelse og avstand. Åtte flervalgsleksjoner og tre designoppgaver, lokal samling og SVG-eksport. 170 isolerte kontrollscenarier bestått. Kjedene lagres foreløpig separat og er ikke fysisk sammenkoblet eller mekanisk validert. Metallformingsverkstedets nettlesertest 49031517305 bestått.

## Halskjedestudio og kolleksjonsverksted

Halskjedestudioet kombinerer fem lenkemønstre, inntil seks anhengskopier, 24 perleaksenter og tre låstyper. Det kan hente utkast fra kjede- og perleverksted, og lagre egne design med SVG/JSON-eksport. 208 isolerte kontrollscenarier er nå lagt i regresjonspakken. Kolleksjonsverkstedet samler ring, øredobber, armbånd og halskjede som uavhengige designkopier, genererer varianter fra aktivt design, kan anvende felles hovedmetall og hovedstein og eksporterer et kolleksjonsark. Seks flervalgsleksjoner og tre designoppgaver i hvert av de to verkstedene. 94 nye isolerte kontrollscenarier bestått for kolleksjonsverkstedet. Separate lokale samlinger; JSON-eksport har foreløpig ingen importfunksjon. Konseptskisser, ikke fysisk validering. Støpe- og lenkeverkstedets GitHub-kjøringer 49031905600 og 49032229263 bestått.

## Samlet utdanning og fordypninger

Utdanningsoversikten samler 271 eksisterende læringspunkter i 20 områder, inkludert 46 arbeidstrinn ved gullsmedbenken og 12 tidligere avsluttende prøveoppgaver. Fire fordypninger: edelstein og slip, metallkunst og gullsmedteknikk, lenker/perler/kolleksjonsdesign, og smykkeøkonomi/presentasjon. Fire spørsmål per fordypning, seks i samlet sluttprøve. 293 læringspunkter totalt; alle prøveoppgaver må besvares riktig. Tidligere lagringsnøkler beholdes, og ny prøveprogresjon lagres separat. 84 isolerte kontrollscenarier bestått. Interne læringsbevis, ikke offentlig godkjenning eller fagbrev.

## Akademiforsiden

Ny standardinngang med 22 verksted- og fagområder fordelt på fire grupper, søk med norske emneord, fagfilter, personlig progresjon basert på eksisterende 293 læringspunkter, ni kompetansemerker fra reelle beståttkrav og lokal gjenopptakelse av sist besøkte verksted. Eksisterende navigasjon og lagringsnøkler beholdes. 37 isolerte kontrollscenarier bestått; nettlesertesten er utvidet for tre skjermstørrelser. Kompetansemerkene er interne digitale læringsbevis.

## Full sikkerhetskopi og testlansering

Fullversjonert JSON-sikkerhetskopi omfatter 46 faste datafelt og tilgjengelige fagnotater. Gjenoppretting erstatter registrerte akademidata etter eksplisitt bekreftelse; data fra andre apper på samme origin berøres ikke. Tilbakeføring ved lagringsfeil er testet isolert, men full regresjon og nettleserverifisering må være grønne før testlansering.

GitHub Actions lager deretter en statisk testpakke med 23 appfiler og SHA-256-manifest. Last ned artefakten `smykkeverksted-testpakke-<commit>` fra den beståtte kjøringen (14 dagers oppbevaring). Pakken inneholder ingen elevdata og kan kjøres fra en lokal HTTP-server. Ingen Vercel-deploy.

GitHub Pages: repoet er offentlig; administrator kan velge Settings → Pages → Deploy from a branch → `smykkeverksted/test-2026-12-13` → `/(root)` → Save. Forventet appadresse er `https://paradispartiet.github.io/Kunstakademiet/smykkeverksted/`. Dette er en separat manuell aktivering og adressen er ikke bekreftet aktiv. Testgrenen skal beholdes på verifisert commit b4e9ed1a09d8603ddada6f3167dcd239d66e31aa; videre arbeid skjer på utviklingsgrenen. Bruk full sikkerhetskopi ved bytte av origin eller enhet.

### Verifisert testkandidat

GitHub-kjøring 49036369373: samlet regresjon og Chromium på 390×844, 834×1194 og 1280×800 bestått. Sikkerhetskopi: 256 kontrollscenarier, 46 faste felt og 98 mulige notatfelt. Den nye pakkekontrollen kjører nettlesertesten mot de eksakte pakkede appfilene før artefakten kan lastes opp. Pakkekjøring må bekreftes separat.

## Fordypede materialprofiler

13 eksisterende leksikonartikler (fem metaller og åtte edelstensmaterialer) har faglige designhensyn, GIA-kilder og egne frivillige flervalgscaser. Alle 38 eksisterende artikkel-ID-er og obligatoriske spørsmål er bevart; samlet utdanning har fortsatt 293 formelle læringspunkter. 137 isolerte kontrollscenarier bestått, inkludert søk i faglige case og forklaringer. Nye nettleserkontroller er lagt til. Dette er pedagogiske materialvurderinger, ikke fysisk sertifisering eller fremstillingsoppskrifter.

## Materialatlas

Smykkeleksikonet har nå et sammenligningsatlas med åtte edelstensmaterialer, seks smykkemetaller, tre skjematiske overflater og vektberegning ved likt volum for fire rene grunnstoffer. Gemmologiske intervaller er hentet fra GIA og tetthet for grunnstoffer fra Royal Society of Chemistry. Mohs-skalaen vises som ordinal, ikke lineær fysisk hardhet; brytningsindeks identifiserer ikke en stein alene. Skjematiske prøver er ikke fotografier, og grunnstofftetthet er ikke en legerings tetthet. 67 nye isolerte kontrollscenarier er bestått. Obligatoriske læringspunkter og eksisterende lagringsstruktur er uendret. Nettlesertest er lagt til, men må bekreftes separat.

## Optisk laboratorium

Edelstensliperiet har en separat idealisert 2D-lysmodell med fire representative brytningsindekser, justerbare steinproporsjoner, innfallsvinkel, innfallspunkt, absorpsjon og én eller fem parallelle stråler. Snells lov, upolarisert Fresnel-refleksjon og eksponentiell demping brukes i en forenklet beregningsmodell. Hvert strålespor følger inntil 18 indre fasettreff, med avbrudd ved hjørner og restenergi rapportert separat. Utgående energi fordeles på krone/bord og side/paviljong; dette er ikke en fysisk slipgrad, full polarisasjonsberegning, spektral dispersjon eller tredimensjonal strålesporing. Forsøket kan eksporteres som SVG, men lagres ikke i studieprogresjonen. 253 isolerte kontrollscenarier bestått, inkludert 240 parameterkombinasjoner. Nettlesertest lagt inn; resultat gjenstår. 293 formelle læringspunkter og stabil testgren uendret.

## Farge- og harmoniverksted

Smykkeleksikonet har et fargeverksted med seks inspirasjonspaletter, tre metalluttrykk, fire hoved-/aksentsteiner (samt ingen stein), åtte emaljefarger og tre mønsterrytmer. Smykke- og emaljeprøver oppdateres uten å endre aktive modeller før eksplisitt overføring. Overføring av metall og stein påvirker bare valgte hovedfelt; emaljeoverføring erstatter cellefarger i aktivt emaljeutkast. Lagrede modeller og læringsresultater beholdes. HSL-fargevinkel og lyshet er digitale, ikke perseptuelle eller fysisk målte egenskaper. Kantmønsteret bruker ytterkant i mosaikk og første/siste celle i øvrige motiv. 264 isolerte kontrollscenarier bestått. Nettlesertest må bekreftes separat.

## Ornamentakademiet

Designstudioet har et selvstendig ornamentverksted med seks grunnmotiver og egen lukket vektorform fra inntil 32 punkter på et 9×9-rutenett. Tre komposisjonstyper: rotasjonssymmetri, speilsymmetri og friserytme. Justerbare repetisjoner, lengde, bredde, vinkel og (ved rotasjonssymmetri) avstand fra sentrum. Metalluttrykk og emaljefarge kan velges; eksport som selvstendig SVG. Seks frivillige flervalgsspørsmål om symmetri, rytme, negativt rom, variasjon og konstruksjon. Ingen integrering av egen geometri i fysisk smykkemodell eller lagring av ornamentstudien ennå. 449 isolerte kontrollscenarier bestått, inkludert 420 kombinasjoner av motiv, layout, repetisjoner og rotasjon. Nettlesertest lagt inn, må bekreftes separat. 293 formelle læringspunkter uendret.

## Egendesignede ornamenter i smykkemodellen

Ornamentakademiet kan overføre en selvstendig kopi av en ornamentstudie til aktivt smykke. Feltet `customOrnament` følger normalisert design i 2D, 3D, lagrede smykker og porteføljeeksport. Størrelse (8–25 relative enheter), plassering langs båndet og venstre/høyre/begge øredobber kan velges. Porteføljevalideringen avviser ugyldige motiv-, farge-, punkt- og plasseringsverdier. Full sikkerhetskopi bruker samme designvalidering. 98 isolerte kontrollscenarier bestått, inkludert 84 kombinasjoner av smykketype, motiv og side. Nettlesertest lagt til, resultat gjenstår. Geometrien er konseptuell; overlapp, selvkryssende konturer, fysiske forbindelser og produksjonsstyrke er ikke validert. 293 formelle læringspunkter uendret.

## Ornamentbibliotek og flere ornamenter

Opptil 50 individuelle ornamentstudier kan lagres, åpnes, gjenbrukes og slettes i Ornamentakademiet. Hvert smykke kan ha inntil fire ornamenter, med individuelle størrelser, vinkler og øredobbsider. Første ornament beholder `customOrnament`; opptil tre tilleggsornamenter bruker `extraOrnaments`. Tidligere smykker beholder sitt format, og versjon 1 av eldre fullbackup uten bibliotekfelt godtas fortsatt. Ved gjenoppretting av en eldre backup uten bibliotekfelt fjernes det nåværende lokale ornamentbiblioteket, i tråd med full erstatning av akademidata. 62 isolerte kontrollscenarier bestått; ny nettlesertest lagt til, men ikke bekreftet. Konseptuell geometri uten kollisjonskontroll eller fysisk styrkevalidering.

## Komposisjonsakademiet

Designstudioet tilbyr et selvstendig komposisjonsutkast med midtakse, tredelsrutenett, fokuspunkter, kombinert eller ingen hjelpelinjer. Nominelt forhold mellom steinstørrelse og båndbredde, digital referansefargekontrast, grovt størrelse²-vektet fokussentrum og ornamentenes vinkelavstander vises uten automatisk kvalitetskarakter. Fokussentrum omfatter hoved-/ekstrasteiner og spesialdekor, ikke alle synlige elementer. Eleven kan overføre kun hovedstein, steinstørrelse og båndbredde til aktivt smykke, eller eksportere SVG. Åtte frivillige flervalgscaser om balanse, proporsjoner, rytme, hierarki, kontrast, negativt rom, hjelpelinjer og fysisk egnethet. 168 isolerte kontrollscenarier bestått; nettlesertest lagt inn, resultat gjenstår. Eksisterende 293 formelle læringspunkter, lagringsstruktur og stabil testgren uendret. Ingen fysisk styrke- eller tyngdepunktsberegning.

## Konstruksjonslaboratoriet

Designstudioet har et separat utkast for veiledende avstandskontroll mellom hovedsteiner, ekstra steiner, metalldeler og spesialdekor. Beregningen bruker grove sirkulære kontrollsoner i 2D og sammenligner par på samme smykkedel. Den viser mulig overlapp, liten avstand og kontrollerte soner uten varsler; avstandsterskelen er 0–12 skisseenheter, ikke millimeter. Eleven kan justere størrelse og vinkel eller prøve alternative vinkler i 15° intervaller. Forslaget prioriterer færre varsler for valgt komponent, ikke global optimering. Hele studieutkastet kan eksplisitt overføres til aktivt smykke og eksporteres som SVG. Seks frivillige flervalgscaser. 89 isolerte kontrollscenarier bestått; nettlesertest lagt inn, resultat gjenstår. Bånd, standardornamenter, aksentsteiner, kjedens forløp, eksakte konturer og høydeforskjeller er ikke kontrollert. Ingen fysisk kollisjons-, styrke- eller produksjonsgodkjenning. Stabil testgren og 293 formelle læringspunkter uendret.

## Produksjonsverkstedet

Designstudioet kan hente en separat designkopi og generere en veiledende materialliste, verktøyoversikt, arbeidsrekkefølge og uavklarte produksjonsforhold. Fire smykketyper, sideavhengig komponenttelling for øredobber, hoved- og ekstrasteiner, metalldeler og spesialdekor. Planpunkter kan markeres som gjennomgått i økten; JSON-eksport inkluderer designkopien, plan og gjennomgåtte punkt-ID-er. Ingen fysisk godkjenning, vektberegning, eksakt innkjøpsliste eller garanti for riktig arbeidsrekkefølge. Seks frivillige flervalgscaser; ingen nye obligatoriske læringspunkter eller lagringsfelt. 182 modellkontroller kjørt isolert under utvikling; utvidet permanent regresjonstest og nettlesertest lagt til, men resultatene må bekreftes separat. Ingen endring av stabil testgren eller Vercel.

## Material- og kalkulasjonsverkstedet

Designstudioet genererer en separat kalkyle fra aktivt smykke og produksjonslisten. Et ideelt ringbånd med rektangulært tverrsnitt eller manuelt oppgitt samlet grunnemnevolum gir beregnet metallvekt med selvvalgt leverandørtetthet. Innkjøpsreserve er ikke dokumentert svinn. Materiallinjene får egne enhetspriser og ved ukjent mengde et mengdefelt. Øvrige materialer, arbeidstid, timekostnad og indirekte kostnader registreres separat. Ukjente poster gir kun et kjent delbeløp, ikke komplett kostnad eller salgspris. Full kostnad, ønsket margin og selvvalgt avgiftssats gir veiledende salgspris. Ingen automatisk konvertering fra skisseenheter, markedspriser, avgiftsvurdering eller fysisk godkjenning. JSON-eksport inkluderer design, inndata og resultater; kalkylen lagres ikke automatisk. Seks frivillige flervalgscaser. 176 isolerte modellkontroller kjørt under utvikling; permanente regresjons- og nettleserkontroller lagt til, resultat må bekreftes separat. 293 formelle læringspunkter og stabil testgren uendret.

## Smykkekolleksjonens produksjonsatelier

Inntil 50 lokale produksjonsmapper med designkopi, kalkyle, kolleksjonsnavn og 1–1000 planlagte designenheter per mappe. Kalkyler kan åpnes som selvstendige kopier og erstattes etter bekreftelse. Opptil 50 leverandører og 100 lagervarer med manuell beholdning. Materiallinjer kobles eksplisitt til identisk vare og samsvarende enhet (g, stk eller motiver); poster med uavklart enhet forblir ukoblet. Behov og eventuell mangel beregnes for valgt kolleksjon eller alle prosjekter. Ukjent kostnad eller behov behandles ikke som null. Kostnadene skaleres lineært per modell, uten automatiske mengderabatter eller felles oppstartskostnad. Ingen automatisk lagertransaksjon, faktisk innkjøp eller fysisk godkjenning. Atelieret kan eksporteres til JSON og inngår i full sikkerhetskopi som valgfritt felt for bakoverkompatibilitet; gjenoppretting av en eldre sikkerhetskopi uten feltet fjerner lokalt atelier. Seks frivillige flervalgscaser. 192 isolerte modellkontroller kjørt under utvikling; permanente regresjons- og nettlesertester er lagt til, men resultatene må bekreftes separat. Stabil testgren uendret.

## Smykkebedriften

Lokal butikksimulering med opptil 50 katalogprodukter fra atelierets produksjonsmapper og 100 fiktive tilbud/ordre. Eksisterende merkevareprofil brukes til logo; hvert produkt har egen kopi av design, kalkulert enhetspris og fotoinnstillinger. Digitale konseptillustrasjoner kan eksporteres som SVG. Tilbud lagrer kundekode, antall, leveringsdato og pris-/kostnadskopi i hele øre. Tillatte tilstander: tilbud → akseptert → i produksjon → levert; avbrudd er mulig før produksjon. Kalender viser aktive ordre etter leveringsdato, uten kapasitetskontroll. Tilbud, aktive ordre og levert simulert omsetning holdes separat; budsjettert resultat bruker nettoinntekt minus kostnadskopi. Ingen ekte kundeopplysninger, betaling, lagertransaksjon eller fysisk godkjenning. Lokal JSON-eksport og valgfritt felt i full sikkerhetskopi; eldre sikkerhetskopi uten feltet fjerner lokale butikkdata ved full gjenoppretting. Seks frivillige flervalgscaser. 134 isolerte modellkontroller kjørt under utvikling; permanent regresjons- og nettlesertest lagt til, men må bekreftes. Stabil testgren og 293 formelle læringspunkter uendret.

## Smykkebedriftens økonomi- og driftsakademi

Lokal driftsjournal med opptil 60 månedsbudsjetter, 100 separate lagerkopier og 1000 simulerte transaksjoner. Åpningsbeholdning, inn-/utbetalinger, budsjettavvik og utgående likviditet beregnes per betalingsmåned. Leverte øvingsordre kan registreres betalt én gang per ordre-ID; betalingsbeløpet inkluderer valgt avgift. Betalt ordresalg før avgift vises separat. Kontantinnkjøp øker lagerkopien og registrerer utbetaling, materialuttak reduserer bare lagerkopien. Negative lagerbeholdninger avvises; materialjournalen følger registreringsrekkefølgen, ikke historisk ompostering. Atelierets opprinnelige lager endres ikke. Aktiv ordre kan få manuelt timeestimat i én måned, sammenholdt med tilgjengelige timer. Ingen automatisk produksjonstid, reell betaling, avgiftsoppgjør eller fullverdig regnskap. Lokal JSON-eksport og valgfritt felt i full sikkerhetskopi. Seks frivillige flervalgscaser. 126 isolerte modellkontroller bestått; permanent regresjons- og nettlesertest er lagt til, men resultat gjenstår. Stabil testgren uendret.

## Smykkemesterutdanningen

Separat videregående løp under Min utdanning, med 62 læringspunkter (50 tidligere frivillige verkstedsspørsmål gjort til formelle prøvespørsmål, 8 nye avsluttende spørsmål og 4 digitale oppgavekrav). De 293 tidligere læringspunktene og eksisterende progresjonsnøkler er uendret. Fire sekvensielle spesialistprøver: smykkekunst og konstruksjon (20 spørsmål), produksjon og kalkulasjon (12), kolleksjon og smykkebedrift (12), økonomi og driftsledelse (6). Første trinn krever seks grunnleksjoner; hvert trinn krever dokumenterbar tilstand i relevant verksted og 100 prosent riktige svar. Avsluttende prøve (8) krever alle fire spesialistmerker og tidligere avsluttende prøve. Fem interne digitale kompetansemerker; beståtte merker lagres lokalt og beholdes ved senere redigering av oppgaver. Øving på en tidligere prøve krever fortsatt gjeldende oppgavegrunnlag. Læringsbevis eksporteres som JSON etter bestått mesterprøve; ikke et offentlig mesterbrev eller fysisk godkjenning. Valgfritt progresjonsfelt i full sikkerhetskopi; gjenoppretting av eldre kopi uten feltet nullstiller den nye progresjonen. Ingen skriveoppgaver i prøvene. 138 isolerte modellkontroller bestått; permanente regresjons- og nettlesertester lagt til, men ikke bekreftet kjørt. Stabil testgren uendret.

## Smykkekunstens akademiske bibliotek – pulje I

Åtte nye fordypningsstudier under Stilbiblioteket: etruskisk granulasjon, Moche-mosaikk, fatimidisk filigran, Mughal kundan/minakari, Qing-hodeornamenter, Asante-Akan gullarbeid, Alexander Calder og Art Smith. 15 museumskildelenker, åtte moderne inspirasjonsmaler og 16 flervalgsspørsmål med svarforklaring. Begge svar i hver artikkel må være riktige. Søk og emnefilter, egen lokal progresjon, kompetansemerke og eksport av digitalt læringsbevis etter alle åtte studiene. Inspirasjonsmaler er ikke historiske rekonstruksjoner; innlasting krever bekreftelse før aktivt utkast erstattes. Ingen nye krav til eksisterende 293 grunn-/fordypningspunkter eller 62 mesterpunkter. Bibliotekets 16 punkter gir 371 læringspunkter på tvers av de tre separate løpene. Valgfritt felt i full sikkerhetskopi; eldre kopi uten feltet nullstiller bibliotekprogresjonen. 99 isolerte modellkontroller bestått; permanent regresjons- og nettlesertest lagt til, ikke bekreftet kjørt. Stabil testgren uendret.

## Smykkekunstens akademiske bibliotek – bind II

Åtte nye studier om Georg Jensen, René Lalique, Fabergé, David-Andersen, norsk bunadsølv, samisk draktsølv, Arts and Crafts og Gijs Bakker/Emmy van Leersum. 19 kildehenvisninger, åtte inspirasjonsmaler og 16 flervalgsspørsmål. Samlet bibliotek: 16 artikler, 32 prøvespørsmål og 34 kildehenvisninger. Bind I og II har separate kompetansemerker og læringsbevis. Eksisterende artikkel-ID-er og progresjonsnøkkel beholdes. Bind I er fortsatt standardvisning, med bindvelger og samlet søk. Læringsbevis eksporteres separat for valgt fullført bind. Kulturelt forankrede smykketradisjoner behandles som historiske og levende praksiser, ikke autentiske maler for kommersiell kopiering. Ingen museumsbilder importert. Totalt 387 læringspunkter fordelt på eksisterende 293, mesterløpets 62 og bibliotekets 32. 189 isolerte modellkontroller bestått, permanente regresjons- og nettlesertester oppdatert; full kjøring ikke bekreftet. Stabil testgren uendret.

## Smykkekunstens akademiske bibliotek – bind III

Ornamentikkens verdensatlas: åtte nye fagstudier om insulær flettekunst, japansk seigaiha, geometrisk ornament i islamsk kunst, persisk medaljong- og planteornamentikk, Māori-formtradisjoner, norsk rosemaling, bysantinsk dekor og art deco-geometri. 18 kildehenvisninger, 16 flervalgsspørsmål og åtte inspirasjonsmaler, seks med redigerbar ornamentgeometri. Formstudiene er forenklede moderne inspirasjoner, ikke autentiske rekonstruksjoner. Māori-studiet har en nøytral mal og fremhever kulturell kontekst fremfor kopiering. Totalt 24 bibliotekartikler, 48 prøvespørsmål, 52 kildehenvisninger og tre separate bibliotekmerker. Første og andre binds artikkeldata og merkekrav er kontrollert identiske med forrige versjon. Samlet 403 læringspunkter (293 tidligere + 62 mesterløp + 48 bibliotek). 290 isolerte modellkontroller bestått; permanente regresjons- og nettlesertester oppdatert, ikke bekreftet kjørt. Ingen nye eksterne bildefiler importert. Stabil testgren uendret.

## Smykkekunstens akademiske bibliotek – bind IV

Edelsteinenes kunstneriske atlas: åtte fordypningsstudier om opal, månestein, labradoritt, stjernesafir, katteøye, alexandritt, ametrin og egyptiske steinpaletter. 16 faglige kildehenvisninger, 27 navngitte illustrative fargeprøver, åtte designmaler og 16 flervalgsspørsmål med forklaringer. Studiene utfyller gemmologiens grunnkurs gjennom komposisjon og materialestetikk. Palettene er skjermfarger, ikke målte mineralfarger eller optiske simuleringer. Designstudioets eksisterende begrensede materialutvalg beholdes; malene bruker tilgjengelige form- og fargereferanser og er ikke materialidentifikasjoner. Samlet bibliotek: 32 artikler, 64 prøvespørsmål, 68 kildehenvisninger og fire separate kompetansemerker. Samlet 419 læringspunkter (293 tidligere + 62 mesterløp + 64 bibliotek). De 24 foregående artiklene og tre binddefinisjonene er kontrollert identiske med forrige versjon. 409 isolerte modellkontroller bestått; permanente regresjons- og nettlesertester oppdatert, full kjøring ikke bekreftet. Ingen eksterne museumsbilder importert. Stabil testgren uendret.

## Utvidet edelsteinstudio – pulje 52

Materialregisteret har 16 steinvalg (fire eksisterende og tolv nye: ametyst, granat, edelopal, månestein, labradoritt, stjernesafir, katteøye-krysoberyll, alexandritt, ametrin, karneol, turkis og lapis lazuli), i tillegg til valget uten stein. Nye valg kan brukes som hovedstein, aksent og individuelle steinkomponenter. Felles register brukes i fargeharmoni, produksjonsplan og kolleksjonspaletter. Åtte av de nye materialreferansene bruker automatisk kuppelform når egendefinert slip ikke er valgt; rund eller oval kontur. Eksisterende egendefinert slip beholdes, og cabochon kan velges eksplisitt. Seks stiliserte 2D-lys-/fargemotiver: opal, månestein, labradoritt, stjernesafir, katteøye og ametrin. 3D viser forenklet geometri og farge, ikke fysisk optikk; alexandritt har en statisk grønnlig referanse, ikke simulert fargeskifte. Alle åtte atlasstudier i bind IV kan åpnes med relevante materialvalg, uten å endre artikler eller kompetansekrav. Produksjonsplanen registrerer materialnavn og antall; ingen nye automatiske priser eller produksjonsgodkjenning. GIA-faggrunnlag: https://www.gia.edu/gems-gemology-summary-guide-to-phenomenal-gems og https://www.gia.edu/gems-gemology/summer-2025-phenomenal-gemstones. 408 isolerte kontroller bestått (24 register/produksjon + 384 normalisering/rendering). Permanente tester utvidet; full nettleser- og regresjonskjøring gjenstår. De 419 læringspunktene er uendret. Stabil testgren uendret.

## Edelsteinenes optiske laboratorium – pulje 53

Pedagogisk sammenligning av cabochon og fasettslip i tolv materialvarianter, med uavhengig betraktningsvinkel, lyskilderetning, illustrativ lysstyrke, dagslys-/glødelampereferanse og metallramme. Bevegelige illustrasjoner av asterisme, katteøye, adularescens, labradorescens og opalens fargespill; illustrativt fargeskifte for alexandritt og faste fargesoner for ametrin. Visningen er ikke fysisk optikk, spektralmåling eller mineralidentifikasjon; eksisterende strålegangslaboratorium i sliperiet er separat. Import av støttet hovedstein uten å endre designet, lokal lagring, sammenligningsstudie i JSON, åtte formelle flervalgsspørsmål og eget kompetansemerke ved 100 prosent riktige svar. Eksporterbart internt læringsbevis, ikke offentlig kvalifikasjon. To valgfrie sikkerhetskopifelter. 427 samlede læringspunkter (419 tidligere + 8 optikk). GIA-faggrunnlag: https://www.gia.edu/gia-news-research/optical-effects-phenomenal-cabochons og https://www.gia.edu/alexandrite. 446 isolerte modellkontroller bestått, permanent regresjons- og nettlesertest lagt til; full kjøring gjenstår. Stabil testgren uendret.

## Edelsteinkomposisjonens atelier – pulje 54

Seks arrangementstyper: halo, rosett, blomst, steinklynge, geometrisk felt og gradert rekke. Inntil tolv steiner per arrangement med individuelt materiale, slipform, innfatning, relativ størrelse og posisjon, samt felles rotasjon, skala og øredobbside. Alle 16 steinmaterialer er tilgjengelige. Materialoversikt per arrangement, konservativ sirkelbasert intern overlappingskontroll og tilpasset atelierforhåndsvisning. Overføring til 2D-/3D-design ved hovedsteinens posisjon; én komposisjon for øvrige smykker, én eller to for øredobber etter sidevalg. Bevarer øvrige komponenter; eventuell konflikt med hovedstein og andre komponenter må vurderes av eleven. Store arrangementer kan strekke seg utenfor ordinær smykkeskisse. Materialtelling i produksjonsplan, porteføljevalidering, lokal studie og sikkerhetskopi. Eksport av studie og internt digitalt læringsbevis etter seks riktige flervalgssvar. Ikke fysisk konstruksjonsgodkjenning. Samlet 433 læringspunkter (427 tidligere + 6 komposisjon). 665 isolerte kontroller bestått (321 modell + 288 integrert renderingskontroll + 20 forhåndsvisning + 36 portefølje). Permanente regresjons- og nettlesertester utvidet, full kjøring ikke bekreftet. Stabil testgren uendret.

## Integrert steinarrangementskontroll – pulje 55

Konstruksjonslaboratoriet inkluderer individuelle steinsoner fra edelsteinkomposisjonens atelier, med samme 2D-sentre, rotasjon, skala og øredobbside som studiovisningen. Kontrollradien er steinens skisseradius pluss tre skisseenheter. Rapporten skiller interne og eksterne avstandsvarsler samt soner som går utenfor 320 × 240-skissefeltet. Før overføring vises et separat aktivt smykke med studiearrangementet og kontrollsirkler. Justerbar avstand, SVG-eksport og rotasjonssøk i 24 vinkler med 15-graders intervall. Søket prioriterer summen av eksterne varsler og soner utenfor feltet, deretter samlet avstandsunderskudd for eksterne varsler, uten å øke antallet interne varsler. Forslag endrer studien, ikke aktivt smykke eller lagret portefølje. Modellen inkluderer ikke metallbånd, aksentsteiner, standardornamenter, høydeforskjeller eller fullstendige fysiske innfatningskonturer. Skissevarsler er ikke fysisk kollisjonsbevis eller konstruksjonsgodkjenning. De 433 læringspunktene er uendret; eksisterende komposisjons- og konstruksjonsundervisning beholdes. 549 isolerte kontroller bestått (513 modell og 36 integrert studiokontroll). Permanente regresjons- og nettlesertester utvidet, full kjøring ikke bekreftet. Stabil testgren uendret.

## Innfatningsakademiet – pulje 56

Sju selvstendige prinsippstudier: klo, sarg, pavé, kanal, spenninnfatning, halo (et arrangement, ikke egen festemetode) og skjult innfatning. Redigerbar topp- og skjematisk sidevisning med metall, steinmateriale, relevante antall, relativ radius, metallbredde, høyde, avstand og rotasjon. Alle mål er skisseenheter; ingen beregning av styrke, elastisk kraft, fysisk steinsikring eller produksjonsklar CAD. Faggrunnlag fra GIA med kilde per studie. Hent hovedstein og metall fra aktivt smykke uten endring. Bare standard klo- og sarginnfatning kan overføres etter bekreftelse; studiens detaljerte parametere overføres ikke. Lokal lagring, JSON-studieeksport, åtte formelle flervalgsspørsmål og internt digitalt kompetansemerke ved alle riktige. To valgfrie sikkerhetskopifelter. Samlet 441 læringspunkter (433 tidligere + 8 innfatning). 778 isolerte kontroller bestått (522 modell + 256 tilleggs- og integrasjonskontroller); permanente regresjons- og nettlesertester lagt til, full kjøring ikke bekreftet. Stabil testgren uendret.

## Avansert innfatningsstudio – pulje 57

Individuelle valgfrie innfatningsprofiler på hovedstein, ekstrasteiner og komposisjonssteiner. Klo- og sarggeometri i 2D og 3D, 3–8 klør, relativ metallbredde, høyde og rotasjon. Innfatningsakademiet kan overføre de relative parameterne for klo og sarg innenfor studiomodellens grenser. Kontrollsoner tilpasset metallbredde, materialnotater i produksjonsplan, porteføljevalidering og eksisterende full sikkerhetskopi. Standardgeometri kan gjenopprettes, og eldre design uten profil endres ikke. De øvrige innfatningsprinsippene er fortsatt selvstendige studier; eksisterende steinarrangementer beholdes. Ikke fysisk validert CAD eller steinsikring. 441 læringspunkter uendret. 498 isolerte kontroller bestått (98 modell, 240 rendering/normalisering, 88 porteføljevalidering, 72 sammenligninger av eldre design). Permanente regresjons- og nettlesertester oppdatert, full kjøring ikke bekreftet.

## Prioritert videreføring etter pulje 57 – illustrasjoner i selve Smykkeverkstedet

Brukerkrav: Bildene av smykkekunst, kunstnere, ornamentikk, mineraler og innfatninger som brukes i fagformidlingen, skal også inngå i appens fagartikler og eksempelgallerier. Første avgrensede bildearbeid er de 32 bibliotekartiklene i bind I–IV og de 7 innfatningsstudiene. Deretter de øvrige fagmodulene. Foretrekk faktiske museumsobjekter og fagfotografier med dokumentert åpen lisens eller tillatelse; der disse mangler, bruk tydelig merket originalillustrasjon. Registrer objekt, institusjon, opphavsperson, lisens, kilde og alternativ tekst. Verifiser bilde og rettigheter før innlasting, unngå uverifiserte direkte bildelenker, og merk historisk rekonstruksjon/illustrasjon som sådan. Tidligere samtalebilder er ikke automatisk tilgjengelige som filer. Ingen av disse eksterne bildene er importert i pulje 57.

Bildekø – bibliotek:
- Bind I: Etruskisk granulasjon; Moche – mosaikk og øresmykker; Fatimidisk filigran; Mughal – kundan og minakari; Qing – farge i hodeornamenter; Asante-Akan – gull og hoffets symboler; Alexander Calder – bærbar skulptur; Art Smith – modernistisk kroppsnær form.
- Bind II: Georg Jensen – skulpturelt sølv; René Lalique – natur og materialpoesi; Peter Carl Fabergé – emalje og verkstedkunst; David-Andersen – norsk emaljekunst; Norsk bunadsølv – drakt og regional variasjon; Samisk draktsølv – risku og solju; Arts and Crafts – håndverk som kunstideal; Gijs Bakker og Emmy van Leersum – kunstsmykkets grenser.
- Bind III: Keltisk flettekunst – insulær ornamentikk; Japansk seigaiha – bølgemønster; Geometrisk ornament – stjerner og rapporter; Persisk ornamentikk – palmetter og slyngranker; Māori-formtradisjoner – kōwhaiwhai og whakairo; Norsk rosemaling – bladrytme og regional stil; Bysantinsk ornament – gull og gjennombrutt dekor; Art deco-geometri – trinn, akser og kontrast.
- Bind IV: Opal – fargespill og mørk kontrast; Månestein – adularescens og myk glød; Labradoritt – retningsbestemt fargeglimt; Stjernesafir – asterisme og strålekomposisjon; Katteøye – chatoyance og lysakse; Alexandritt – fargeskifte mellom lyskilder; Ametrin – tofarget sonekomposisjon; Egyptiske steinpaletter – karneol, turkis og lapis.
- Innfatningsstudier: Kloinnfatning; Sarginnfatning; Pavé; Kanalinnfatning; Spenninnfatning; Halo; Skjult innfatning.

## Illustrasjonsbiblioteket – pulje 58, første bildeimport

Åtte fotografier fra The Metropolitan Museum of Art er koblet til sju av de 32 bibliotekartiklene: etruskisk granulasjon, Moche, Fatimid, Qing (to), persisk ornamentikk, bysantinsk ornamentikk og egyptiske steinpaletter. Hver originalgjenstand og det konkrete bildet er kontrollert mot museets Public Domain-merking. Bildekilde, objekt-ID, museumsnummer, datoperiode, institusjon, opphav, rettighetsstatus og norsk alternativ tekst er registrert separat fra fagartiklene. Appen viser fotografier i artiklene via museets verifiserte eksterne bilde-URL-er (ingen lokalt lagrede bildefiler i denne puljen), med originalkilde og synlig reservebeskjed ved nettverksfeil. Fabergé-egget på utlån er utelatt fordi museet begrenser nedlasting. Første kø: 7/39 illustrerte fagartikler/studier, 32 gjenstår (25 bibliotekartikler og 7 innfatningsstudier). 102 isolerte registerkontroller bestått. Artikkelinnhold, bind og 441 læringspunkter uendret. Permanente tester oppdatert, full nettleser- og regresjonskjøring ikke bekreftet. Neste bildearbeid fortsetter med resterende kø, og lokal lagring av godkjente bilder bør vurderes for frakoblet bruk.

## Illustrasjonsbiblioteket – pulje 59

Fem nye museumsfotografier i fire tidligere uillustrerte artikler: Mughal (Met, 56226, jadearmbåndspar), René Lalique (Walters, 57.936, Orchid Comb), Fabergé (Walters, 44.912, tedåse med filigranemalje; 44.926, eske med miniatyr) og islamsk geometrisk ornament (Met, 447085, silkefragment med stjernemønster). Met-objektene er merket Public Domain; Walters-bildene er merket CC0. De fem konkrete bilde-URL-ene er åpnet og motivene visuelt kontrollert. De åtte eksisterende bilderegistreringene, 32 fagartiklene og fire bindene er uendret. Bilder av Calder, Art Smith og det tidligere Asante-ornamentet fra Met er ikke tatt inn på grunn av nedlastings-/rettighetsrestriksjoner; alternative lovlige kilder må undersøkes. Totalt 13 fotografier fordelt på 11/32 bibliotekartikler og 11/39 artikler/studier i første kø. Gjenstår 21 bibliotekartikler og 7 innfatningsstudier. 137 isolerte registerkontroller bestått; permanente tester utvidet, full nettleser- og regresjonskjøring ikke bekreftet. Bildene vises via eksterne museumstjenester, ikke lokale filer. 441 læringspunkter uendret.

## Illustrasjonsbiblioteket – pulje 60

Sju nye fotografier i sju tidligere uillustrerte fagartikler: Georg Jensens sølvbrosje (Cooper Hewitt 1989-98-1), Gustav Gaudernacks Libelleskålen produsert av David-Andersen (Nasjonalmuseet OK-08461, et emaljeteknisk eksempel, ikke smykke), Marius Hammers glibbsølje til dronning Mauds Hardangerbunad (Nasjonalmuseet OK-1962-0087H), labradoritt/spektrolitt, cabochonanheng med månesteinsuttrykk, stjernesafir og fasettslipt ametrin. De sju konkrete Wikimedia-bildefilene er åpnet og visuelt kontrollert. Rettighetssider angir Public Domain, CC BY 2.0/3.0/4.0 eller CC BY-SA 4.0. Bildene vises uendret proporsjonalt med fotografkreditering og klikkbar lisens; kilden er den konkrete filbeskrivelsen. Månesteinsmotivet er ikke laboratorieverifisert. Tidligere 13 bilder, 32 artikler og fire bind er uendret. Samlet 20 fotografier og 18/32 bibliotekartikler, 18/39 i første kø. Gjenstår 14 bibliotekartikler og sju innfatningsstudier. 55 isolerte registerkontroller bestått; permanent nettleser- og regresjonstest oppdatert, full kjøring ikke bekreftet. Eksterne bilder, ingen lokal bildekopi. 441 læringspunkter uendret.

## Illustrasjonsbiblioteket – pulje 61

Åtte nye rettighetsavklarte fagbilder, sju fotografier og én grafisk illustrasjon, i åtte tidligere uillustrerte fagartikler. Opal (Precious-Opal-271419.jpg), katteøye (Cymophane.jpg), alexandritt (Chrysoberyl-249310.jpg), samiske smykker og draktdeler fra Finnmark (Norsk Folkemuseum NF.06725-057, Ellisif Rannveig Wessel), rosemalt tine, japansk seigaiha (Shismas SVG, vist som PNG), Tara-brosjen og art deco-armbånd fra 1925. Alle åtte konkrete bilder åpnet og visuelt kontrollert, med lisens og kreditering avlest fra Commons. Katteøye krediterer både fotograf David Weinberg og lisensangitt Gemshare. Alexandrittbildet er en mineralreferanse, ikke et kontrollert forsøk på fargeskifte. Det samiske fotografiet brukes kulturhistorisk, ikke som kopieringsmal. Grafisk illustrasjon merkes særskilt. Samlet 28 bilder (27 fotografier og én grafisk illustrasjon), 26/32 bibliotekartikler og 26/39 artikler/studier i første kø. Edelsteinatlaset har minst ett fagbilde i samtlige åtte artikler. Seks bibliotekartikler gjenstår (Asante, Calder, Art Smith, Arts and Crafts, Gijs Bakker/Emmy van Leersum, Māori) samt sju innfatningsstudier. 70 isolerte registerkontroller bestått. Tidligere 20 bilder og faginnhold bevart, 441 læringspunkter uendret. Eksterne bildeadresser, ikke lokale filer. Permanente regresjons- og nettlesertester utvidet; full kjøring ikke bekreftet.

## Illustrasjonsbiblioteket – pulje 62

Seks nye fagfotografier i de seks siste uillustrerte bibliotekartiklene: Asante-gullskive (Cleveland Museum of Art 1935.310, CC0), Art Smiths Galaxy Necklace (Brooklyn Museum 2007.61.8, Commons CC BY 3.0, museets rettighetsopplysninger i søkeindeks bekrefter overført opphavsrett og CC-BY), Cross Pendant av Frances Barnum og Jane Carson (Cleveland 1996.290, CC0), Tara Hunts dokumentarfotografi av kōwhaiwhai og whakairo i møtehus i Te Papa (CC BY-SA 2.0), Alexander Calder sammen med Maria Lluïsa Borràs (CC BY-SA 4.0) og Gijs Bakker-portrett fra Nowness/Stefan Heinrichs (CC BY 3.0). Alle seks konkrete bilder åpnet og visuelt kontrollert. Cleveland-bildene bruker museets verifiserte 640 px-versjoner. De to sistnevnte merkes eksplisitt som biografiske referanser, ikke verkbilder: rettighetsavklarte fotografier av Calders, Bakkers og Emmy van Leersums smykker gjenstår. 34 fagbilder (33 fotografier og én grafisk illustrasjon), 32/32 artikler med minst ett fagbilde, hvorav 30 artikler har andre motiver enn bare biografiske referanser. Samlet første kø 32/39 med bilde, sju innfatningsstudier gjenstår, i tillegg til supplering av de to biografisk illustrerte artiklene. 62 isolerte registerkontroller bestått. De 28 eksisterende bildene og faginnholdet bevart; 441 læringspunkter uendret. Bildene lastes eksternt. Permanente tester oppdatert; full nettleser- og regresjonskjøring ikke bekreftet.


## Illustrasjonsbiblioteket – pulje 63

Sju originale, lokalt innebygde SVG-fagillustrasjoner i Innfatningsakademiet: klo, sarg, pavé, kanal, spenn, halo og skjult innfatning. Hver figur viser ovenfra og skjematisk snitt, med forklaring, kildehenvisning til GIA og konsekvent metall-/steinlegend. Halo er et arrangement, ikke en selvstendig festemetode; spennpiler angir retning, ikke beregnet kraft. Ingen produksjonsgodkjenning eller målestokk. Eksisterende interaktive studier og prøve er uendret. 12 isolerte strukturkontroller før innsjekking og 6 kontroller av den lagrede GitHub-versjonen bestått; tidligere HTML identisk når nytt galleri fjernes. 34 tidligere registrerte bibliotekbilder + 7 nye undervisningsfigurer = 41 i første illustrasjonskø, dekning 39/39 etter strukturell kontroll. De sju figurene ligger i undervisningsgalleriet, ikke i det eksterne museumsbilderegisteret. Ingen ny nettleser- eller visuell sluttkontroll; ikke merget eller publisert. Neste: autentiske verkbilder av Calder, Bakker og van Leersum, deretter modulvis illustrering.


## Illustrasjonsbiblioteket – pulje 64

Seks verifiserte museumsverk knyttet til Calder-artikkelen og den felles Bakker/van Leersum-artikkelen, med tilgang via eksterne verksposter, materialer, inventarnummer, studieoppgave og rettighetsstatus. To verk per kunstner. Smithsonian SAAM 1968.7.2; Met 2006.32.6, 2007.384.2 og 2007.384.55; Rijksmuseum BK-C-2013-13 og BK-2017-8. Ikke integrert som bilder fordi gjenbruksrettigheter ikke er bekreftet; ett Rijksmuseum-verk er ikke digitalt tilgjengelig. 41 eksisterende bilder/illustrasjoner uendret, 39/39 dekning. 10 strukturkontroller før innsjekking og 5 etter lesing av lagret versjon bestått. Ingen nettlesertest. Neste: fortsett med egne fagillustrasjoner i undervisningsmodulene, og behold tre kunstneres verkbilder som egen rettighetskø.


## Illustrasjonsbiblioteket – pulje 65

Sju nye originaltegnede, lokalt innebygde SVG-teknikkillustrasjoner i seks eksisterende undervisningsmoduler: metallforming, lodding og overflatebehandling (gullsmedbenken), tapt voks, filigran, gravering og emaljering. Hver figur har 2–3 sammenligningsfelt, beskrivende alternativtekst, faglig forklaring og lenke til GIA eller The Metropolitan Museum of Art. Illustrasjonene er kvalitative, ikke målestokkriktige eller praktiske verkstedinstrukser. 11 strukturkontroller før innsjekking og 8 kontroller av lagret GitHub-versjon bestått. Tidligere HTML identisk når de nye figurene fjernes. Samlet 48 fagbilder og undervisningsillustrasjoner (34 bibliotekbilder, 7 innfatningsfigurer, 7 teknikkfigurer); første kø fortsatt 39/39. Seks eksterne museumsverk fra pulje 64 er referanser, ikke bilder. Ingen ny nettleser- eller visuell sluttkontroll, ikke merget/publisert. Neste pulje: perler, gemmologi, sliping, kjedekonstruksjon, låser, halskjedekomposisjon og smykkesett.


## Illustrasjonsbiblioteket – pulje 66

Sju nye originale, lokalt innebygde SVG-fagillustrasjoner i seks undervisningsmoduler: perlekonstruksjon (tråd, knuter og borehull), gemmologisk identifikasjon, slipanatomi og cabochon, kjedetyper, låsemekanismer, halskjedekomposisjon og samordnet smykkesett. Beskrivende alternativtekst, forklaring og kvalitative sammenligninger; eksisterende GIA-kilder knyttet til gemmologi og sliping. Øvrige figurer supplerer eksisterende undervisning. 11 isolerte strukturkontroller før innsjekking og 8 etter lesing av lagret versjon bestått; tidligere HTML identisk når de sju figurene fjernes. Totalt 55 fagbilder og illustrasjoner (34 bibliotekbilder, 7 innfatningsfigurer, 7 håndverksteknikkfigurer, 7 material- og konstruksjonsfigurer); 39/39 i første illustrasjonskø. Seks museumsverk fra pulje 64 er fortsatt bare eksterne referanser. Ingen ny nettlesertest, visuell eller faglig sluttgodkjenning, merge eller publisering. Neste: illustrer design, grunnkurs, økonomi, merkevare, produktfoto, portefølje og sertifisering med undervisningsnære figurer; kartlegg faktisk moduldekning før videre produksjon.


## Illustrasjonsbiblioteket – pulje 67

Sju nye originale lokalt innebygde SVG-figurer: designvisninger, metallfinhet, materialøkonomi (fiktivt regneeksempel), merkeidentitet (fiktivt eksempel), lyssetting, porteføljearbeid og fire grunnkompetansetrinn. 10 strukturkontroller før innsjekking og 9 kontroller etter lesing av lagret versjon bestått; tidligere HTML identisk når figurene fjernes. Totalt 62 fagbilder og undervisningsfigurer (34 registrerte bibliotekbilder og 28 nye lokale figurer i fire puljer). Seks eksterne verkreferanser er ikke bilder. Første illustrasjonskø 39/39. Kartlegging av 23 hovedseksjoner: 19 med minst én av de nye faste figurene, én med bibliotekets bilder (styles), tre uten slike registrerte fagfigurer (home, practice, lexicon). Dette er seksjonsdekning, ikke dekning av hver artikkel eller leksjon; andre eksisterende interaktive visualiseringer er ikke medregnet. Ingen ny visuell, faglig eller nettleserbasert sluttkontroll; ikke merget eller publisert. Neste pulje: illustrer verkstedsoppgaver og smykkeleksikon; kartlegg individuelle leksjoner og prioriter illustrasjoner der faglig behov er størst. Startsiden er en navigasjonsside og trenger ikke telle som fagmodul.


## Illustrasjonsbiblioteket – pulje 68

Sju originale innebygde SVG-figurer koblet til individuelle oppdrag og artikler: alle fire verkstedsoppdrag (Sølvringen, Smaragd i sarg, Et par rubiner, Safirkolleksjon) og tre av 38 leksikonartikler (Skyvelære, Gullsmedsag, Ringdor). Figurene vises ved det enkelte oppdraget eller den valgte artikkelen. Eksisterende oppgavekontroll, artikkeltekst, flervalg og lagringsnøkler beholdes. 12 strukturkontroller før innsjekking og 9 kontroller av lagret versjon bestått. Samlet 69 fagbilder og illustrasjoner (34 bibliotekbilder + 35 lokale figurer); de seks verkreferansene teller ikke som bilder. Hovedseksjonsdekning 22/23 inkludert bibliotek og de to nye dynamiske visningene, eller 22/22 uten navigasjonsforsiden; dette er ikke full individuell leksjonsdekning. Leksikon: 3/38 individuelt illustrert, 35 gjenstår. Fordeling: Metaller 0/6, Edelstener 0/8, Slipformer 0/6, Innfatninger 0/4, Håndverk 0/6, Verktøy 3/8. Verkstedsoppdrag 4/4. Neste: fem resterende verktøyartikler (risseverktøy, fil, smykketang, innfatningsverktøy, lupe og sluttkontroll), deretter håndverksartikler. Ingen visuell sluttkontroll, faglig ekstern godkjenning, nettlesertest, merge eller publisering i denne puljen.


## Illustrasjonsbiblioteket – pulje 69

Fem nye originale, innebygde SVG-fagillustrasjoner knyttet til leksikonets artikkel-ID-er: Risseverktøy, Fil, Smykketang, Innfatningsverktøy og Lupe og sluttkontroll. Verktøykategorien er dermed individuelt illustrert 8/8. Leksikonet samlet 8/38 (21,1 %); 30 gjenstår. Samlet bildeproduksjon 74 (34 bibliotekbilder og 40 lokale undervisningsfigurer). Alle fire verkstedsoppdrag er fortsatt illustrert. 11 strukturkontroller før innsjekking og 8 kontroller av lagret versjon bestått. Tidligere figurdata og øvrig HTML uendret. Figurene er kvalitative prinsippskisser, ikke fysiske arbeidsinstrukser; ingen ny visuell, faglig ekstern eller nettleserbasert sluttkontroll, merge eller publisering. Neste: seks artikler i Håndverk (plan, safety, join, finish, beads, clasp), med individuelt tilpassede fagillustrasjoner.


## Illustrasjonsbiblioteket – pulje 70

Seks nye originale innebygde SVG-fagillustrasjoner knyttet til håndverksartiklenes ID-er: Skisse og mål, Verkstedssikkerhet, Sammenføyning, Overflatebehandling, Perler og tråd og Kjedelås. Håndverk 6/6, Verktøy 8/8, leksikonet samlet 14/38 (36,8 %), 24 gjenstår. Samlet 80 fagbilder og illustrasjoner (34 bibliotekbilder og 46 lokale undervisningsfigurer). 11 strukturkontroller før innsjekking og 8 etter lesing av lagret versjon bestått. Tidligere figurdata og øvrig HTML identiske. Figurene er pedagogiske prinsippskisser, ikke verkstedinstrukser, sikkerhetsgodkjenning eller produksjonsmål. Ingen ny visuell eller faglig sluttkontroll, nettlesertest, merge eller publisering. Neste: de seks metallartiklene; prioriter rettighetsavklarte autentiske materialfotografier, med tydelig merkede skisser der slike mangler.


## Illustrasjonsbiblioteket – pulje 71

Seks autentiske materialfotografier fra Wikimedia Commons med visuelt kontrollerte originalbilder og dokumenterte lisenser, opphav og endringsopplysninger. Gold-crystals.jpg (Alchemist-hp, CC BY-SA 3.0 DE), Silver and gold scrap metal.jpg (W.carter, CC BY 4.0), Wedding-ring-band-earth-canyon-vintage-rose-gold-green-diamond-liesbethbusman-salon-recycled-nr7.jpg (Liesbeth busman, CC BY-SA 4.0), White-gold--rhodium-plated.jpg (Schtone, CC BY-SA 3.0), Platinum crystals.jpg (Periodictableru, CC BY 3.0), Copper crystal.jpg (范皓程, CC0). Skiller rene grunnstoffer, legeringer og belagte overflater. To originale finhetsdiagrammer (585 og 925). Metaller 6/6, leksikonet 20/38 (52,6 %), 18 gjenstår. Totalt 88 fagbilder og illustrasjoner (34 tidligere bibliotekbilder, 6 nye eksterne fotografier, 48 lokale figurer). 12 strukturkontroller før innsjekking og 9 etter lesing av lagret versjon bestått. Tidligere figurer og øvrig HTML identiske ved reversering av tilsiktet endring. Fotografier lastes eksternt med kildefallback; ingen nettlesertest eller publisering i denne puljen. Neste: åtte edelstensartikler med rettighetsavklarte autentiske materialbilder.


## Illustrasjonsbiblioteket – pulje 72

Åtte edelstensartikler individuelt illustrert med autentiske fotografier fra Wikimedia Commons. Seks nye unike kildefotografier (5 Emeralds from Colombia.JPG, Ruby gem.JPG, One carat brilliant.jpg, Four faceted amethysts 1.jpg, Four round faceted garnet gemstones 1.jpg, Long pearl necklace with cultured baroque saltwater pearls 1.jpg), samt to gjenbrukte fra kunstbiblioteket (- star sapphire.png og Precious-Opal-271419.jpg). Alle åtte originalbilder åpnet og visuelt kontrollert, med kilde, kreditering, lisens og relevante endringsopplysninger. Ingen nye bildeendringer. Edelstener 8/8; leksikonet 28/38 (73,7 %), 10 gjenstår. Totalt 96 bildeplasseringer (34 bibliotekbilder, 14 leksikonfotografier og 48 lokale figurer), hvorav 94 unike bilder/illustrasjoner; to fotografier vises begge steder. 11 strukturkontroller før innsjekking og 9 etter lesing av lagret versjon bestått. Øvrig HTML og tidligere fotografiposter identiske. Fotografier lastes eksternt; ingen ny nettlesertest, merge eller publisering. Neste: seks slipformer og fire innfatninger; gjenbruk faglig relevante bilder/figurer og suppler med individuelle sammenligningsskisser.


## Illustrasjonsbiblioteket – pulje 73

Seks nye originale individuelle SVG-fagillustrasjoner for Rund form, Oval form, Firkantet form, Dråpeform, Cabochon og Fasetter. Figurene skiller omriss, fasettmønster og profil, og angir ikke produksjonsmål, slipeprogram eller innfatningsgodkjenning. Slipformer 6/6; leksikonet 34/38 (89,5 %), fire innfatningsartikler gjenstår. Samlet 100 unike fagbilder og illustrasjoner (102 plasseringer, inklusive to gjenbrukte fotografier); 54 lokale undervisningsfigurer. 11 strukturkontroller før innsjekking og 9 etter lesing av lagret versjon bestått. Tidligere figurdata og øvrig HTML identiske ved reversering av tilsiktet endring. Ingen ny visuell eller faglig sluttkontroll, nettlesertest, merge eller publisering. Neste: sarg, klo, pavé og kanalinnfatning; deretter full leksikonavstemming og nettleserbasert sluttkontroll.


## Illustrasjonsbiblioteket – pulje 74

Fire originale individuelle SVG-fagillustrasjoner for Sarginnfatning, Kloinnfatning, Pavé og Kanalinnfatning. Prinsippskisser med ovenfra-/snitt-/detaljvisninger; ikke produksjonsanvisninger. Leksikonet 38/38 (100 %) i alle seks kategorier: Metaller 6/6, Edelstener 8/8, Slipformer 6/6, Innfatninger 4/4, Håndverk 6/6, Verktøy 8/8. Fire verkstedsoppdrag fortsatt illustrert. Totalt 104 unike fagbilder og figurer, 106 plasseringer (34 bibliotekbilder, 14 materialfotografier og 58 lokale figurer; to fotografier gjenbrukt). 12 strukturkontroller før innsjekking og 10 etter lesing av lagret versjon bestått. Tidligere figurer og øvrig HTML identiske ved reversering av tilsiktet endring. Seksjons- og leksikondekning er ikke det samme som individuell dekning av alle leksjoner i akademiet. Ingen ny nettlesertest, visuell eller faglig sluttgodkjenning, merge eller publisering. Neste: samlet kvalitetskontroll, nettleserbaserte tester for bilder, artikkelbytte, flervalg og responsiv visning, deretter kartlegging av øvrige individuelle leksjoner.


## Illustrasjonsbiblioteket – pulje 78: samlet avstemming

Parallell utvikling har fullført puljene 76–78. 38/38 leksikonartikler, 18/18 grunnleksjoner, 18/18 gemmologimoduler, 9/9 gemmologiske caseoppgaver, 8/8 slipeleksjoner og 4/4 verkstedsoppdrag har individuelle illustrasjonskoblinger (95 læringsenheter). 136 unike registrerte fagbilder og egenproduserte figurer, 168 bildeplasseringer inkludert tre gjenbrukte modellvisninger i sliperiet. Casefigurene gjengir hypotetiske prøveopplysninger; de er ikke autentiske måledata. GitHub Actions-kjøring 49168993080: statiske tester og testpakking (23/23 filer) passerte; individuell illustrasjonstest ved 390 × 844 passerte alle 95 enheter. Bildeforespørsler er simulerte, ikke ekstern tilgjengelighetskontroll. Øvrig nettlesertest stoppet fordi #gemClusterLab summary traff både hovedpanelet og et underpanel. Begge forekomster er presisert til #gemClusterLab > summary i commit a83470b191fa4049ce62022e0d8a42c025962ce0. Full CI, øvrige skjermstørrelser, ekstern kilde-/bildekontroll og publisering er ikke bekreftet. Neste: fullføre nettlesertesten og kartlegge emaljeverkstedets åtte fagmoduler.
