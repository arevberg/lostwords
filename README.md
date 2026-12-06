# LOST WORDS — The Art of Conversation

Kunsten å finne ordene.

Nettsted 2.0 for lostwords.no. Spillet er fortsatt Beta 0.6 for Windows.

## Før du publiserer

Ta vare på dagens versjon via Code → Download ZIP i [arevberg/lostwords](https://github.com/arevberg/lostwords). Noter gjerne siste commit. Behold repositoriet, Pages og domenet mens du oppdaterer.

Ved kontroll 6. desember 2026 manglet både assets og downloads på main. Det ga 404 for alle de sju gamle bildene og spillet. De to mappene må med.

## Oppdater i én omgang

1. Pakk ut nettstedets ZIP på PC-en. La downloads/lostwords06.zip ligge pakket.
2. Åpne roten av arevberg/lostwords på GitHub. Velg Add file → Upload files.
3. Dra hele **innholdet** fra den utpakkede mappen inn i nettleseren, inkludert mappene assets og downloads. Ikke last opp den ytre ZIP-filen eller en ekstra overmappe. Behold eksisterende .nojekyll og CNAME hvis GitHub hopper over dem.
4. Kontroller listen før du lagrer. Du skal se index.html, assets/sara.webp, assets/screenshots/handbok.jpg og downloads/lostwords06.zip på akkurat disse stiene. Hvis undermappene mangler, avbryt og bruk GitHub Desktop som beskrevet nedenfor.
5. Lagre alle endringene samlet med Commit changes på main. Hvis GitHub foreslår en egen gren, opprett og slå sammen en pull request etter kontroll.
6. Under Settings → Pages skal publiseringskilden fortsatt være main og /(root) ved grenpublisering. Behold lostwords.no som Custom domain. Følg byggingen under Actions.

Med GitHub Desktop kan du klone eksisterende repo, kopiere inn hele innholdet, godta erstatning av like filer, kontrollere Changes og velge Commit to main → Push origin. Behold .git. Eldre ASSETS.md, DOMAIN_SETUP.md, TEST_REPORT.md og TEST-RESULTS.txt gjelder den gamle nettsiden og kan arkiveres utenfor publiseringsmappen.

## Domenet og HTTPS

Ved kontrollen svarte GitHub Pages på HTTP, men HTTPS-sertifikatet bestod ikke navnekontrollen. Offentlig DNS hadde én feil A-post. Kontroller dagens verdier før endring.

* Hos domeneleverandøren endrer du bare den feilaktige A-posten for @ fra 185.199.208.153 til **185.199.108.153** hvis den fortsatt finnes.
* De fire riktige adressene er 185.199.108.153, 185.199.109.153, 185.199.110.153 og 185.199.111.153.
* Behold www som CNAME til arevberg.github.io. Behold filen CNAME med lostwords.no. La e-postposter stå urørt.
* Vent på godkjent DNS-kontroll og sertifikat under Settings → Pages. Slå på Enforce HTTPS når valget er tilgjengelig. Ikke gå forbi sertifikatvarsler. Ved vedvarende feil, følg [GitHubs domeneveiledning](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Kontroller etter publisering

Åpne https://lostwords.no/ og https://www.lostwords.no/ i et privat vindu. Begge skal nå samme side uten advarsler. Test mobilmenyen, alle tolv portretter, et forstørret skjermbilde og nedlastingen. Sjekk også en ukjent sti og lenken hjem. Ved feil kan du tilbakeføre publiseringsendringen i Git og publisere på nytt uten å fjerne domenet.

Spillere som oppgraderer bør eksportere sikkerhetskopi fra det gamle spillet først og beholde den gamle mappen til fremgangen er bekreftet.

