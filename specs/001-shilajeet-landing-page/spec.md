# Feature Specification: Pahari Natural Shilajeet Landing Page

**Feature Branch**: `001-shilajeet-landing-page`  
**Created**: 2026-12-21  
**Status**: Draft  
**Input**: User description: "Create a complete single-page e-commerce website for 'Pahari Natural Shilajeet' (Pure Gilgit-Baltistan & Himalayan Shilajit) with sticky nav, hero, health benefits, purity & lab report, packages, how-to-use, and WhatsApp ordering sections."

## Clarifications

### Session 2026-12-21

- Q: What language should the site use? → A: English only (Latin script) across the entire site.
- Q: How is free Cash on Delivery presented? → A: Free COD across Pakistan shown on every package.
- Q: Is a money-back guarantee required? → A: Yes — include a 7-day money-back purity guarantee badge.
- Q: Does the order form need a backend or database? → A: No backend/database; it must work smoothly on mobile screens.
- Q: What does the 7-day purity guarantee cover? → A: Free replacement of the jar within 7 days of delivery (no cash refund).
- Q: Badge wording given replacement-only terms? → A: Rename to "7-Day Purity Guarantee — Free Replacement" (no "money-back" wording).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Visitor understands the product and places an order via WhatsApp (Priority: P1)

A first-time visitor arrives on the page (typically from a social ad or shared link),
sees the brand promise — 100% pure, sun-dried Pahari Natural Shilajeet resin from
Gilgit-Baltistan and the Himalayas — along with trust badges (Lab Tested, 100%
Organic, Free Cash on Delivery across Pakistan), taps "Order Now", and is taken to
WhatsApp with a pre-filled order message ready to send.

**Why this priority**: Direct WhatsApp ordering is the entire revenue path of this
page; without it the site has no business value.

**Independent Test**: Open the page, tap any "Order Now" / "WhatsApp Order" button,
and verify WhatsApp opens with a message that already names the product and default
package.

**Acceptance Scenarios**:

1. **Given** a visitor on any section of the page, **When** they tap the sticky
   "WhatsApp Order" button, **Then** WhatsApp opens with a pre-filled message
   containing the brand name and product.
2. **Given** a visitor in the hero section, **When** they tap "Order Now",
   **Then** they reach the WhatsApp chat in at most 2 taps with no additional forms.
3. **Given** a device without WhatsApp installed, **When** they tap an order
   button, **Then** a fallback shows the phone number with a copy-to-clipboard
   option instead of a dead end.

---

### User Story 2 - Visitor evaluates benefits and purity evidence (Priority: P2)

The visitor scans the Health Benefits section (4 cards: Natural Energy & Stamina,
Immunity & Strength, Mental Clarity & Focus, Daily Recovery) and the Purity & Lab
Report section explaining traditional sun-drying extraction from high-altitude
mountains, then gains enough confidence to consider purchasing.

**Why this priority**: Trust is the stated brand goal; purity and lab evidence is
what converts a skeptical wellness buyer after the ordering path exists.

**Independent Test**: Read only the benefits and purity sections and confirm all
4 benefit cards and the lab-test evidence are present and legible on a phone.

**Acceptance Scenarios**:

1. **Given** a visitor scrolling to Health Benefits, **When** the section is
   visible, **Then** exactly 4 benefit cards are shown with titles and short
   descriptions matching the required topics.
2. **Given** a visitor reading Purity & Lab Report, **When** they review the
   section, **Then** they see the sun-drying extraction story, high-altitude
   sourcing, and access to lab-test evidence (report image or viewable document).
3. **Given** a visitor who has read the trust content, **When** they scroll,
   **Then** an order CTA is always within reach (sticky nav or floating button).

---

### User Story 3 - Visitor compares packages and learns how to use the product (Priority: P3)

The visitor opens the Packages section, compares available sizes and prices,
picks one, checks the How to Use steps, and initiates a WhatsApp order naming
their chosen package.

**Why this priority**: Package selection increases order value and removes the
"how much do I need?" objection, but the page converts even without it (US1
defaults to a standard package).

**Independent Test**: Choose a package and verify the WhatsApp order message
reflects that specific package choice.

**Acceptance Scenarios**:

1. **Given** a visitor at the Packages section, **When** they view it, **Then**
   each package shows size, price, and an order action.
2. **Given** a visitor selects a package, **When** they tap its order button,
   **Then** the pre-filled WhatsApp message includes that package's name/size.
3. **Given** a visitor at the How to Use section, **When** they read it, **Then**
   step-by-step usage instructions are shown in a clear ordered sequence.

---

### Edge Cases

- What happens when WhatsApp is unavailable (desktop without WhatsApp, app not
  installed)? → Show the phone number prominently with a "copy number" action.
- What happens on very small screens (320px) or very old browsers? → Content
  stacks vertically; no horizontal scrolling; all CTAs remain tappable.
- What happens on a slow 3G connection? → Text content and CTAs appear first;
  the visitor can order before images finish loading.
- What happens if the lab report image fails to load? → A visible caption/link
  remains so the claim is never presented without its evidence path.
- What happens if the visitor taps the same CTA repeatedly? → Each tap opens a
  fresh chat; no duplicate orders are created (no server-side state exists).
- What happens with animations when the user has reduced motion enabled? →
  Non-essential animation is disabled; content and ordering are unaffected.
- What happens when a customer requests a replacement after 7 days from
  delivery? → Out of guarantee; handled as a normal support conversation on
  WhatsApp — the page states the 7-day boundary explicitly (FR-017).
- What happens if the guarantee is claimed but the jar was opened and
  substantially used? → Replacement terms apply to jars returned in original
  condition; the FAQ answer states this so the badge claim stays substantiated.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The page MUST present a sticky navigation bar containing the brand
  logo/name ("Pahari Natural Shilajeet"), section links (Benefits, Purity & Lab
  Test, Packages, How to Use, Order Now), and a persistent "WhatsApp Order" button.
- **FR-002**: The hero section MUST state the headline offer — 100% pure,
  sun-dried Pahari Natural Shilajeet resin from Gilgit-Baltistan and the Himalayas —
  and include an "Order Now" call-to-action.
- **FR-003**: The hero MUST display four trust badges: Lab Tested, 100% Organic,
  Free Cash on Delivery across Pakistan, and "7-Day Purity Guarantee — Free
  Replacement".
- **FR-004**: The Health Benefits section MUST contain exactly 4 cards: Natural
  Energy & Stamina, Immunity & Strength, Mental Clarity & Focus, and Daily Recovery.
- **FR-005**: The Purity & Lab Report section MUST explain traditional sun-drying
  extraction from high-altitude mountains and provide access to lab-test evidence.
- **FR-006**: The Packages section MUST list each purchasable package with its
  size, price, and an individual order action.
- **FR-007**: The How to Use section MUST present usage instructions as numbered
  steps.
- **FR-008**: EVERY order CTA on the page MUST open WhatsApp with a pre-filled
  message identifying the brand, the product, and (where a package was chosen)
  that package.
- **FR-009**: The page MUST work end-to-end on mobile viewports (320px and up)
  with no horizontal scrolling and tap targets of at least 44×44 pixels.
- **FR-010**: The page MUST support smooth in-page navigation (tapping a nav link
  scrolls to the matching section) while honoring reduced-motion preferences.
- **FR-011**: The page MUST load its core text and ordering actions quickly on a
  slow mobile connection, with images deferred where possible.
- **FR-012**: The visual design MUST use the brand's earthy luxury palette —
  deep charcoal black, warm gold, and dark amber — consistently across sections.
- **FR-013**: The page MUST remain fully readable and orderable even if the
  browser blocks or fails to load scripts: all content visible and every order
  button still opens WhatsApp.
- **FR-014**: All visible site copy MUST be in English (Latin script) — no other
  language variants ship.
- **FR-015**: Every package card MUST display "Free Cash on Delivery across
  Pakistan" alongside its price, not only in the hero badge.
- **FR-016**: The COD order form MUST be comfortable to complete on a mobile
  screen: full-width touch-friendly fields, correct on-screen keyboards
  (numeric keypad for phone), autofill supported, no pinch-zoom or horizontal
  scrolling, and submission without any page reload or server round-trip.
- **FR-017**: The guarantee badge MUST be labelled "7-Day Purity Guarantee —
  Free Replacement" and its terms MUST be stated on-page (free replacement of
  the jar within 7 days of delivery if the customer is unsatisfied; claim via
  WhatsApp). The phrase "money-back" MUST NOT appear anywhere on the site.
- **FR-018**: The page MUST include an FAQ section implemented as an accessible
  accordion (question toggles with `aria-expanded`, one panel open at a time),
  covering at minimum the guarantee terms, COD eligibility, and usage questions.
- **FR-019**: The page MUST be entirely static — no backend, database, or
  server round-trip of any kind (FR-016 submission opens WhatsApp only).

### Assumptions

- **A-001**: Prices are quoted in PKR and the assumed starter catalogue is three
  packages (e.g., 10g, 20g, 50g resin) — final sizes/pricing to be confirmed by
  the brand owner before delivery.
- **A-002**: The official WhatsApp business number will be supplied by the brand
  owner; until then a single clearly-marked placeholder is used, defined in one
  place only.
- **A-003**: Lab evidence is supplied by the brand as an image or PDF of a real
  certificate of analysis; the page never fabricates test results (per
  constitution Principle IV — Trust & Honest Claims).
- **A-004**: Free Cash on Delivery applies nationwide across Pakistan; no online
  payment integration is in scope.
- **A-005**: The page language is English (Latin script) with PKR pricing —
  confirmed by the brand owner (2026-12-21 clarification), no other locales.
- **A-006**: "Complete single-page" means all sections ship in one page; account
  creation, cart, checkout, and backend systems are out of scope.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A visitor can reach a WhatsApp order chat from any section of the
  page in 2 taps or fewer.
- **SC-002**: 100% of order CTAs open WhatsApp with a correctly pre-filled
  message (verified for hero, nav, each package, and floating button).
- **SC-003**: The page is fully readable and orderable at 320px width with zero
  horizontal scrolling on all tested sections.
- **SC-004**: Core text and order buttons become usable within 2.5 seconds on a
  simulated 4G mobile connection.
- **SC-005**: In a 5-person unguided test, at least 4 locate and tap an order
  button within 10 seconds of landing on the page.
- **SC-006**: All required content is present: 4 trust badges in the hero,
  4 benefit cards, the purity/lab narrative with evidence, package list, and
  numbered how-to-use steps — verified against FR-002…FR-007.
- **SC-007**: The page passes an accessibility review with keyboard-only
  navigation covering all CTAs and WCAG AA contrast for gold text on charcoal.
