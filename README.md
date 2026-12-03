# sitesbyezra.com

Static site on GitHub Pages (custom domain in `CNAME`). One HTML page per route, one CSS file, one small JS file, self-hosted fonts. No framework, no third-party requests. Design system: "Studio Ink" (ink #0A1411, paper #F5F2EA, lime #D8FF45).

The generator lives on the build box (`/workspace/site-builder/sitesbyezra/build.py`); edit its CONFIG block there and rebuild.

| Token | Value |
|---|---|
| PAY_URL | https://buy.stripe.com/8x28wP88F5Nc3ga1yH7AI00 ($500 setup + $50/mo; $550 today) |
| PORTAL_URL | https://billing.stripe.com/p/login/8x28wP88F5Nc3ga1yH7AI00 |
| CONTACT_EMAIL | ezraa10@gmail.com |
| LEGAL_NAME / ADDRESS | EZRA ANDERSON-WYCHE LLC / PO Box 15754, Phoenix, AZ 85060 |

## Structure
- `/` homepage · `/thank-you/` (Stripe redirect target, noindex) · `/privacy/` · `/terms/` · `/refunds/` · `404.html`
- `/examples/barbershop|salon|nail-spa/`: fictional sample sites (noindex, labeled)
- `/assets/`: hashed CSS/JS, fonts, phone mockups, OG image, `IMAGE-CREDITS.md`
- `CONTENT-SLOTS.md`: content only Ezra can supply (reviews, client sites, founder photo, logos, stats, guarantee). Empty slots render nothing.
