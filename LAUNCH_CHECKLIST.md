# Launch checklist: Swastik Consultancy website

Status as of 19 December 2026. Items in **A** need information or approval from Swastik Consultancy. The site is built so that each one is a configuration or content change, not a rebuild.

## A. Client inputs required before launch

### Blocking

| # | Item | Why it blocks launch | Where it goes |
|---|---|---|---|
| 1 | **Confirm 9935031236** is the correct business phone number, and that it uses WhatsApp | The PRD marks it provisional, and it is used in every call and WhatsApp link | `lib/site.ts` → `contact.phone`, set `phoneVerified: true`; set `whatsappEnabled: false` if it is not on WhatsApp |
| 2 | **Choose a lead-delivery method and supply credentials**: a webhook URL, *or* a Resend account with a verified sending domain, a recipient email and an API key | Without it the form honestly reports that enquiries are not active, so leads only arrive by phone or WhatsApp | Hosting environment variables (see `.env.example`) |
| 3 | **Approve the Privacy Policy** (legal review recommended), and decide the retention period | The PRD requires an approved policy before live lead capture | `app/privacy-policy/page.tsx`; then set `privacyPolicyApproved: true` in `lib/site.ts` |
| 4 | **Confirm the domain** (swastikconsultancy.in was suggested; ownership is unverified) | Canonical URLs, sitemap and indexing depend on it | `NEXT_PUBLIC_SITE_URL` |
| 5 | **Review and approve all CBSE-related and regulatory wording**: six service pages, FAQs, disclaimers, About page | PRD 8.3 and acceptance checklist | `content/services.ts`, `content/general.ts`, `app/about/page.tsx` |

### Needed for a complete site (shown or hidden automatically once supplied)

| # | Item | Current treatment |
|---|---|---|
| 6 | Business email address | Hidden. Add to `contact.email`. |
| 7 | Office address | Hidden. Add to `contact.address`. Needed for organisation structured data. |
| 8 | Office / call hours | Hidden. Add to `contact.hours`. |
| 9 | Social profile URLs | Hidden. Add to `social`. |
| 10 | Organisation background for the About page (history, founder, team names, roles, approved photos) | About page uses only PRD facts. No team section is shown. |
| 11 | Photography: client-provided or licensed school, campus, classroom, library and lab images | None used. The design relies on typography and the logo's sun-ray motif, so nothing unlicensed is on the site. |
| 12 | Approval of the header lockup (logo symbol + typeset "Swastik Consultancy"), or a horizontal logo file | The supplied logo reads "CONSULTANCY" only and is too tall for a header, so the symbol was cropped from it (not redrawn or recoloured). |
| 13 | Original logo file (vector or high-resolution PNG) | Logo was extracted from the PRD (930×744 JPEG). Fine on screen, but a vector would be crisper. |
| 14 | Whether the first consultation is free | The FAQ says fees are discussed before work begins. Confirm or edit. |
| 15 | Geographic scope (all of India, or specific states) | Copy makes no geographic claim beyond UP Board transitions. |
| 16 | Whether board transitions from boards other than UP Board are offered | The FAQ says the current focus is UP Board. Confirm. |
| 17 | Resources articles and a content owner | The articles section is marked *Forthcoming*. No updates or circulars were invented. |
| 18 | Analytics choice (optional) | Nothing loads. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` or `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, then update Privacy Policy section 7. |

### Deliberately not published until verified (PRD 8.2)

"1000+ Schools Associated", years of experience, success rates, school names, logos, testimonials, pricing and packages. None of these appear anywhere on the site.

## B. Go-live steps

1. Apply the A1–A5 inputs, then set environment variables and redeploy.
2. Submit one real test enquiry and confirm it arrives at the destination.
3. Tap the call and WhatsApp buttons on a phone and confirm they reach the business.
4. Connect the domain, confirm HTTPS, and check that `/robots.txt` allows crawling and lists the sitemap.
5. If the address is supplied and approved, set `structuredDataApproved: true`.
6. Submit `/sitemap.xml` to Google Search Console.

## C. PRD acceptance checklist (section 9.2)

| Requirement | Status |
|---|---|
| Logo displays crisply, no distortion or recolouring | ✅ Original preserved; variants keep proportions and colours. Header lockup awaits approval (A12). |
| English-only across navigation, forms, metadata and content | ✅ `lang="en-IN"` |
| All required pages and six service details complete and interconnected | ✅ 12 routes + 404. Related-service links, a services table, nav dropdown and footer links throughout. |
| No invented counts, credentials, testimonials, client logos or success claims | ✅ |
| Form validates required fields; working success and failure states | ✅ Tested: client and server validation, loading, success, not-configured, delivery-failure and rate-limit states. |
| Live submission reaches destination, or integration marked pending with working fallback | ⚠️ Webhook path tested end-to-end against a test endpoint. Production destination needs credentials (A2). Until then the pending state and phone/WhatsApp fallback are shown. |
| Phone and WhatsApp links use a client-verified number | ⚠️ Waiting on A1 |
| Privacy Policy approved and accessible before live lead capture | ⚠️ Draft published with a "pending review" notice (A3) |
| Mobile nav, keyboard nav and reduced-motion usable | ✅ Tested |
| Titles, descriptions, canonicals, sitemap and robots present | ✅ Indexing switches on when the domain is set (A4). |
| No broken links, console errors, placeholder copy or unlicensed imagery | ✅ All internal links return 200. No console errors. No placeholder text or stock imagery. |
| Client approved every factual, legal and CBSE-related statement | ⚠️ Waiting on A5 |

## D. QA performed

- `npm run lint`, `tsc --noEmit` and `npm run build`: all clean
- Every route checked at 1440px and 390px: one H1 per page, no horizontal overflow, no console errors, all inputs labelled, all images have alt text, and unique titles, descriptions and canonicals
- 33 scripted browser interaction tests, all passing: form validation and focus management, preserved values, the not-configured state with no fake success, real webhook success, delivery failure, service preselection (service pages and `?service=`), prefilled WhatsApp links, keyboard dropdown and Escape, mobile menu open/close/Escape/close-on-navigate, body scroll lock release, FAQ disclosure, reduced motion
- API: 415 on the wrong content type, 422 on invalid data, 503 when not configured, 200 on webhook success, 502 on webhook failure, silent discard of honeypot and too-fast submissions (verified that nothing was delivered), 429 after 5 submissions, 405 on GET
- Lighthouse, mobile home page with a production URL set: Performance 95, Accessibility 100, Best Practices 100, SEO 100. CLS 0.
- WCAG AA text contrast verified for all brand colour pairs
- Testing used Chromium only. Check Safari (iOS) and Firefox before launch, as the PRD's QA section requires.
