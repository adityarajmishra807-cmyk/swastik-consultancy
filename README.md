# Swastik Consultancy — website

Marketing and enquiry website for Swastik Consultancy, an independent consultancy that guides schools on CBSE affiliation-related processes. Built to the *Swastik Consultancy Website PRD v1.0 (19 December 2026)*.

**Before launch, work through [`LAUNCH_CHECKLIST.md`](./LAUNCH_CHECKLIST.md).** Several business details are still unverified.

## Stack

- Next.js 16 (App Router, Cache Components) + TypeScript
- Tailwind CSS v4, with design tokens in `app/globals.css`
- Self-hosted fonts: Manrope (UI and body) and Source Serif 4 (headings), both under the SIL Open Font License
- No database, CMS or UI library. Content is typed TypeScript in `content/`.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional for local dev
npm run dev                  # http://localhost:3000
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (type-checks) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check (run `npx next typegen` first on a fresh clone) |

## Routes

| Route | Page |
| --- | --- |
| `/` | Home: hero with situation selector, audiences, six services, approach, how it works, FAQ preview, enquiry form |
| `/about` | About: introduction, approach, areas of support, what we don't do |
| `/services` | Services overview + "which service fits" table |
| `/services/new-affiliation` | New CBSE Affiliation |
| `/services/extension` | CBSE Extension of Affiliation |
| `/services/section-increase-upgradation` | Section Increase & Upgradation |
| `/services/society-trust-change` | Society / Trust Change |
| `/services/inspection-preparation` | Inspection Preparation |
| `/services/board-transition` | UP Board to CBSE transition |
| `/resources` | Official CBSE source links, full FAQ, articles marked *Forthcoming* |
| `/contact` | Enquiry form (accepts `?service=<slug>` to preselect) + contact channels |
| `/privacy-policy` | Privacy Policy (draft for client approval) |
| `/api/enquiry` | POST-only form handler |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/opengraph-image.png`, icons | SEO and metadata |

Unknown URLs, including unknown service slugs, return a real HTTP 404 with a branded page (`proxy.ts` handles service slugs).

## Project structure

```
app/            routes, layout, metadata routes, API route, fonts, icons
components/     header, footer, buttons, sections, enquiry form, analytics
content/        services.ts (all six service pages), general.ts (FAQs, official links)
lib/            site.ts (ALL business details), enquiry.ts (shared validation),
                delivery.ts (webhook / email), rate-limit.ts, contact-links.ts, seo.ts
public/brand/   logo files (original kept unchanged + display variants)
proxy.ts        404 for unknown service slugs
```

### Editing business details

Everything client-specific is in **`lib/site.ts`**: phone, WhatsApp, email, address, hours, social links, structured-data and privacy-approval flags. Items marked `TODO(client)` are unverified. Optional fields left as `null` are hidden from the site.

### Editing copy

- Service pages: `content/services.ts`. Each service has the same structure, so a page is a data change, not a code change.
- General FAQs and official links: `content/general.ts`
- Page-specific copy: the relevant `app/**/page.tsx`

## Enquiry form

Validation rules live in `lib/enquiry.ts` and run in the browser **and** on the server. Spam protection uses a honeypot field, a minimum fill-time check, and a best-effort per-IP rate limit (5 per 10 minutes per instance).

Delivery (`lib/delivery.ts`) uses whichever of these is configured:

1. **Webhook:** `LEAD_WEBHOOK_URL` (+ optional `LEAD_WEBHOOK_SECRET`, sent as `X-Webhook-Secret`). Receives JSON like:
   ```json
   { "type": "school_enquiry", "name": "…", "schoolName": "…", "mobile": "+919876543210", "email": null,
     "city": "…", "state": "…", "board": "up-board", "boardLabel": "UP Board", "service": "board-transition",
     "serviceLabel": "Board Transition", "message": "…", "sourcePage": "/services/board-transition",
     "submittedAt": "2026-12-19T13:23:26.240Z", "site": "https://…" }
   ```
2. **Email via Resend:** `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`

If neither is configured, the API responds `503 not_configured`. The form then shows a clear "your enquiry has not been sent" message with call and WhatsApp buttons, and a notice above the form explains that online enquiries are being set up. **No successful submission is ever simulated.**

> The notice above the form is rendered at build time, so redeploy after setting the delivery variables (Vercel does this automatically when you change environment variables and redeploy).

## SEO

- Unique title, description, canonical URL and Open Graph tags on every page; one H1 per page
- `sitemap.xml` and `robots.txt` are generated from `NEXT_PUBLIC_SITE_URL`
- **Indexing is blocked** (`noindex` + `Disallow: /`) until `NEXT_PUBLIC_SITE_URL` is set to a real domain, so a preview deployment cannot be indexed by accident
- Breadcrumb structured data on inner pages. Organisation (ProfessionalService) JSON-LD is emitted only when `structuredDataApproved`, `phoneVerified` and `address` are all set in `lib/site.ts`.

## Deployment (Vercel)

1. Import the repository into Vercel (framework preset: Next.js).
2. Set the environment variables from `.env.example`.
3. Deploy, connect the approved domain, confirm HTTPS, then submit `https://<domain>/sitemap.xml` in Google Search Console.

Security headers (HSTS, nosniff, frame options, referrer and permissions policies) are set in `next.config.ts`.

## Brand assets

`public/brand/swastik-consultancy-logo-original.jpg` is the client-supplied logo, extracted byte-for-byte from the PRD and unchanged. Display variants were generated from it without recolouring:

- `swastik-consultancy-logo.png/.webp`: the same logo with the light-grey JPEG background made transparent
- `swastik-consultancy-mark.png/.webp`: the symbol only, used in the header next to the typeset name

The logo's blue mark is low-contrast on navy, so it is always placed on a white surface (see the footer). Replace these files if the client supplies an original vector or high-resolution logo.
