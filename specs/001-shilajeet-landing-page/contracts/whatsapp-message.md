# Contract: WhatsApp Order Message Format

**Feature**: 001-shilajeet-landing-page | **Date**: 2026-12-21
No HTTP API exists (static site, constitution forbids backend). This document is
the behavioral contract for every WhatsApp deep link the page emits.

## Endpoint (external)

```
GET https://wa.me/<number>?text=<url-encoded message>
```

- `<number>`: `CONFIG.whatsapp.number` — placeholder `923001234567` (A-002)
- `<message>`: UTF-8 percent-encoded per `encodeURIComponent`
- Every order CTA MUST be an `<a href>` with this shape (works without JS)

## Message templates

### T1 — Direct CTA (nav "WhatsApp Order", hero "Order Now", floating button)

```
Assalam-o-Alaikum! I want to order Pahari Natural Shilajeet (pure Gilgit-Baltistan
& Himalayan shilajit resin). Please share details.
```

### T2 — Package card select (no form filled yet)

```
Assalam-o-Alaikum! I want to order Pahari Natural Shilajeet.
Package: <label> — Rs <pricePkr>
Please confirm availability and Cash on Delivery.
```

### T3 — COD order form submission (spec FR-008 / user input item 4)

```
Assalam-o-Alaikum! New COD order — Pahari Natural Shilajeet
--------------------------------
Name: <name>
Phone: <phone>
City: <city>
Address: <address>
Package: <label> (Rs <pricePkr>)
--------------------------------
Please confirm my order. Free Cash on Delivery.
```

## Rules

1. Field order in T3 is fixed: Name → Phone → City → Address → Package
   (user-input order, spec US1).
2. Raw user input is inserted **without** HTML (plain text); newline characters
   become `%0A` after encoding.
3. Unknown `packageId` ⇒ form validation error; message never emitted.
4. If WhatsApp cannot open (no app/unsupported device), the page shows the
   number `+92 300 1234567` with a copy-to-clipboard action (spec edge case).
5. Static HTML fallback hrefs MUST use T1 text; JS may rewrite `a[data-wa]`
   hrefs from `CONFIG` (research D3) — values must match.

## Acceptance

- 100% of CTAs (nav, hero, each package card, COD form, floating button) open
  WhatsApp with the correct template — spec SC-002.
