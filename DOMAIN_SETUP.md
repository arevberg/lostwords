# lostwords.no — GitHub Pages og HTTPS

Klart i pakken: `CNAME` med `lostwords.no`, relative ressurs- og nedlastingslenker, HTTPS-kanonisk adresse, `sitemap.xml` og `robots.txt`.

**Ikke utført:** publisering, domeneverifisering, DNS-endring og aktivering av HTTPS. Disse trinnene gjøres med eierens GitHub-konto og hos domeneleverandøren. Domenekjøpet alene publiserer ikke siden.

## Rekkefølge

1. Verifiser domenet under GitHub-kontoens **Settings → Pages**. Legg inn TXT-posten GitHub viser hos domeneleverandøren; behold den etter verifisering.
2. Publiser nettsiden fra repositoriet som beskrevet i README. I repositoriets **Settings → Pages → Custom domain**, sett `lostwords.no` før DNS pekes mot GitHub.
3. Hos domeneleverandøren, sett disse fire A-postene for rot/apex (vanligvis `@`):

| Type | Navn | Verdi |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

4. For `www`, bruk en CNAME-post til **ditt faktiske GitHub-brukernavn fulgt av `.github.io`**. Repositorienavnet skal ikke være med. Verdien er kontospesifikk og er derfor ikke gjettet her.
5. Fjern bare gamle, motstridende nettsideposter for `@`/`www`. Behold e-postposter (MX) og øvrige tjenester. Ikke bruk jokertegn som `*.lostwords.no`.
6. Vent på GitHubs DNS-kontroll og sertifikat, og aktiver **Enforce HTTPS** når valget blir tilgjengelig. DNS kan bruke opptil 24 timer på å spre seg.
7. Kontroller HTTPS på både hoveddomenet og `www`, og at Windows-nedlastingen returnerer ZIP-filen, ikke en feilmeldingsside.

GitHub Pages håndterer sertifikatet. Ikke kjøp et eget sertifikat for denne løsningen. Dersom domenet har CAA-poster, se GitHubs HTTPS-feilsøking før de endres.

## Offisiell dokumentasjon

Kontrollert 5. desember 2026:

- Domeneoppsett: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- Verifisering: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages
- HTTPS: https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https

README og denne veiledningen beskriver fremgangsmåten; de lagrer ingen innloggingsopplysninger og utfører ingen endringer.
