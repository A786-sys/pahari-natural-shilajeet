# PAHARI NATURAL SHILAJEET — Development Guidelines

Static, dependency-free storefront for a Himalayan shilajit resin brand.
No build step, no framework, no backend. Deployed as static files on Vercel.

## Active Technologies

- Semantic HTML5, hand-written CSS (custom properties, `:has()`), vanilla JavaScript (ES5-compatible IIFE modules, no transpile)
- Self-hosted fonts (`assets/fonts/`): Fraunces + Manrope, `font-display: swap`
- `localStorage` for the bag and local order history; WhatsApp deep links for order confirmation
- No CDN dependencies, no analytics, no third-party scripts

## Project Structure

```text
index.html            # Home: hero, trust strip, collection, story, benefits, purity,
                      # ritual, reviews, FAQ accordion, CTA band
shop.html             # Full catalogue with sorting
product.html          # Product detail (?id=shilajeet-10g|20g|50g); static fallback for missing/known ids
checkout.html         # Bag review, delivery form, COD / EasyPaisa, WhatsApp hand-off
order-success.html    # Post-order summary (?id=PN-...), reopen WhatsApp, copy order message
policies.html         # Delivery, payment, replacement guarantee, privacy, contact, image credits
css/base.css          # Tokens, reset, typography, buttons, header/nav, cart drawer, search, dialogs, footer
css/home.css          # Home sections + shared product grid/card styles
css/pages.css         # Shop, product, checkout, success, policies
js/store.js           # Products, prices, config, bag + order persistence, WhatsApp helpers (window.PahariStore)
js/main.js            # Shared UI: mobile menu, cart drawer, search, quality dialog, FAQ, toast, reveal (window.PahariUI)
js/pages.js           # Shop sort, product renderer, gallery, related cards, order-success renderer
js/checkout.js        # Checkout validation, payment toggle, order creation, WhatsApp redirect
assets/               # Fonts, optimised WebP images, logo/favicon, OG cover
```

### Conventions

- Prices in PKR: 10 g = 1,499 · 20 g = 2,499 · 50 g = 5,999. Free Cash on Delivery across Pakistan; manual EasyPaisa 0341 0105923 (Anwar Ali).
- Guarantee wording is always "7-Day Purity Guarantee — Free Replacement" (replacement only; never "money-back").
- Visible copy is English only. Contact/order controls must work without JavaScript: static product cards, add-to-bag links point to `wa.me/923172747757`, FAQ answers are visible, and `<noscript>` links cover checkout/product.
- An early inline `document.documentElement.classList.add("js")` in each `<head>` gates JS-only UI (reveal animations, closed FAQ panels, header controls).
- All dynamic HTML is escaped through `PahariStore.escapeHtml`; no user input is written unescaped.
- Reduced motion is honoured globally; interactive touch targets are at least 44 px; layout must not scroll horizontally at 320 px.

## Commands

```powershell
# Local preview (any static server; no build step)
python -m http.server 4173 --bind 127.0.0.1   # then open http://127.0.0.1:4173/
```

## Recent Changes

- Rebuilt the original one-page banner site as a six-page static storefront (home, shop, product, checkout, order-success, policies) with self-hosted fonts, bag drawer, search, product gallery, COD + EasyPaisa checkout, and WhatsApp hand-off.
- Removed the legacy Tailwind/FontAwesome CDN build (`style.css`, `script.js`, `banner-*.png`).
