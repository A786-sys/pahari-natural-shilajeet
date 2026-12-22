# Research: Pahari Natural Shilajeet Landing Page

**Feature**: 001-shilajeet-landing-page | **Date**: 2026-12-21 | **Phase**: 0
All Technical Context unknowns resolved — zero NEEDS CLARIFICATION remaining.

## D1: Deployment target — static GitHub Pages, three files

- **Decision**: Ship `index.html`, `style.css`, `script.js` at repository root,
  served by GitHub Pages as static files. No backend, no build step, no Jekyll
  processing (add `.nojekyll` file).
- **Rationale**: Explicit user requirement; constitution Technical Constraints fix
  the stack to HTML5 + Tailwind CDN + vanilla JS; GitHub Pages is free and
  matches the "no backend server" constraint.
- **Alternatives considered**: Jekyll/11ty static-site generator (rejected — build
  step violates no-build constraint); SPA framework (rejected — constitution
  prohibits frameworks); Netlify/Vercel (rejected — user specified GitHub Pages).

## D2: Styling approach — Tailwind Play CDN + small hand-written `style.css`

- **Decision**: `cdn.tailwindcss.com` with an inline `tailwind.config` extending
  the theme with brand colors (charcoal `#14110F`/`#1A1A1A`, gold `#C9A227`,
  amber `#8A5A1E`-family), fonts, and container widths. `style.css` holds only
  what Tailwind classes can't express cleanly: CSS custom properties for tokens,
  reduced-motion overrides, accordion/modal transitions, print styles.
- **Rationale**: User mandated Tailwind CDN; constitution forbids build tooling
  (a compiled Tailwind binary would be a build step). Inline config keeps the
  palette in one place (Principle VI consistency).
- **Alternatives considered**: Compiled Tailwind CLI (rejected — build step);
  pure handwritten CSS (rejected — user requirement); Bootstrap (rejected —
  user requirement + off-palette defaults).
- **Performance note**: Play CDN executes in-browser, so the design keeps class
  usage lean and defers nothing else; measured against the < 500KB gzip transfer
  budget in Quality Gate 2.

## D3: WhatsApp deep-link pattern (Principle V, NON-NEGOTIABLE)

- **Decision**: Every CTA is a plain anchor:
  `https://wa.me/923001234567?text=<URL-encoded message>`.
  The canonical number and message templates live once in
  `script.js → CONFIG.whatsapp`; at load, JS rewrites `a[data-wa]` hrefs from
  `CONFIG` so edits propagate from one place. The static `href` written in HTML
  is the identical default link — the no-JS fallback (FR-013) — and is verified
  to match `CONFIG` by a delivery check task.
- **Rationale**: `wa.me` works on mobile and desktop without an SDK; plain hrefs
  satisfy "functional without JavaScript"; the rewrite-from-CONFIG pattern
  satisfies the single-configuration-point rule without breaking progressive
  enhancement.
- **Alternatives considered**: `api.whatsapp.com` (equivalent; `wa.me` is the
  shorter canonical form); `whatsapp://` scheme (rejected — no desktop/no-app
  fallback); JS-only link generation (rejected — breaks FR-013).
- **Placeholder**: `923001234567` (A-002) — replaced via `CONFIG.whatsapp.number`.

## D4: COD order flow — client-side validation → message → WhatsApp

- **Decision**: Form uses native HTML5 constraint validation (`required`,
  `pattern`, `type=tel`) enhanced by JS for PK phone format
  (`^(?:\+92|92|0)3\d{9}$`) and inline error messages. On valid submit, JS
  builds the message per `contracts/whatsapp-message.md` and opens
  `wa.me/<number>?text=...`. No data is stored or transmitted anywhere else.
- **Rationale**: GitHub Pages cannot process submissions (no server);
  constitution forbids a backend; user explicitly requested this flow.
- **Alternatives considered**: `formsubmit.co` relay (rejected — third-party
  data handling, unnecessary); Netlify Forms (rejected — wrong host);
  `mailto:` (rejected — user specified WhatsApp).

## D5: Fonts — Google Fonts with `display=swap`

- **Decision**: Single Google Fonts request for Playfair Display (600/700) and
  Inter (400/500/600) with `&display=swap` plus `preconnect` to
  `fonts.googleapis.com` and `fonts.gstatic.com`.
- **Rationale**: User requirement; `display=swap` satisfies constitution font
  rule (no render-blocking); limited weights keep the request small.
- **Alternatives considered**: Self-hosted WOFF2 (lighter but adds repo files and
  maintenance; CDN from Google is stable/long-lived per asset rule).

## D6: Icons — FontAwesome 6 via cdnjs stylesheet

- **Decision**: FontAwesome 6 free CSS from cdnjs; only the handful of icons the
  design uses (shield-check, leaf, flask, truck, star, etc.).
- **Rationale**: User requirement; loaded as a stylesheet (asset), which is
  consistent with the constitution's "external **scripts** limited to Tailwind
  CDN" rule and the stable-CDN asset rule. Icon font downloads only for the
  families actually referenced.
- **Alternatives considered**: Inline SVG icons (lighter — noted as the perf
  fallback if Quality Gate 2 fails the weight budget; would require user
  sign-off as it deviates from the FontAwesome requirement).

## D7: FAQ accordion & lab modal — accessible vanilla JS

- **Decision**: Accordion items are `<button aria-expanded>` + panel; only the
  toggle's `aria-expanded` and a class change drive open/close (CSS grid-template
  or max-height transition, disabled under `prefers-reduced-motion`). Modal is
  `<dialog>` with `showModal()` fallback, `Esc` to close, focus moved to close
  button and restored on close, backdrop click closes. Lab report image inside
  modal with visible caption/link fallback if the image fails (edge case).
- **Rationale**: Native semantics → keyboard support for free (Quality Gate 4);
  `<dialog>` gives focus handling without a focus-trap library.
- **Alternatives considered**: Custom focus-trap JS (rejected — more code than
  value); third-party lightbox (rejected — constitution limits external scripts).

## D8: Package → COD form handoff

- **Decision**: Each package card's "Select" button carries `data-package="<id>"`.
  Click handler: `event.preventDefault()` is **not** used on the anchor (anchor
  href `#order` keeps no-JS behavior), JS additionally sets
  `packageSelect.value = id` (dispatching `change` to refresh any summary text),
  then `scrollIntoView({behavior: reduced ? 'auto' : 'smooth'})` and focuses the
  first form field after scroll end.
- **Rationale**: Works with and without JS (no-JS anchor jumps to the form);
  auto-select fulfills spec US3/FR-006; smooth scroll guarded by
  reduced-motion (Principle VI).
- **Alternatives considered**: `scroll-behavior: smooth` CSS only (kept as the
  baseline; JS adds focus management and reduced-motion guard).

## D9: Smooth scrolling & mobile menu

- **Decision**: `html { scroll-behavior: smooth }` inside a
  `@media (prefers-reduced-motion: no-preference)` block; JS intercepts nav
  anchor clicks only to close an open mobile menu and manage `aria-expanded`.
  Menu button toggles a class on `<nav>`; `Escape` closes it; link activation
  closes it; outside click closes it.
- **Rationale**: CSS-first means it works without JS; JS only adds state sync.
- **Alternatives considered**: JS `scrollIntoView` for all anchors (rejected —
  unnecessary; degrades no-JS experience).

## D10: Image & asset strategy

- **Decision**: Product/lab images converted to compressed WebP, explicit
  `width`/`height` to prevent layout shift, `loading="lazy"` below the fold,
  hero image eager + `fetchpriority="high"`. Lab report asset is supplied by
  brand (A-003); placeholder clearly marked until provided.
- **Rationale**: Constitution Performance Budget (LCP < 2.5s) and Principle IV
  (evidence must be real, never fabricated).

## D11: Verification approach (no test framework)

- **Decision**: Acceptance = spec FR/SC checklist executed manually in browser
  devtools + Lighthouse run + a scripted smoke check of every `data-wa` href
  (message encoding correctness) via opening links. Recorded in tasks.md final
  phase against the 6 Quality Gates.
- **Rationale**: Static site, no build — a unit-test harness would add tooling
  the constitution prohibits; every FR has a directly observable outcome.
- **Alternatives considered**: Playwright/Puppeteer suite (rejected —
  dev dependency + runner violates no-build/no-tooling scope for this feature).

## Unresolved items

None. Brand-owner inputs (prices A-001, WhatsApp number A-002, lab COA A-003)
are configuration values, not research unknowns — they have documented defaults.
