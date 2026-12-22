# Sévant Digital — Launch checklist

## Company information
- [ ] Confirm the official legal entity name and legal form.
- [ ] Supply the registered business address and authorised legal representative(s).
- [ ] Confirm company registration and VAT details, where applicable.
- [ ] Confirm the official company email, telephone number and final website domain.
- [ ] Copy the original approved logo from the project Library into `public/assets/brand/logo.png`; it is not yet integrated into the repository. Add only approved project imagery.
- [ ] Confirm the preferred public contact route and response ownership.

## Contact delivery and security
- [ ] Create and verify a transactional email provider account (the Worker currently supports Resend).
- [ ] Configure Worker secrets: RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.
- [ ] Verify the sender domain with the email provider.
- [ ] Configure Cloudflare edge rate limiting for POST /api/contact; the in-isolate guard is best-effort only.
- [ ] Perform end-to-end delivery tests and confirm SPF, DKIM and DMARC.
- [ ] Review spam protection and retention procedures before enabling the form publicly.

## Legal and privacy
- [ ] Have German/EU counsel review Impressum, privacy and cookie information.
- [ ] Complete controller identity, legal basis, retention, recipients, rights and contact information.
- [ ] Confirm the privacy wording and retention policy for enquiries.
- [ ] Review whether any additional cookies or third-party services are introduced.

## SEO and brand
- [ ] Approve the final domain and set PUBLIC_SITE_URL.
- [ ] Review all English and German copy, including legal pages.
- [ ] Supply and approve Open Graph/social sharing artwork.
- [ ] Confirm structured data and metadata against the final legal entity.
- [ ] Set PUBLIC_INDEXABLE=true only for the approved production build.
- [ ] Confirm sitemap and robots.txt on the final domain.

## Dependency security
- [ ] Review the current `npm audit` report attached to the latest verification run.
- [x] Keep dependency installation reproducible with `npm ci`; the permanent verification workflow is read-only and dependency remediation is separate.
- [x] Upgrade Astro to 7.5.3 and Wrangler to 4.176.2; pin patched `css-what` 8.1.0 and `semver` 7.8.6 through reviewed overrides.
- [x] Confirm `npm audit --audit-level=moderate` reports zero vulnerabilities after the lockfile refresh (2026-12-22).

## Quality assurance and release
- [ ] Run npm ci, npm run check, npm run build and npm run test:e2e.
- [ ] Test all routes and form delivery on the Cloudflare Preview.
- [ ] Test responsive layouts on real iPhone Safari and desktop browsers.
- [ ] Review accessibility, keyboard navigation and reduced-motion behaviour.
- [ ] Run Lighthouse on the final preview; record actual scores.
- [ ] Review the draft pull request and approve changes.
- [ ] Merge only after explicit approval.
- [ ] Enable production Workers Builds only after approval.
- [ ] Verify the production deployment, domain, headers, redirects and enquiry delivery.

## Current limitations
- The contact Worker returns a clear 503 until the email provider variables are configured.
- The in-memory rate limiter and duplicate guard are best-effort protections; configure Cloudflare edge rate limiting before launch.
- No production deployment, DNS change, Cloudflare account change or legal approval has been performed.
- No fabricated company address, telephone number, email address, registration number, VAT number, client metric or testimonial has been added.
