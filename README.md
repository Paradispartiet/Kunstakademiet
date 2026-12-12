# Kunstakademiet

Selvstendig akademi for kunst, design og håndverk. Fast GitHub-eier: Paradispartiet. Akademiene beholdes under Paradispartiet, med selvstendige repositorier. Ingen eierskapsoverføring til AHA-EchoNet er planlagt.

## Smykkeverksted

Åpne `smykkeverksted/index.html` i en nettleser. Piloten har roterbar polygonbasert 3D-konseptmodell med 2D-visning, 18 flervalgsleksjoner, fire praktiske designoppdrag, en virtuell gullsmedbenk med fem fremstillingsprosjekter (46 arbeidssteg og 14 verktøy/kontrollpunkter), frivillige refleksjoner, gradvis progresjon og lokal kolleksjon. 3D-geometrien er pedagogisk og forenklet, ikke målfast produksjons-CAD. Ikke publisert app.

Kjør `node smykkeverksted/verify.mjs` fra repo-roten for regresjonskontroll av geometri, quiz, oppdrag, gullsmedprogresjon og lagringskompatibilitet. Nettlesertest på mobil og iPad gjenstår.

## Smykkeleksikon

38 fagartikler i seks kategorier, hver med flervalg og frivillige notater. Søk tolererer norske diakritiske tegn; designstudioet lenker til valgte materialer, steiner, omriss og innfatninger, og gullsmedbenken til gjennomførte arbeidssteg. Lokal progresjon lagres separat. GIA-lenker er lagt inn for utvalgte edelstener og innfatninger; øvrige artikler er redaksjonelle utkast som trenger faglig sluttkontroll. Leksikonets 211 isolerte kontrollscenarier er inkludert i regresjonsskriptet.

## Stilbibliotek

Ni stilhistoriske artikler og ni redigerbare designmaler, fra oldtidens Egypt til modernistisk studiosmykkekunst. Hver artikkel har flervalgsoppgave, frivillige refleksjoner, museumsreferanse og lokal progresjon. Malene er moderne konseptskisser begrenset til studioets eksisterende parametre, ikke historiske rekonstruksjoner. 67 isolerte kontrollscenarier inngår i regresjonsrunneren.

## Migrering

- Smykkeverksted-porten er hentet fra History-Go PR #7869, commit b9a4e74c6e9a1a40fefe1a5552ef9039c45e85bf.
- History-Go PR skal ikke merges som primær app. Bevar kilde og historikk som dokumentasjon for den verifiserte porten til Kunstakademiet.
- Eksisterende Kunstskolen i `History-Go/games/art-school/` skal kartlegges og migreres uten tap av fagdata, fremdrift eller stabile referanser. Ingen eksisterende filer skal slettes i denne fasen.
- Skrivekunstakademiet beholdes i sitt eksisterende Paradispartiet-repository med historikk og åpne saker/PR-er bevart.

## Læringsprinsipp

Flervalg og praktiske interaksjoner; aldri obligatorisk fritekst. Gradvis digital sertifisering er ikke offentlig fagbrev.
