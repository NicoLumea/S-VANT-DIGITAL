# Cloudflare deployment

The site builds to static assets in `dist/`; the Worker handles only `POST /api/contact` and delegates all other requests to the static asset binding.

## Existing Worker
- Name: `s-vant-digital`
- Build: `npm ci && npm run build`
- Deploy command: `npx wrangler deploy`
- Static asset directory: `dist`
- Worker entry: `src/worker.ts`

## Required Worker configuration
Configure these as Cloudflare Worker secrets/variables, never in frontend code:
- `RESEND_API_KEY` (secret)
- `CONTACT_TO_EMAIL` (verified recipient)
- `CONTACT_FROM_EMAIL` (verified sender)

The API returns HTTP 503 until all three are present. Verify sender-domain authentication with the email provider before testing delivery. Add Cloudflare edge rate limiting for `POST /api/contact`; the Worker in-memory guard is best-effort only.

## Build-time public settings
- `PUBLIC_SITE_URL`: final approved canonical origin.
- `PUBLIC_INDEXABLE=false` for preview builds.
- Set `PUBLIC_INDEXABLE=true` only for an approved production build.

## Release safety
No production deployment, DNS update, account setting change or secret provisioning has been performed. Keep the existing production branch and Worker settings unchanged until the preview has been reviewed and the PR approved. Use the Cloudflare Git integration's Preview build for the feature branch when available.
