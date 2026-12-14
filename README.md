# AGS – AIyyaaR Global Solutions · React website

Built only with **React, HTML, CSS and JavaScript** (Vite is used just to bundle it). No PHP, no MySQL, no GSAP.

## Run

**Security update:** Node.js 22 LTS (22.12 or newer), Vite 8.4.2 and React plugin 6.3.1. The obsolete Vite 5/esbuild 0.21.5 lockfile has been removed; run `npm install` once to generate a new lockfile, then use `npm ci` for reproducible builds. The default build now requires a successful zero-finding npm audit. Read [SECURITY-DEPLOYMENT.md](SECURITY-DEPLOYMENT.md) before hosting.

```
npm install
npm run dev      # development, http://localhost:5173
npm run build    # production files in dist/
```
Upload the contents of `dist/` to any static host (works from a sub-folder too; routes use `#/…`, so no server rules are needed).

## Where things are
| What | Where |
|---|---|
| Wording, contact details, links, social links, **job vacancies** | `src/data/site.js` |
| Services (ATS + AHS, incl. detail-page text) | `src/data/services.js` |
| Industries | `src/data/industries.js` |
| Pages / sections / components | `src/pages`, `src/sections`, `src/components` |
| Styles (unchanged from the original) | `src/styles/*.css` |
| Images, logos, fonts, Font Awesome (self-hosted) | `public/assets` |

## What changed from the PHP version
* Pages are React components; navigation is client-side. Animations (scroll reveals, counters, hero particles, timeline, 3D tilt, cursor glow) are re-written in plain React/JS/CSS instead of GSAP.
* The database is replaced by the data files above. The **admin panel, login, resume storage and server-side e-mail were removed** – they need a server and a database.
* Forms validate in the browser, then open the visitor's e-mail app with the message pre-filled and addressed to the right division (ATS / AHS / both). For job applications the visitor attaches the resume in that e-mail. If you later want forms stored automatically, add a backend or a form service.
* To publish a job, add an object to `vacancies` in `src/data/site.js`.

## Careers application e-mails (EmailJS)
The Job Application form now sends the application (with the resume attached) to AGS and a confirmation to the candidate through EmailJS, directly from the browser – no backend.
1. Follow `emailjs-templates/SETUP.md` to create the two templates.
2. `cp .env.example .env` and fill in the IDs / public key.
3. `npm run build` (env values are baked in at build time) and upload `dist/`.
Code: `src/services/emailService.js` and `src/sections/ApplyForm.jsx`. (Other forms such as Contact still use mailto.)

## Send ME/U Help Center — public guidance and private review

The Services page and Send ME/U Help Center are visible in every build. The normal public build includes 23 documentation-topic articles with general guidance, search and 15 public FAQs. Development and the explicit private review build additionally include all 23 original Word drafts, full draft text, draft FAQs and download links. The supplied logo is used in the Help Center header. All documents retain their original working-draft text and warnings.

### Run on Windows / PowerShell

```powershell
npm install
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173/#/services`). Select **Send ME/U – User Documents & FAQs → Open Help Center**. Direct route: `/#/services/sendme-help`; all documents: `/#/services/sendme-help/documents`; FAQs: `/#/services/sendme-help/faq`.

### Build an internal review copy

```powershell
npm run build:help-preview
npm run preview:help
```

This writes `dist-help-preview/`, with a `noindex, nofollow` meta tag. It is not access control: use only in a private review environment. Do not deploy it publicly. The normal `npm run build` produces `dist/` with both Help Centers visible and unapproved legal files and draft text excluded via the Vite content alias. Existing AGS services remain unchanged.

### Legal approval and maintenance

- All 23 original documents explicitly state legal and technical review is required. The effective dates, policy URLs, feature availability, encryption/retention and other placeholders must be verified by the company before publication.
- Original Word files: `src/assets/sendme-docs/`. Web text index: `src/data/sendmeDocuments.json`. After replacing the Word files with approved versions (keep filenames and headings stable), run `python scripts/generate-sendme-docs.py` using Python 3, then review the index, FAQs (`src/data/sendmeHelp.js`), Help Center warnings and Services copy against approved content.
- To publish approved legal documents, replace the drafts with approved files, regenerate the text index, and update `#sendme-help-content` in `vite.config.js` to an approved-content module (not the private review module); update labels and FAQs to match. Build and test production routes and all download links before deployment. Do not use the preview build for public release.

### Verification performed on the updated source

All 23 source Word files were checked byte-for-byte against the uploaded ZIP and their paragraph text was checked against the generated article data. JSX/JS was transpiled with TypeScript for an isolated in-memory browser test, which verified Services navigation, all 23 article pages and download attributes, 15 FAQs, search and responsive mobile navigation without JavaScript page errors. The environment could not reach the npm registry to install Linux-native dependencies (the supplied node_modules were Windows-specific), so the normal Vite build and real file download requests have not been verified. Run the commands above before deployment. The supplied old `dist` and `node_modules` are excluded to prevent stale deployment and platform-specific dependency issues.

## Barid-IN Help Center

The Services page includes an independent Barid-IN support section, with the supplied logo, 43 chapters from the December 2026 user and administrator manual, 40 editorial FAQs linked to source chapters, search, collapsible topics, article sharing, previous/next navigation and a downloadable plain-text guide. The Send ME/U Help Center is also visible in production.

Routes:
- `/#/services/barid-help` — Help Center
- `/#/services/barid-help/documents` — all 43 chapters
- `/#/services/barid-help/faq` — 40 FAQs

Run `npm install` on first setup, then `npm run dev` to view both Help Centers. `npm run build` produces the public text-based Barid-IN guides in `dist/`. The original 46-page Barid-IN Word manual and 35 chapter screenshots are included in `src/assets/barid-review/` and enabled only for development and `npm run build:help-preview` / `npm run preview:help`. The screenshots contain employee or test-workspace information: redact and approve them before switching the `#barid-review-assets` alias in `vite.config.js` to the illustrated asset module for production. The preview is not access control; keep it private. Send ME/U legal drafts remain review-only; public guidance and FAQs are available in all builds.

Content lives in `src/data/baridDocuments.json`, `src/data/baridHelp.js`, `public/assets/barid-user-guide.txt`; the page is `src/pages/BaridHelp.jsx`. The uploaded ticketing application source was used to cross-check routes and mail behavior; no ticketing backend files, environment credentials or repository history were copied into AGS. Links to the product and application come from the supplied manual. SMTP is the provider in the supplied source; actual delivery and live deployment are not verified. The chapter text was compared with the original document and original manual bytes verified. JSX was syntax-transpiled for isolated browser testing; the normal Vite build, actual downloads and full browser regression require verification in your environment.

## Deploy both Help Centers

After generating and committing the new lockfile, use `npm ci && npm run build` and publish `dist` on Vercel, Render Static Site and Netlify. If the repository contains the AGS folder, select AGS as the root/base directory. For a Render Web Service, use your existing working static-server start command. Do not use `build:help-preview` for public hosting. No new environment variables are required for either Help Center. Keep existing EmailJS settings unchanged. Verify both cards at `/#/services` and routes `/#/services/sendme-help` and `/#/services/barid-help`.

Visibility fix verification: isolated Chromium checks with simulated production and development environment values passed both Services cards, both Help Center routes, all 23 Send ME/U topic routes, 43 Barid-IN directory entries, 40 + 15 FAQs, search, mobile navigation, and mode-specific original-download visibility. This was not a Vite production build; run the standard build on your host.
