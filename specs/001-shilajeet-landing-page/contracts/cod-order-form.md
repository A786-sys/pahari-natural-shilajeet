# Contract: COD Order Form

**Feature**: 001-shilajeet-landing-page | **Date**: 2026-12-21
Client-side contract only — no server receives this data (static GitHub Pages).

## Fields

| # | Name | Input | Required | Validation |
|---|------|-------|----------|------------|
| 1 | Full Name | `text`, autocomplete `name` | Yes | 2–60 chars; letters, spaces, `.`, `'`, `-` |
| 2 | Phone | `tel`, autocomplete `tel`, inputmode `numeric` | Yes | `^(?:\+92\|92\|0)?3\d{9}$` after stripping spaces/dashes; normalize display to `03XX XXXXXXX` |
| 3 | City | `text`, autocomplete `address-level2` | Yes | 2–50 chars |
| 4 | Full Address | `textarea`, autocomplete `street-address` | Yes | 5–200 chars |
| 5 | Package / Jar Size | `select` populated from `CONFIG.packages` | Yes | value MUST match a `Package.id`; pre-selected = featured package; overwritten by package-card `data-package` click |

## Behavior

1. **Submit (valid)**: build template T3 (`contracts/whatsapp-message.md`),
   open `wa.me` link in a new browsing context, show inline confirmation
   "Opening WhatsApp…", reset nothing (user may edit & resend).
2. **Submit (invalid)**: do not navigate; focus first invalid field; render
   inline error text under each invalid field (`aria-describedby`,
   `aria-invalid="true"`); error clears on next input.
3. **Package pre-select**: clicking a package card's button sets field 5 and
   scrolls smoothly (auto if reduced-motion) to this form, then focuses field 1.
4. **No JS**: form submits GET to the same page anchor; select still works;
   validation falls back to native HTML5 constraint validation (spec FR-013).

## States

`idle → invalid* → valid → opened (WhatsApp launched)` — no persistence, no
failure branch beyond "WhatsApp unavailable → show/copy number" fallback.
