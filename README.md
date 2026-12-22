# Sévant Digital

Production website for Sévant Digital, a Berlin-based marketing-first digital agency.

## Development
- Node.js 24.22.1 (see `.node-version`)
- `npm ci`
- `npm run dev`
- `npm run check`
- `npm run build`
- `npm run test:e2e`

## Architecture
Astro static output served by a Cloudflare Worker. The Worker handles the contact API and delegates page requests to static assets. See `docs/ARCHITECTURE.md` and `docs/CLOUDFLARE.md`.

## Contact delivery
Set Worker secrets `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` before accepting enquiries. Until configured, the API explicitly returns 503 and the form does not pretend to have sent anything.

## Launch
See [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md). Legal details, official contact information, original logo, email credentials, edge rate limiting and final domain approval remain required.

The original eleven-concept proposal gallery is preserved at `/internal/proposals/`; it is not linked from public navigation.
