# Website 2.1 — test report

6 December 2026. Built as an upgrade of Website 2.0 at repository commit `882f1d589e3c4f111d5a4d4a3dd670e833daccf5`. The original repository remains unchanged. Nothing has been published.

## Automated checks

**8 passed, 0 failed, 0 skipped.** Run `node --test tests/*.test.cjs` with Node.js. No npm install or runtime dependency. Full output: `TEST-RESULTS.txt`.

1. All 18 HTML pages: local links, assets, navigation and anchors exist.
2. Both languages link to the same Windows 0.7 ZIP; SHA-256, every ZIP member's CRC and length, package version, runtime modules, launcher and thirteen local illustrations validate.
3. All nineteen Website 2.0 visual assets are byte-identical, including the three retained Norwegian Beta 0.6 screenshots.
4. Localized language attributes, titles, descriptions, canonical URLs, reciprocal language links and a single main heading on each main page.
5. No external runtime scripts, images, frames, API calls, analytics, upload forms or embedded payment content. Only a local language preference is saved by website JavaScript.
6. Exact Ko-fi destination with safe external opening; no fake Android download.
7. Four Community sections, the owner-provided email address, localized email subjects, privacy link and clear manual-attachment instructions.
8. Preserved CNAME, HTTPS canonical URLs, bilingual sitemap, robots and no-build GitHub Pages marker.

## Browser observations

- English homepage retained the cinematic Sara and Monstera composition, typography, dark/gold palette and Windows call to action.
- Norwegian/English Community navigation, development information, suggestion/feedback email links and consent explanations displayed correctly.
- Language switching kept the same page; the mobile menu showed translated labels and opened correctly.
- Screenshot enlargement opened the authentic image; Escape closed it and restored focus to its link.
- Responsive browser frames at 320, 390 and 768 px had no horizontal overflow. The English homepage and Community page were readable. Desktop layout was reviewed at 1363 px.
- The Windows download link produced a ZIP download in Chrome from the local final preview.
- Email link recipients and subjects were inspected; no email was sent. Ko-fi link configuration was checked; no donation was made.

The Windows download integrity is tested from the packaged bytes. Actual Windows installation/app launch, physical mobile devices, Safari/Firefox, a full screen-reader audit, mailbox delivery, live DNS/HTTPS and post-publication download delivery were not verified. The site is static and deployment-ready, but has not been deployed. The retained screenshots are explicitly labelled as Norwegian Beta 0.6, not newly captured English gameplay.

## Features intentionally deferred

Public forum, backend, accounts, automatic log upload and Android download. Feedback uses the visitor's email program and manually attached exports. Publication remains the owner's choice; see README.md.
