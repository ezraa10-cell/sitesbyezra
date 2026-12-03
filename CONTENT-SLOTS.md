# CONTENT-SLOTS: things only Ezra can supply (nothing here is invented)

Each slot is a component in `build.py` (`slot_hs2` … `slot_hs7`, `SLOTS` dict). While a slot is empty it
renders **nothing**: no DOM, no heading, no nav link, no JSON-LD. Fill the value in `SLOTS`, rebuild, deploy.

| Slot | What it is | What I need from Ezra | Size / format |
|---|---|---|---|
| HS-2 | "Live client site" 4th row in Work | Client site URL, business name + type, **written permission** to show it, one approved quote line | Phone screenshot 390×844 @2x WebP ≤ 60 KB (I can capture it from the URL) |
| HS-3 | Client reviews band | Exact quote (verbatim) + name + business + city, with the business's OK. Show only when ≥ 1 real review | Text |
| HS-4 | Guarantee line under the pricing button | The exact policy wording, only if one really exists | One sentence |
| HS-5 | About / "You deal with me" section (photo + 2–3 sentences in Ezra's voice) | Photo and his words. A text-only interim ("Sites by Ezra is run by Ezra Anderson-Wyche LLC, Phoenix, AZ. When you write, I answer.") needs his approval first | Founder photo ≥ 1200×1500 JPG, natural light, no stock |
| HS-6 | Client logos strip | Real client logos with permission | SVG/PNG, ≤ 5 logos |
| HS-7 | Real stats (sites built, average response time) | True numbers only. Never "0 clients" | Text |

Other things pending Ezra's OK (not in this repo): Stripe Checkout branding (logo, brand colour, business name,
description, hide address/phone, payment methods), success URL, and whether to deactivate the second Payment Link.
That second link is intentionally never referenced on this site.
