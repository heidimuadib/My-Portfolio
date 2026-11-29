# Paul Benjie Bongaos — Portfolio

Clean editorial redesign built for approachability, generous whitespace, high-contrast typography, grounded operational copy, and live interactive product demonstrations. Uses the existing React 19 / TypeScript / Vite application, React Router shareable work URLs, self-hosted variable fonts, and safe theme persistence.

## Run

```powershell
cd C:\Portfolio-work\paul-portfolio-v3
npm install
npm run dev
```

Open http://localhost:5190. Build with `npm run build`; serve the production output with `npm run preview` at http://localhost:5191. The build runs TypeScript checking and prerenders the home page plus thirteen shareable work URLs. Publish `dist` with the provided nginx SPA fallback or equivalent static hosting configuration.

## Architecture & Design System

- `src/styles/tokens.css`: Zero-green, 94%-neutral editorial palette — warm alabaster paper (`#faf9f6`), crisp white surfaces (`#ffffff`), soft warm stone bands (`#f2f0eb`), deep carbon ink (`#171615`), and a single blueprint-cobalt accent (`#1b47c8`) with a dedicated evening dark grade (`#111110`).
- `src/styles/portfolio-base.css`: Self-hosted `Newsreader` (editorial display serif), `Geist` (UI and body sans), and `IBM Plex Mono` (system telemetry and tabular identifiers), strict `>= 13px` type scale, instant focus rings, and `prefers-reduced-motion` support.
- `src/features/portfolio/SystemDemos.tsx`: Interactive product demonstration workbench allowing visitors to test three shipped workflow patterns in-browser — urgent lead triage & Slack/SMS dispatch, supplier catalog & shipping reconciliation with review gates, and offline-first `IndexedDB` to `Supabase Storage` (`RLS`) mobile capture.
- `src/features/portfolio/ProjectVisual.tsx`: Clean browser frames for verified project screenshots (`GSY Pharma`, `Property Search & Skip Trace Automation`) and domain-specific HTML UI fragments for each of the remaining operational builds.
- `src/features/portfolio/Portfolio.tsx` & `src/features/portfolio/portfolio.css`: Centered 12-column editorial layout (`max-width: 1220px`) with equal left/right edges, fixed opaque masthead, filterable selected-work grid where every row fills 12 columns cleanly, and an accessible modal case-study reader.
- `src/content/portfolio.ts` & `src/content/verified-projects.json`: Verified profile details, services, grouped toolkit, operating principles, and thirteen project entries.
- `src/app/prerender.tsx`, `vite.config.ts`: Static HTML prerendering and verified public-asset allowlist.
- `index.html`, `deploy/headers.conf`: Pre-paint theme initialization and matching `sha256` CSP script hash (`npm run csp:check`).

## Content Provenance & Omissions

- Retained all thirteen verified projects and four deep case studies (`Supplier Catalog & Shipping System`, `Multi-Business Operations Platform`, `Mobile Product Capture & Cloud Sync`, and `Public Records & Lead Intelligence Pipeline`) alongside `WealthTrack`, `GSY Pharma` (labeled **Academic thesis project**), `Apex Premium Roofing`, `Waterworks Management` (**Client work**, 6,000+ consumers), `Sparky Electrical`, `Emergency Plumber AU`, `Portfolio Contact Flow` (**Personal build**), `HR Management System`, and `Property Search & Skip Trace Automation`.
- Metrics and counts appear only where documented or supplied; no synthetic testimonials, unverified client logos, or invented ROI percentages are used.
- Set `profile.url` in `src/content/portfolio.ts` once the canonical production domain is confirmed to enable `sitemap.xml` output.
- Contact actions use verified `mailto:` and `tel:` links directly.

## Contact delivery

Run `node deploy/contact-server.mjs` with the existing n8n production webhook URL supplied as the server-only `N8N_WEBHOOK_URL` environment variable. In production, run the handler as a supervised service on the same host as nginx. The included nginx configuration proxies `/api/contact` and applies a per-IP rate limit. Vite dev and preview proxy the same route to port 5192. Use a local mock webhook during development. Keep the webhook URL out of client code and version control.

## Validation

- `npm run lint`: ESLint static checks across TypeScript and React hooks.
- `npm run csp:check`: Verifies `index.html` inline theme script hash matches `deploy/headers.conf`.
- `npm run build` & `node scripts/check-production.mjs`: Verifies TypeScript build, CSS inlining, 14 prerendered routes, route-specific metadata, and public-asset allowlist.
- `node scripts/check-portfolio.mjs`: Runs Playwright across viewports from `320px` to `1920px`, testing all 13 project dialogs, keyboard focus trapping, scroll restoration, category filters, light/dark persistence, system theme sync, mobile navigation drawer, image decoding, anchors, and 404 fallback.
