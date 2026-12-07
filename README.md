# LOST WORDS — Website 2.1

Deployment-ready static website. **Nothing has been published by this update.**

Norwegian pages are at the root; English pages are in `en/`. Each has localized content, metadata and reciprocal language links. The cinematic homepage, 19 original visual assets (including three authentic Norwegian Beta 0.6 screenshots), character gallery and mobile navigation are preserved. Community 1.0 adds a development log, suggestions, voluntary beta feedback and future plans. Email goes to the owner-supplied **community@lostwords.no** only through the visitor's email app.

The same `downloads/lostwords07.zip` is linked from both languages. `downloads/lostwords07.sha256` records its checksum. No server, build process, tracking, ads, account or paid service is needed. JavaScript enhances mobile navigation and screenshots and remembers the website language. Main content remains readable without JavaScript. Diagnostic logs are never uploaded by this website.

## Publish when you choose

1. Keep the current Website 2.0 commit and download ZIP as rollback versions. The upgrade was based on `arevberg/lostwords` commit `882f1d589e3c4f111d5a4d4a3dd670e833daccf5`.
2. Extract this ZIP. Copy the **contents** of `lostwords-website` into your existing repository's publishing folder, alongside its `index.html`. Do not upload only the ZIP or nest the website one directory too deep. Keep `.nojekyll`, `CNAME`, `en/`, `assets/` and `downloads/` together.
3. Review and commit the changes. A push to a configured publishing branch may publish immediately; do it only when you are ready. No push was performed here.
4. In **Settings → Pages**, keep your existing publication method. For plain branch publishing, use **Deploy from a branch**, your chosen branch, and the folder containing `index.html` (`/(root)` if copied to the repository root).
5. Keep the custom domain **lostwords.no** and existing DNS. Enable **Enforce HTTPS** when available. Do not change email/MX records for this update.
6. After publication, check Norwegian and English navigation, mobile menu, image enlargement, the Windows ZIP download, Ko-fi and the Community email links. No test email or donation is required.

Official GitHub instructions, checked 6 December 2026:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https

## Norsk kortversjon

Pakk ut ZIP-filen og kopier **innholdet** i `lostwords-website` til den eksisterende publiseringsmappen i GitHub-repositoriet. Behold `CNAME`, `.nojekyll`, `en`, `assets` og `downloads`. Ta vare på Website 2.0 først. Gjennomgå endringene før du legger dem inn i publiseringsgrenen; en slik innsending kan publisere automatisk. Domenet og e-postoppsettet skal ikke endres. Ingen publisering er gjort i denne leveransen.

## Test

With Node.js installed for development: `node --test tests/*.test.cjs`. No npm install is needed. Players and website visitors need none of these tools. See `TEST_REPORT.md` for actual results and limits.
