# Sévant Digital website architecture

The production website is implemented as a pre-rendered Astro site with a small Cloudflare Worker for the contact endpoint. The original eleven-concept proposal gallery remains available at /internal/proposals/ and the previous Concept 01 routes are preserved for review. The public navigation does not link to proposal routes.

- `src/data/production.ts`: central service, project, leadership and process content in English and German.
- `src/layouts/SiteLayout.astro`: public header, navigation, language switching, SEO metadata, footer and cookie preference dialog.
- `src/pages/index.astro`: production homepage.
- `src/pages/[...path].astro`: pre-rendered service, case-study, company, contact and legal routes in both languages.
- `src/worker.ts`: Cloudflare Worker contact API; sends through Resend when configured and returns an explicit 503 while credentials are missing.
- `src/styles/site.css`: responsive visual system and accessible interaction styles.
- `src/pages/internal/proposals/index.astro`: internal design gallery entry point.

The logo is still a typographic wordmark because the approved original logo asset was not supplied. Client case studies use typographic visual panels rather than fabricated project screenshots. No performance statistics, testimonials or unverified client outcomes are presented.

The contact API validates required fields, enforces input length limits, checks a honeypot, uses a best-effort in-memory per-IP throttle and rejects recent duplicate messages. The in-memory protections are not a substitute for Cloudflare edge rate limiting; configure an edge rule before production. Email delivery requires the Resend secrets listed in `LAUNCH_CHECKLIST.md`.

The legal pages are clearly identified as drafts and must be completed and reviewed before launch. The production indexability flag is build-time configurable; keep it false on previews and enable only for the approved final domain.
