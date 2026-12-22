# Implementation Plan: Pahari Natural Shilajeet Landing Page

**Branch**: `001-shilajeet-landing-page` | **Date**: 2026-12-21 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-shilajeet-landing-page/spec.md`

## Summary

Build a static, single-page e-commerce landing site for "Pahari Natural Shilajeet"
as three files (`index.html`, `style.css`, `script.js`) deployable to GitHub Pages
with no backend. The page delivers trust-driven product marketing (hero, benefits,
purity/lab report, packages, how-to-use, FAQ, COD order form) and converts via
pre-filled WhatsApp deep links (`wa.me/923001234567`) — both direct CTA links and
a validated COD form that composes an order message client-side.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript ES2020+ (no build step, no transpile)
**Primary Dependencies**: Tailwind CSS via Play CDN (v3), FontAwesome 6 via cdnjs,
Google Fonts (Playfair Display + Inter, `display=swap`)
**Storage**: N/A — static hosting only; no server, database, or persistence
**Testing**: Manual/automated browser verification + Lighthouse (mobile),
checklist-driven acceptance against spec FRs (no test framework — static site)
**Target Platform**: GitHub Pages (static), modern browsers (last 2 versions of
Chrome/Firefox/Safari/Edge + iOS Safari / Chrome Android), mobile-first 320px→1440px+
**Project Type**: single/web — static three-file layout at repository root
**Performance Goals**: Lighthouse mobile performance ≥ 90, LCP < 2.5s on 4G,
total transfer weight < 500KB (gzip, excluding optional media)
**Constraints**: Constitution v1.0.0 budgets and principles; WhatsApp-only
conversion (no cart/checkout backend); placeholder number 923001234567 must be
replaceable from one configuration point
**Scale/Scope**: 1 page, ~10 sections, 3 source files, 4 packages, 1 COD form

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Constitution: `.specify/memory/constitution.md` v1.0.0 (ratified 2026-12-21)

| # | Principle / Constraint | Status | How the design complies |
|---|------------------------|--------|--------------------------|
| 1 | I. Mobile-First & Fully Responsive | ✅ PASS | 320px base layout, stacking sections, 44px tap targets, no horizontal scroll; verified in Quality Gate 1 |
| 2 | II. Semantic HTML5 & Accessible Markup | ✅ PASS | `header/nav/main/section/footer`, single `h1`, alt text, WCAG AA gold-on-charcoal contrast, keyboard pass (Quality Gate 4) |
| 3 | III. Performance Budget | ✅ PASS | Static 3 files; external resources limited to the three user-specified CDNs (Tailwind Play CDN = the one script allowed; FontAwesome + Google Fonts are CSS/font assets from stable CDNs with `display=swap`); images lazy-loaded/compressed; LCP < 2.5s |
| 4 | IV. Trust & Honest Claims | ✅ PASS | Lab report modal shows only brand-supplied evidence (A-003); no medical/disease claims; genuine-review policy; COD/free-delivery claims per A-004 |
| 5 | V. Frictionless WhatsApp Ordering (NON-NEGOTIABLE) | ✅ PASS | Every CTA is a plain `wa.me` `href` (works without JS); ≤ 2 taps incl. floating button; number + message template centralized in `script.js` `CONFIG` with plain-`href` fallback documented in research.md D3 |
| 6 | VI. Earthy Luxury Design Consistency | ✅ PASS | Palette locked to deep charcoal / warm gold / dark amber via one Tailwind theme extension; `prefers-reduced-motion` disables non-essential animation |
| — | Technical Constraints (static stack) | ✅ PASS | HTML5 + Tailwind CDN + vanilla JS only; configurable values in one `CONFIG` object; progressive enhancement (FR-013) |
| — | Quality Gates & Review (6 gates) | ✅ PASS | All 6 gates scheduled in tasks.md final phase; violations would require Complexity Tracking — **none required** |

**Gate result: PASS (pre-design).** No violations → Complexity Tracking not needed.

## Project Structure

### Documentation (this feature)

```text
specs/001-shilajeet-landing-page/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (WhatsApp message + form contracts)
│   ├── whatsapp-message.md
│   └── cod-order-form.md
├── checklists/
│   └── requirements.md  # Spec quality checklist (complete)
└── tasks.md             # Phase 2 output (/sp.tasks — NOT created by /sp.plan)
```

### Source Code (repository root)

```text
index.html          # Semantic single page: nav, hero, benefits, purity/lab,
                    # packages, how-to-use, FAQ, COD form, footer
style.css           # Small hand-written layer: theme tokens, reduced-motion,
                    # accordion/modal transitions, print-safe rules
script.js           # CONFIG (WhatsApp number/prices), mobile menu, smooth
                    # scroll, FAQ accordion, lab modal, package→form pre-select,
                    # COD form validation + WhatsApp message builder
assets/             # Product images (compressed WebP), lab report image, logo
```

**Structure Decision**: Static three-file layout exactly as specified by the user;
`CONFIG` object at the top of `script.js` is the single source of truth for the
WhatsApp number, packages, and message templates (constitution Technical
Constraints). No `src/`, no build tooling — matches "single project" option with
web-app adjustments.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations — table intentionally empty.

## Post-Design Constitution Re-Check (after Phase 1)

Re-evaluated against the completed design artifacts (research.md, data-model.md,
contracts/, quickstart.md):

- **Principle V (NON-NEGOTIABLE)**: satisfied — `contracts/whatsapp-message.md`
  mandates plain `wa.me` `href`s (T1 fallback) with JS rewrite from
  `CONFIG.whatsapp` (single configuration point); ≤ 2 taps via floating button;
  delivery check task verifies static hrefs match `CONFIG`.
- **Principle III (Performance)**: FontAwesome/Google Fonts confirmed as
  stylesheet/font **assets** from stable CDNs (constitution asset rule), not
  scripts — the "external scripts limited to Tailwind CDN" rule holds; research
  D6 records inline-SVG fallback if the weight budget fails Quality Gate 2.
- **Principle IV (Trust)**: lab modal is contract-bound to brand-supplied COA
  only (A-003), caption never embellished; FAQ answers constrained to
  non-medical claims (data-model.md).
- **Quality Gates**: all 6 gates mapped to quickstart.md checklist + final tasks
  phase; D11 defines the verification method.

**Gate result: PASS (post-design).** No violations → Complexity Tracking remains
empty.
