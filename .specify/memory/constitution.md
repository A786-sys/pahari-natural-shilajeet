<!--
  Sync Impact Report
  =================
  - Version change: template (unversioned) → 1.0.0 (initial ratification)
  - Modified principles: none previously defined; all 6 placeholder principles
    replaced with project-specific principles:
    1. `[PRINCIPLE_1_NAME]` → I. Mobile-First & Fully Responsive (NON-NEGOTIABLE)
    2. `[PRINCIPLE_2_NAME]` → II. Semantic HTML5 & Accessible Markup
    3. `[PRINCIPLE_3_NAME]` → III. Performance Budget (NON-NEGOTIABLE)
    4. `[PRINCIPLE_4_NAME]` → IV. Trust & Honest Claims
    5. `[PRINCIPLE_5_NAME]` → V. Frictionless WhatsApp Ordering (NON-NEGOTIABLE)
    6. `[PRINCIPLE_6_NAME]` → VI. Earthy Luxury Design Consistency
  - Added sections: `[SECTION_2_NAME]` → Technical Constraints;
    `[SECTION_3_NAME]` → Quality Gates & Review (both newly concretized)
  - Removed sections: none
  - Templates requiring updates:
    - .specify/templates/plan-template.md — ✅ verified (Constitution Check gate
      is generic and aligns with the new principles; no edit required)
    - .specify/templates/spec-template.md — ✅ verified (no mandatory sections
      added/removed by this constitution; no edit required)
    - .specify/templates/tasks-template.md — ✅ verified (task categories remain
      valid; quality-gate tasks are captured by existing Polish phase; no edit)
    - .specify/templates/commands/*.md — ✅ N/A (directory does not exist)
    - README.md / docs/quickstart.md — ✅ N/A (do not exist in this repo)
  - Follow-up TODOs: none; no placeholders intentionally deferred.
-->

# Pahari Shilajeet Constitution

## Core Principles

### I. Mobile-First & Fully Responsive (NON-NEGOTIABLE)

- Layouts MUST be designed for small screens first (320px base) and scale up
  through 375px, 768px, 1024px, and 1440px+ with zero horizontal scrolling.
- All interactive elements (CTAs, nav links, accordions) MUST have tap targets
  of at least 44×44px.
- The page MUST render correctly on the last two versions of Chrome, Firefox,
  Safari, and Edge, plus iOS Safari and Chrome for Android.
- Rationale: the majority of traffic for a direct-to-consumer wellness brand
  arrives from mobile/social channels; a broken mobile layout breaks the
  primary conversion path.

### II. Semantic HTML5 & Accessible Markup

- Every page MUST use semantic landmarks (`header`, `nav`, `main`, `section`,
  `footer`), exactly one `h1`, and a logical heading hierarchy.
- All images MUST have meaningful `alt` text; all buttons/links MUST have
  accessible names; the full page MUST be navigable by keyboard alone.
- Text/background color combinations MUST meet WCAG AA contrast (4.5:1),
  including warm gold on deep charcoal.
- Rationale: accessibility underpins trust, SEO, and the premium brand promise.

### III. Performance Budget (NON-NEGOTIABLE)

- The deliverable is a static page: HTML5 + Tailwind CSS via CDN + vanilla
  JavaScript only. Frameworks, build tooling, and backends are prohibited.
- Target budgets: Lighthouse mobile performance ≥ 90, LCP < 2.5s on a 4G
  connection, total page weight < 500KB excluding optional media.
- Images MUST be compressed (WebP/AVIF), sized to their display box, and
  lazy-loaded below the fold. No autoplay video, no unnecessary third-party
  scripts.
- Rationale: fast loading is an explicit product requirement and a direct
  ranking and conversion factor.

### IV. Trust & Honest Claims

- Every claim about purity, potency, altitude of origin, or lab testing MUST
  be substantiated and traceable to evidence (e.g., certificate of analysis,
  sourcing documentation); unsubstantiated claims MUST NOT ship.
- No disease-treatment or medical claims are permitted anywhere on the page;
  copy MUST stay within general wellness language.
- Reviews/testimonials MUST be genuine and attributable; pricing MUST be
  transparent with no hidden fees; brand contact identity (WhatsApp number,
  business name) MUST be visible on the page.
- Rationale: "premium and trustworthy" is the core brand promise; dishonest
  copy creates regulatory risk and destroys customer trust.

### V. Frictionless WhatsApp Ordering (NON-NEGOTIABLE)

- Every primary CTA MUST open WhatsApp through a `https://wa.me/<number>`
  link with a pre-filled order message (product, variant, quantity, and the
  visitor's selected options).
- The WhatsApp ordering path MUST be reachable in ≤ 2 taps from any section
  of the page, including a persistent floating CTA.
- Links MUST work as plain `href` anchors (functional without JavaScript);
  the WhatsApp number and message template MUST live in a single configuration
  point, not be duplicated across the markup.
- Rationale: direct WhatsApp ordering is the chosen conversion channel; any
  friction in this path is lost revenue.

### VI. Earthy Luxury Design Consistency

- The palette MUST stay within the approved earthy-luxury range: deep
  charcoal black (backgrounds/text), warm gold (accents/CTAs), and dark
  amber (highlights). Off-brand colors MUST NOT be introduced without
  amending this constitution.
- Typography, spacing, and component styles MUST follow a single consistent
  scale defined once (Tailwind config/theme extension) and reused everywhere.
- Smooth scrolling and subtle motion MUST be used for polish, and MUST honor
  `prefers-reduced-motion` by disabling non-essential animation.
- Rationale: visual consistency is what separates a premium brand page from
  a generic template.

## Technical Constraints

- Stack is fixed: semantic HTML5, Tailwind CSS loaded via CDN, and vanilla
  JavaScript. No React/Vue/jQuery, no bundlers, no package manager.
- All configurable values (WhatsApp number, prices, product variants, social
  links) MUST be defined in one place (a single JS config object or a set of
  `data-*` attributes) so they can be updated without hunting through markup.
- Assets MUST come from the project directory or stable, long-lived CDNs;
  no hotlinked images that may rot.
- The page MUST remain fully readable and orderable with JavaScript disabled
  (progressive enhancement): content visible, WhatsApp link clickable.
- External scripts MUST be limited to Tailwind CDN; font loading MUST use
  `font-display: swap` or system-font fallbacks to avoid render blocking.

## Quality Gates & Review

Before any delivery or merge, the following gates MUST all pass:

1. **Viewport matrix**: manual check at 320px, 375px, 768px, 1024px, and
   1440px — no horizontal scroll, no overlapping elements.
2. **Lighthouse**: mobile performance ≥ 90, accessibility ≥ 95, best
   practices ≥ 90.
3. **WhatsApp CTA test**: every ordering CTA opens WhatsApp with the correct
   pre-filled order message for its product/variant.
4. **Keyboard pass**: all interactive elements reachable and operable via
   keyboard; visible focus states present.
5. **Browser smoke test**: latest Chrome, Firefox, Safari, Edge (and iOS
   Safari) render without console errors.
6. **Reduced motion**: page remains fully usable with
   `prefers-reduced-motion: reduce` enabled.

Violations that cannot be avoided MUST be recorded in the plan's Complexity
Tracking table with justification before implementation begins.

## Governance

- This constitution is the supreme guidance for this project and supersedes
  all conflicting conventions, templates, or agent instructions.
- **Amendment procedure**: propose the change with rationale, update this file
  including the Sync Impact Report at the top, propagate impacts to dependent
  templates (plan, spec, tasks, commands, runtime docs), and obtain maintainer
  approval before the amended version takes effect.
- **Versioning policy**: semantic versioning — MAJOR for removing or
  redefining a principle/section incompatibly, MINOR for adding or materially
  expanding a principle/section, PATCH for clarifications, wording, and typo
  fixes. Every amendment MUST update the version line below.
- **Compliance review**: every plan MUST pass the Constitution Check gate
  before implementation work starts and be re-checked after design;
  every delivery MUST be reviewed against the Quality Gates section above.
  Complexity tracking is the only sanctioned escape hatch, and it requires
  written justification.

**Version**: 1.0.0 | **Ratified**: 2026-12-21 | **Last Amended**: 2026-12-21
