# Data Model: Pahari Natural Shilajeet Landing Page

**Feature**: 001-shilajeet-landing-page | **Date**: 2026-12-21 | **Phase**: 1
No backend or persistence exists (GitHub Pages static). "Entities" are in-page
data structures held in `script.js → CONFIG` and DOM state, defined here so the
implementation and the message contract stay consistent.

## Entities

### WhatsAppConfig (in `CONFIG.whatsapp` — single source of truth)

| Field | Type | Rules |
|-------|------|-------|
| `number` | string | E.164 digits only, no `+`. Default placeholder `923001234567` (A-002). Must equal the number embedded in static `data-wa` hrefs (verified by delivery check) |
| `defaultMessage` | string | Used by direct CTAs (hero, nav, floating). Names brand + product |

### Package

| Field | Type | Rules |
|-------|------|-------|
| `id` | string | Stable slug (`jar-10g`, `jar-20g`, `jar-50g`, …) — value of the COD form `<select>` option and `data-package` on card buttons |
| `label` | string | Display name incl. size, e.g. "20g Jar" |
| `sizeGrams` | number | > 0 |
| `pricePkr` | number | Integer PKR; displayed with `Rs` prefix (A-001 — starter values until brand confirms) |
| `featured` | boolean | Exactly one package may be `true` (highlighted card + default form selection) |

Relationship: `Package 1 — * OrderFormSubmission.packageId` (form references a
package by `id`; invalid/unknown id ⇒ validation error).

### OrderFormSubmission (transient — never stored; composed into a WhatsApp message)

| Field | Type | Validation (spec FRs + research D4) |
|-------|------|--------------------------------------|
| `name` | string | Required, 2–60 chars, letters/spaces/`.`/`'`/`-` only |
| `phone` | string | Required, matches `^(?:\+92\|92\|0)?3\d{9}$` after trimming spaces/dashes |
| `city` | string | Required, 2–50 chars |
| `address` | string | Required, 5–200 chars |
| `packageId` | string | Required, MUST be a known `Package.id` |

State transitions: `idle → invalid (per-field errors) → valid → submitting
(message built) → opened (WhatsApp launched, form shows confirmation note)`.
No network failure state exists — WhatsApp launch is a navigation.

### FaqItem

| Field | Type | Rules |
|-------|------|-------|
| `question` | string | Required, unique on page |
| `answer` | string | HTML fragment, plain text + links only; no medical/disease claims (Principle IV) |

### LabReport (evidence, Principle IV)

| Field | Type | Rules |
|-------|------|-------|
| `imageSrc` | path | Brand-supplied certificate of analysis (A-003); placeholder must be visibly labeled until provided |
| `caption` | string | Test type/date as printed on the actual document — never embellished |
| `fallbackHref` | path | Direct link shown if image fails to load (spec edge case) |

### UI state (DOM, not data)

- `menuOpen`: nav mobile menu — `closed ↔ open` (toggle/Escape/link/outside-click)
- `openFaqId`: accordion — at most one panel open at a time (single-open policy)
- `modalOpen`: lab report dialog — `closed ↔ open` (button/Esc/backdrop)
- `selectedPackage`: mirrored into the COD form `<select>` on package-card click
- `reducedMotion`: read from `matchMedia('(prefers-reduced-motion: reduce)')`;
  when true all transitions/scolls use `behavior: 'auto'`

## Validation summary (mirrors `contracts/cod-order-form.md`)

- All 5 fields required — no optional fields
- Phone normalizes to `03XXXXXXXXX` display form; message preserves as entered
- Package must exist in `CONFIG.packages`
- Rejected input never opens WhatsApp; error message renders inline under field
