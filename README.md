# LOST WORDS — nettstedet

En separat, ferdig statisk nettside for **lostwords.no**. Spillet er ikke endret.

## Innhold

- Forside i spillets eksisterende farger, typografi og logo.
- Fire originale karakterillustrasjoner og tre autentiske skjermbilder fra Beta 0.6.
- Gratis Windows-nedlasting: den uendrede, kontrollerte `downloads/lostwords06.zip`.
- Android merket «kommer snart», uten en falsk nedlastingslenke.
- Frivillig støtte via https://ko-fi.com/lostwords.
- Beta-informasjon, oppstartshjelp, spørsmål og svar og en kort personvernside.
- Mobiltilpasning, tastaturnavigasjon og forstørring av skjermbilder. Nedlasting, innhold og vanlige bildelenker virker også uten JavaScript.

Ingen bygging, pakkeinstallasjon, eksterne fonter, analyseverktøy eller betalte tjenester. Du kan åpne `index.html` direkte for en lokal forhåndsvisning.

## Publisering på gratis GitHub Pages

Pakken er **klar for publisering**, men ingen GitHub-repositorium, DNS-poster eller HTTPS-sertifikater er opprettet eller endret her.

1. Opprett et **offentlig** repositorium på GitHub, for eksempel `lostwords-website`.
2. Last opp innholdet i mappen `lostwords-website` til roten av repositoriet. `index.html`, `CNAME`, `assets` og `downloads` skal ligge direkte der, ikke i en ekstra undermappe. Ta med `.nojekyll` (en tom fil).
3. Velg **Settings → Pages → Build and deployment → Deploy from a branch**, deretter `main` og `/(root)`. Lagre.
4. Følg `DOMAIN_SETUP.md` for domenet. `CNAME` inneholder allerede `lostwords.no`.
5. Når GitHub har publisert og DNS/sertifikat er klart, test forsiden og last ned ZIP-filen fra den faktiske offentlige siden.

Ikke bytt ut nedlastingen med en lenke til en planlagt fil. Den medfølgende ZIP-filen må være med ved publisering. GitHub Free støtter Pages fra offentlige repositorier. Dokumentasjon kontrollert 5. desember 2026: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Oppdatering senere

Legg en ferdig testet spillutgave i `downloads/`, og oppdater de to nedlastingslenkene, versjonsnummer og filstørrelse i `index.html` samtidig. Behold gjerne gamle utgivelser hvis de allerede er lenket til andre steder. Oppdater kontrollsummen i testen når en ny spillversjon bevisst tas i bruk.

Farger og layout ligger i `style.css`. `site.js` legger kun til forstørring av bilder. Personvern ligger i `personvern.html`. `404.html` sender besøkende tilbake til det tiltenkte domenet; lenken er ikke en påstand om at domenet allerede er satt opp.

## Tester

Utviklere med Python 3 kan kjøre `python3 tests/check_site.py`. Dette trengs ikke for å åpne, spille eller drifte nettsiden. JavaScript kan syntakskontrolleres med `node --check site.js` når Node finnes. Ingen avhengigheter må installeres.

Se `TEST_REPORT.md` for utførte kontroller og avgrensninger. `ASSETS.md` dokumenterer bildenes opprinnelse. Tidligere spillfiler og THE BOX er ikke endret.
