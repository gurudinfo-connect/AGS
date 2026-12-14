# AGS security update | December 2026

## Report finding and remediation
The uploaded Hostinger report lists esbuild 0.21.5, severity High, GHSA-gv7w-rqvm-qjhr, and recommends 0.28.1. The same report states the advisory was withdrawn: it was assigned to the wrong package and concerns Deno, not the normal npm/Node Vite build. See https://github.com/advisories/GHSA-gv7w-rqvm-qjhr. The supplied project nevertheless used obsolete Vite 5.4.21 with esbuild 0.21.5 in its lockfile. This release pins Vite 8.4.2 and @vitejs/plugin-react 6.3.1 (Vite 8 uses Rolldown and Oxc instead of the old esbuild/Rollup toolchain). React/React DOM 18.3.1 and EmailJS 5.0.3 are retained and pinned to minimize application changes. The dependency check rejects esbuild below 0.28.1 if present. No vulnerable version is deliberately overridden to silence a scanner. No audit is suppressed.

## First setup (Windows PowerShell)
Use Node 22 LTS, version 22.12.0 or newer. Extract the source ZIP into a clean directory. Copy your own existing .env into the project root, or copy .env.example and configure the existing EmailJS values. VITE_ values are public build inputs, never passwords or private API keys. The uploaded .env, .git, old lockfile, Windows node_modules, and stale dist were intentionally excluded. Keep private review documents out of publicly accessible source repositories.

```powershell
node -v
npm install --registry=https://registry.npmjs.org
npm run security:check
npm run build
npm run preview
```

The first npm install creates a real package-lock.json with registry integrity metadata. Commit that generated lockfile with package.json. Do NOT restore the old lockfile. When updating an existing checkout, remove the old node_modules, package-lock.json and dist before first install (these are generated files; do not delete .env or source). Subsequent clean deployments use `npm ci` then `npm run build`. The default build runs the full npm audit and stops if the registry is unavailable, the audit reports any findings, or an old esbuild remains. It checks the output for review files, source files, both product routes and logos. A failing audit requires investigation and a verified upgrade; do not bypass it with audit-level changes or blindly run npm audit fix --force.

## Hostinger deployment
Recommended: static hosting. In the local preview, check the Services page, both Help Centers, document directories, search, FAQs and mobile navigation. Submit a test application with a non-sensitive test file and confirm EmailJS notifications, including CAPTCHA if configured. Then back up the current public_html, replace the old site files with ONLY the contents of the new dist directory (including hidden .htaccess), and enable SSL / Force HTTPS in hPanel. Do not upload node_modules, .env, .git, package files, src or dist-help-preview. Do not leave previous source ZIPs, old build files or backups in public_html. This static website needs no Node server or start command. If using Hostinger's managed frontend build instead, use npm ci after committing the new lockfile, build command npm run build, output dist. Configure VITE_ variables before building. Do not publicly expose Vite dev or preview servers.

The included Apache/LiteSpeed .htaccess sets CSP, nosniff, frame protection, referrer policy and permissions policy. Existing inline styles and EmailJS/optional reCAPTCHA endpoints are allowed; browser scripts are restricted to self and reCAPTCHA. Confirm the headers are honored on the live host and check the browser console for CSP violations, especially when CAPTCHA is enabled. Managed static hosting that does not honor .htaccess needs equivalent platform header settings. Enable EmailJS allowed origins, provider-side rate controls and CAPTCHA where appropriate; client-side validation is not a security boundary. Verify that the source repository is private or that original review assets are otherwise protected. Do not publish the review build: noindex is not access control.

## Verification / limitations
The original archive was inspected; package.json and the old lockfile confirmed the dependency versions. Source and security-script checks were performed without installing the new packages. The npm registry could not be reached in the editing environment, so a new registry-generated lockfile, actual Vite 8 production build, npm audit report and live Hostinger rescan were not obtainable. A successful audit means zero known npm dependency findings at that time, not zero possible security vulnerabilities in the website or hosting stack. No live scan result is claimed. Run the commands above, then rescan Hostinger and verify actual site behavior. The original source design and both Help Center datasets are retained; the public/private content separation is unchanged.

### Checks completed in this environment
- Parsed all 55 JavaScript/JSX/MJS source and script files successfully; Node syntax checks passed for the new security scripts.
- Dependency guard tested with synthetic lockfiles: clean version graph accepted, esbuild 0.21.5 rejected, 0.28.1 accepted. These are guard unit tests, not a real registry install.
- Audit gate tested with synthetic zero, nonzero and error responses; failure paths rejected. No real audit result is implied.
- Public build checker passed against the old production output supplied in the input ZIP (with the new header file added as a test fixture); it rejected an injected Word file. This is not a fresh Vite 8 build.
- 159 existing source/asset files remain byte-identical; four original source files received targeted edits (malformed route handling, resume size guard). Both Help Center links and all 43 Barid-IN and 23 Send ME/U source document records remain present.

## Follow-up: both Hostinger findings (14 December 2026)

The new report lists esbuild 0.21.5 (GHSA-gv7w-rqvm-qjhr, withdrawn) and Vite 5.4.21 (CVE-2026-112942, fixed launch-editor 2.14.2). This source pins Vite 8.4.2 and its React plugin 6.3.1. The dependency gate now rejects old Vite and launch-editor copies in addition to old esbuild. It does not suppress npm advisories. No regenerated lockfile is supplied because the package registry was unreachable during preparation.

For a clean release, extract this source into a NEW folder, copy your own EmailJS `.env` locally, use Node 22.12+ and run `npm install --registry=https://registry.npmjs.org`, then `npm run release:hostinger`. That command runs a live full npm audit, builds, checks public output for private files, and stages only the static output in `hostinger-upload/`. Do not proceed if any step fails. Commit the newly generated lockfile if deploying from Git; use `npm ci` on subsequent builds. Do not commit `.env`.

For conventional Hostinger static hosting, back up the existing site and upload only the contents of `hostinger-upload/` (including hidden `.htaccess`) to the correct domain's `public_html`. If using Hostinger managed Node.js deployment, use the new source, lockfile and a clean deployment instead; select Vite, Node 22, build `npm run build`, output `dist`. The managed dashboard can still list findings from old deployments, so check the active deployment and request a rescan. Do not manually delete managed hosting system files. Test both help centers, Careers submission, and HTTP security headers on the deployed HTTPS domain. A successful package audit is not a guarantee against every vulnerability.
