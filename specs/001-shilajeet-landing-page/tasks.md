---
description: "Task list for Pahari Natural Shilajeet landing page"
---

# Tasks: Pahari Natural Shilajeet Landing Page

**Input**: Design documents from `/specs/001-shilajeet-landing-page/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/, quickstart.md

**Tests**: NOT requested in the feature specification — no test tasks generated (verification tasks only; see final phase Quality Gates).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- Static site at repository root: `index.html`, `style.css`, `script.js`, `assets/`
- Design docs in `specs/001-shilajeet-landing-page/`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and static hosting scaffolding

- [X] T001 Create static file skeleton `index.html`, `style.css`, `script.js`, `assets/` at repository root per plan.md structure
- [X] T002 [P] Add `.nojekyll` at repository root to disable Jekyll processing on GitHub Pages (research D1)
- [X] T003 [P] Create `style.css` base layer: CSS custom properties for brand tokens (deep charcoal `#14110F`/`#1A1A1A`, warm gold `#C9A227`, dark amber), base typography, focus-visible styles (plan Technical Context, constitution Principle VI)
- [X] T004 [P] Create `index.html` head: semantic `<!DOCTYPE html>`, lang="en" (FR-014), Tailwind Play CDN + inline theme config, FontAwesome 6 cdnjs stylesheet, Google Fonts preconnect + Playfair Display/Inter `display=swap` (research D2/D5/D6)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Single source of truth and shared behaviors ALL user stories depend on

- [X] T005 Create `CONFIG` object at top of `script.js`: `whatsapp.number` (`923001234567` placeholder A-002), `CONFIG.packages` (id/label/sizeGrams/pricePkr/featured per data-model.md), message templates T1–T3 from contracts/whatsapp-message.md
- [X] T006 [P] Add default static `data-wa` `href="https://wa.me/923001234567?text=..."` anchors with T1 message to every order CTA slot in `index.html` (research D3 no-JS fallback, FR-013)
- [X] T007 [P] Add reduced-motion + smooth-scroll CSS to `style.css`: `scroll-behavior: smooth` inside `@media (prefers-reduced-motion: no-preference)`, disable transitions under `reduce` (research D8/D9, constitution Principle VI)
- [X] T008 [P] Create semantic page skeleton in `index.html`: `header/nav/main/section/footer`, single `h1`, section ids `#benefits #purity #packages #howto #faq #order` matching nav links (constitution Principle II)

**Checkpoint**: Foundation ready — CONFIG, hrefs, motion rules, and skeleton in place; user stories can begin

---

## Phase 3: User Story 1 - Visitor understands the product and places an order via WhatsApp (Priority: P1) 🎯 MVP

**Goal**: Sticky nav + hero + floating CTA → WhatsApp chat with pre-filled message in ≤ 2 taps

**Independent Test**: Open page, tap any order CTA, verify WhatsApp opens with brand + product message (T1); kill JS and verify plain hrefs still work.

### Implementation for User Story 1

- [X] T009 [US1] Build sticky navigation bar in `index.html`: brand logo/name "Pahari Natural Shilajeet", links (Benefits, Purity & Lab Test, Packages, How to Use, Order Now), "WhatsApp Order" button (spec FR-001)
- [X] T010 [US1] Build hero section in `index.html`: headline (100% pure, sun-dried Pahari Natural Shilajeet resin from Gilgit-Baltistan & Himalayas), four trust badges — Lab Tested, 100% Organic, Free COD across Pakistan, 7-Day Purity Guarantee — Free Replacement (FR-002, FR-003, FR-017), "Order Now" CTA (spec FR-002)
- [X] T011 [US1] Add persistent floating WhatsApp button in `index.html` bottom-right, ≥44px tap target, aria-label (spec FR-001/FR-009)
- [X] T012 [US1] Implement in `script.js`: mobile menu toggle (aria-expanded, Escape/outside-click close), CSS-first smooth scroll, nav link click closes menu (research D9)
- [X] T013 [US1] Implement in `script.js`: at load rewrite all `a[data-wa]` hrefs from `CONFIG.whatsapp` + T1 so number lives in one place; keep static href as verified fallback (research D3, constitution Technical Constraints)
- [X] T014 [US1] Implement WhatsApp-unavailable fallback in `script.js`: on CTA click, if `navigator.share`/WhatsApp handoff fails, show `+92 300 1234567` panel with copy-to-clipboard button (spec edge case)
- [ ] T015 [US1] Verify in browser: every CTA (nav, hero, floating) opens `wa.me` with correct T1 message; repeat with JavaScript disabled (spec SC-002, FR-013)

**Checkpoint**: US1 fully functional — page converts without any other section

---

## Phase 4: User Story 2 - Visitor evaluates benefits and purity evidence (Priority: P2)

**Goal**: 4 benefit cards + purity/lab narrative with evidence modal + FAQ accordion build trust

**Independent Test**: Read only benefits/purity/FAQ sections; confirm all 4 cards, lab evidence access, and accessible accordion work on a phone.

### Implementation for User Story 2

- [X] T016 [P] [US2] Build Health Benefits section in `index.html`: exactly 4 cards — Natural Energy & Stamina, Immunity & Strength, Mental Clarity & Focus, Daily Recovery — each with FontAwesome icon, title, short description (spec FR-004)
- [X] T017 [US2] Build Purity & Lab Report section in `index.html`: traditional sun-drying extraction story, high-altitude Gilgit-Baltistan/Himalayan sourcing, "View Lab Report" trigger button (spec FR-005)
- [X] T018 [US2] Build Lab Report modal in `index.html` + `script.js`: `<dialog>` with `showModal()`, Esc/backdrop close, focus restore, brand-supplied report image with caption and fallback link if image fails (research D7, data-model LabReport, A-003)
- [X] T019 [US2] Build FAQ section in `index.html` + accordion logic in `script.js`: `<button aria-expanded>` toggles, single panel open at a time, entries covering 7-Day Purity Guarantee terms, COD eligibility, how-to-use, ordering (spec FR-018, FR-017)
- [X] T020 [US2] Review all copy in `index.html` against constitution Principle IV: no medical/disease claims, guarantee wording exactly "7-Day Purity Guarantee — Free Replacement", "money-back" absent (FR-017), no fabricated lab results (A-003)

**Checkpoint**: US2 trust content complete and independently testable

---

## Phase 5: User Story 3 - Visitor compares packages and learns how to use the product (Priority: P3)

**Goal**: Package cards with Free COD line → smooth scroll + auto-select → validated COD form → WhatsApp message T3

**Independent Test**: Select a package, complete form with valid PK phone, submit, verify WhatsApp message contains Name/Phone/City/Address/Package in contract order.

### Implementation for User Story 3

- [X] T021 [P] [US3] Build Packages section in `index.html`: one card per `CONFIG.packages` entry showing size, price (Rs prefix), "Free Cash on Delivery across Pakistan" line on EVERY card, and Select button with `data-package="<id>"` + `#order` href (spec FR-006, FR-015, A-001)
- [X] T022 [P] [US3] Build How to Use section in `index.html`: numbered ordered-list steps for taking shilajit resin (spec FR-007)
- [X] T023 [US3] Build COD order form in `index.html` `#order`: fields Name, Phone, City, Address, Package `<select>` populated from `CONFIG.packages`, autocomplete attributes, native `required`/`pattern` validation (spec FR-008, contracts/cod-order-form.md)
- [X] T024 [US3] Implement in `script.js`: package card click → smooth scroll to `#order` (auto if reduced-motion), auto-select chosen `data-package` in select, dispatch `change`, focus first field (research D8)
- [X] T025 [US3] Implement in `script.js`: form validation per contracts/cod-order-form.md (PK phone `^(?:\+92|92|0)?3\d{9}$`, field lengths), inline `aria-invalid` errors, focus first invalid field (research D4)
- [X] T026 [US3] Implement in `script.js`: valid submit → build T3 message (Name→Phone→City→Address→Package order, `encodeURIComponent`) → open `wa.me/<CONFIG.number>` in new context, show inline confirmation; NO storage/server call (contracts/whatsapp-message.md, FR-019)
- [X] T027 [US3] Mobile form polish in `index.html`: `inputmode="tel"` on phone, full-width fields, 44px+ controls, no horizontal scroll at 320px, submit button thumb-reachable (spec FR-016, FR-009)
- [ ] T028 [US3] Verify in browser: package pre-select round-trip, invalid/valid submit paths, T3 message content matches contract exactly, works without page reload (spec SC-002, US3 acceptance)

**Checkpoint**: All user stories independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Assets, performance, and the 6 constitution Quality Gates

- [ ] T029 [P] Prepare `assets/`: compress product/lab images to WebP with explicit width/height, hero eager + `fetchpriority="high"`, rest `loading="lazy"`, meaningful alt text on all images (research D10, constitution Principle II)
- [ ] T030 Quality Gate 1 — viewport matrix: manual check at 320/375/768/1024/1440px, no horizontal scroll or overlap (quickstart checklist)
- [ ] T031 Quality Gate 2 — Lighthouse mobile: performance ≥ 90, accessibility ≥ 95, best practices ≥ 90, transfer < 500KB gzip; if FontAwesome fails budget, switch to inline SVG icons per research D6 fallback (needs user sign-off)
- [ ] T032 [P] Quality Gate 3 — WhatsApp CTA sweep: click nav, hero, each package card, COD form, floating button; confirm correct T1/T2/T3 messages (spec SC-002)
- [ ] T033 Quality Gate 4 — keyboard-only pass: Tab through all CTAs/forms/accordion/modal, visible focus states everywhere (constitution Principle II)
- [ ] T034 Quality Gate 5 — browser smoke: Chrome, Firefox, Safari, Edge + iOS Safari; zero console errors (spec FR-009)
- [ ] T035 Quality Gate 6 — emulate `prefers-reduced-motion: reduce`: animations off, smooth scroll becomes instant, ordering unaffected (constitution Principle VI)
- [X] T036 [P] Sync `AGENTS.md` manual sections: replace generic backend/frontend/npm boilerplate with static three-file structure and real commands (flagged in PHR 002)
- [ ] T037 Run through `specs/001-shilajeet-landing-page/quickstart.md` validation checklist end-to-end; fix any failures

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories (T005 CONFIG is required by US1 T013 and US3 T021/T023/T026)
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - US1 (P1) first — MVP conversion path
  - US2 (P2) and US3 (P3) independent of each other once Foundation is done
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: After Foundational — no dependencies on US2/US3
- **User Story 2 (P2)**: After Foundational — independent; shares `style.css` tokens only
- **User Story 3 (P3)**: After Foundational — uses T005 `CONFIG.packages` (Foundational), independent of US1/US2 markup

### Within Each User Story

- CONFIG/definitions before consumers
- Markup before behavior (JS hooks)
- Core implementation before verification task
- Story complete before moving to next priority

### Parallel Opportunities

- Phase 1: T002, T003, T004 run in parallel (different files)
- Phase 2: T006, T007, T008 parallel after T005
- US2: T016 parallel with T017; US3: T021 parallel with T022
- US2 and US3 phases can run concurrently (different sections/files; both edit only their own blocks in `index.html` — coordinate `style.css` additions)
- Phase 6: T029, T032, T036 parallel

---

## Parallel Example: User Story 3

```bash
# Launch together (different files / independent sections):
Task: "T021 [P] [US3] Build Packages section in index.html"
Task: "T022 [P] [US3] Build How to Use section in index.html"

# Then sequential (same file script.js, ordered dependencies):
Task: "T023 [US3] Build COD order form in index.html"
Task: "T024 [US3] package pre-select scroll behavior in script.js"
Task: "T025 [US3] form validation in script.js"
Task: "T026 [US3] T3 message builder + WhatsApp launch in script.js"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: tap every CTA with and without JS (T015)
5. Deploy demo to GitHub Pages if ready

### Incremental Delivery

1. Setup + Foundational → skeleton page live
2. US1 → orderable MVP (nav + hero + WhatsApp) — deploy
3. US2 → trust content (benefits/purity/FAQ) — deploy
4. US3 → packages + COD form — deploy
5. Polish → pass all 6 Quality Gates — final delivery

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same-file conflicts, cross-story dependencies that break independence
- Brand inputs before launch: real WhatsApp number (A-002), confirmed prices (A-001), real lab COA image (A-003)
