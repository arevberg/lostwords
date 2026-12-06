# Nettstedet — test- og leveranserapport

## Levert

Statisk HTML, CSS og JavaScript, med spillets visuelle identitet, fire originale illustrasjoner, tre ekte skjermbilder, Windows-nedlasting, deaktivert Android-knapp, Ko-fi-lenke, beta-informasjon, personvernside og 404-side. CNAME, sitemap og en praktisk GitHub Pages-/DNS-/HTTPS-veiledning følger med.

Ingen spillfiler er endret. Nettstedets spillnedlasting er byteidentisk med den lagrede Beta 0.6-utgaven. THE BOX er ikke berørt.

## Automatiserte kontroller

**8 av 8 tester bestått.** `python3 tests/check_site.py` kontrollerer:

1. Lokale lenker, bilder, filer og anker-ID-er.
2. ZIP-kontrollsum, integritet, versjon 0.6.0, launcher og alle 13 spillbilder.
3. Begge Windows-lenker og deaktivert Android-knapp.
4. Ingen eksterne runtime-ressurser, nettverkskode, sporing eller lagring i nettstedets JavaScript.
5. Eksakt Ko-fi-adresse og trygg åpning i ny fane.
6. Tre ekte JPEG-skjermbilder, fire WebP-illustrasjoner, alternativtekst og bildestørrelser.
7. Norsk språk, én hovedoverskrift, semantisk innhold, redusert bevegelse og JavaScript-fallback.
8. CNAME, sitemap, robots og kanonisk HTTPS-adresse.

`node --check site.js` besto. ZIP-pakken er integritetskontrollert og testene er kjørt fra den utpakkede leveransen. Testutskrift følger i `TEST-RESULTS.txt`.

## Faktisk nettlesertesting

Utført i Chrome, 5. desember 2026:

- Windows-knappen lastet ned spillet. SHA-256 på den faktisk nedlastede filen var identisk med originalen:
  `1b9ecdb1a579f7594f8dad9b3e813dc987138ad64bf38277b5faecf3d1fbfdda`.
- Navigasjon til spillinformasjon og nedlastingsseksjon fungerte.
- Skjermbildet av LÆR åpnet i bildedialog. Esc lukket dialogen og returnerte fokus til bildelenken.
- Spørsmål/svar åpnet og viste korrekt beta-informasjon.
- Personvernsiden og «Til forsiden» fungerte.
- Støttelenken åpnet en egen fane med «Support Lost Words» på https://ko-fi.com/lostwords. Ingen betaling ble utført.
- Layout kontrollert i hovedvindu og i responsiv nettleserramme med bredder 320, 390, 768 og 1366 piksler. Ingen horisontal overflyt. Innholdsbredder var henholdsvis 305, 375, 753 og 1351 piksler etter rullefeltet.
- Mobilnavigasjon til nedlasting fungerte; Android var deaktivert. Saras mobilutsnitt ble justert så ansiktet er synlig.
- Autentiske spillskjermer ble tatt ved vanlig navigasjon i en uendret kopi av Beta 0.6. Det skrevne Liv-svaret er et syntetisk testeksempel.

Visuelle QA-bilder ligger i `qa-evidence/`. De midlertidige test- og spillrutene er ikke med i leveransen.

## Begrensninger

Nettstedet er ikke publisert. GitHub-innstillinger, domeneeierskap, DNS, HTTPS-sertifikat, omdirigering fra www og offentlig nedlasting må verifiseres etter publisering. Ingen konto- eller DNS-tilgang ble brukt.

Mobilkontrollene brukte responsive rammer i Chrome, ikke fysiske Android-/iOS-enheter. Safari og Firefox er ikke testet. Ingen separat skjermleser- eller full WCAG-revisjon er utført. Innhold og vanlige lenker er statiske; JavaScript forbedrer bare bildevisningen.

Det er ikke laget en ny kanal eller et skjema for å sende beta-tilbakemeldinger. Siden gir råd om hva testere bør notere. Android-utgaven er kun merket som kommende, uten lanseringsdato.
