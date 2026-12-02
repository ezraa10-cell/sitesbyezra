# sitesbyezra.com

Static site on GitHub Pages (custom domain in `CNAME`). Hand-written HTML, one CSS file, one small JS file, self-hosted fonts. No framework, no third-party requests.

Built by Site Builder from the Website Critic brief (Dec 2, 2026). The generator lives on the build box (`/workspace/site-builder/sitesbyezra/build.py`); edit the CONFIG block there and rebuild, or edit the HTML here directly.

## CONFIG
| Token | Value |
|---|---|
| PAY_URL | https://buy.stripe.com/8x28wP88F5Nc3ga1yH7AI00 ($500 setup + $50/mo; $550 today) |
| PORTAL_URL | https://billing.stripe.com/p/login/8x28wP88F5Nc3ga1yH7AI00 |
| INTAKE_URL | not set yet → thank-you page shows the email fallback |
| CONTACT_EMAIL | ezraa10@gmail.com |
| LEGAL_NAME / ADDRESS | EZRA ANDERSON-WYCHE LLC / PO Box 15754, Phoenix, AZ 85060 |
| FOUNDER_PHOTO | not set → "E" monogram |

## Structure
- `/` homepage · `/thank-you/` (Stripe redirect target, noindex) · `/privacy/` · `/terms/` · `/refunds/` · `404.html`
- `/examples/barbershop|salon|nail-spa/` — fictional sample sites (noindex, labeled)
- `/assets/` — hashed CSS/JS, fonts, mockups (+ `mockups/src/`), OG image, `design-tokens.css`, `IMAGE-CREDITS.md`
- `copy.md` — every string, Variant A/B marked · `reports/` — Lighthouse JSON
- Email drafts and the testimonials template live in the build workspace (`/workspace/site-builder/sitesbyezra/internal/`), not on the published site.

## Checkout kill switch
If the Stripe link ever stops working, add `data-checkout="off"` to `<body>` on the homepage: all Get my site buttons hide and the pricing card shows an "email me for a direct link" note.

## Analytics
`window.sbeTrack(name, props)` records events into `window.sbeEvents` only (add `?sbedebug=1` to log them). No analytics provider is loaded. Set `window.sbeProvider = fn` to forward events later.

## Rollback
The pre-redesign site is tagged `pre-redesign-2026-12-02` and kept on branch `backup-pre-redesign-2026-12-02`.

## Changelog (audit finding → fix)
1. No way to buy (all CTAs mailto) → 6 "Get my site" CTAs (header, hero, pricing, guarantee, final, sticky) to the Stripe Payment Link with `client_reference_id`; mailto only as secondary links.
2. No proof of craft → 3 labeled fictional sample sites with device mockups.
3. Trust gaps → guarantee band, founder block, trust strip, privacy/terms/refunds pages, Manage billing link.
4. Price clarity → "$550 due today" next to every priced CTA, "What you pay and when" table.
5. Undefined scope → What you get / Not included lists.
6. Weak onboarding → new thank-you page with next steps, receipt help and billing link.
7. Template-y visuals → new token system (one violet accent, one radius, Instrument Serif + Plus Jakarta Sans), no blobs/blur/gradient text.
8. SEO/share gaps → canonical, OG/Twitter, JSON-LD (Organization, WebSite, Service, FAQPage), robots.txt, sitemap.xml, branded 404, favicon PNG + apple-touch-icon.
9. Thin FAQ → 10 questions, single-open accordion.
10. Mobile → menu button + panel under 900 px, sticky CTA bar under 720 px, 44 px+ tap targets.

## Recheck tweaks (Dec 2, 2026)
Applied the Website Critic re-audit change list: thank-you step 1 matches the email fallback; privacy no longer names Jotform; 44 px tap targets on sample ribbon/footer and in-body text links; tighter Studio Lumen hero crop; mobile menu backdrop and scroll lock; stronger how-it-works connector line; `twitter:image` on indexable pages; draft markdown files removed from the published tree and disallowed in robots.txt. The hero still says "Questions first? Email me" because Ezra has not confirmed the free-preview offer still stands.
