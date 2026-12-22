---
id: "001"
title: "Pahari Shilajeet Constitution Ratification"
stage: constitution
date: 2026-12-21
surface: agent
model: "opencode/mimo-v2.6-flash-free"
feature: none
branch: none
user: "Anwar"
command: "constitution"
labels: [constitution, governance, e-commerce, landing-page]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md (rewritten: placeholders filled, v1.0.0)
tests:
  - "Placeholder scan: no unresolved [ALL_CAPS] tokens outside Sync Impact Report (explained, backticked)"
  - "Version line (1.0.0) matches Sync Impact Report"
  - "Dates in ISO YYYY-MM-DD format (2026-12-21)"
---

## Prompt

## User Input

```text
Build a premium, trustworthy and mobile-responsive e-commerce landing page for a pure himalayan shilajit brand ("Pahari shilajeet").Use clean semantic HTML5, Tailwind CSS (via CDN), and vanilla javascript. Focus on an earthy, luxury color palette (deep charcoal black , warm gold, and dark amber).Ensure fast loading, smooth scrolling, and a direct watsapp ordering experience.
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

You are updating the project constitution at `.specify/memory/constitution.md`. This file is a TEMPLATE containing placeholder tokens in square brackets (e.g., `[PROJECT_NAME]`, `[PRINCIPLE_1_NAME]`). Your job is to (a) collect/derive concrete values, (b) fill the template precisely, and (c) propagate any amendments across dependent artifacts.

Follow this execution flow:

1. Load the existing constitution template at `.specify/memory/constitution.md`.
   - Identify every placeholder token of the form `[ALL_CAPS_IDENTIFIER]`.
   **IMPORTANT**: The user might require less or more principles than the ones used in the template. If a number is specified, respect that - follow the general template. You will update the doc accordingly.

2. Collect/derive values for placeholders:
   - If user input (conversation) supplies a value, use it.
   - Otherwise infer from existing repo context (README, docs, prior constitution versions if embedded).
   - For governance dates: `RATIFICATION_DATE` is the original adoption date (if unknown ask or mark TODO), `LAST_AMENDED_DATE` is today if changes are made, otherwise keep previous.
   - `CONSTITUTION_VERSION` must increment according to semantic versioning rules:
     - MAJOR: Backward incompatible governance/principle removals or redefinitions.
     - MINOR: New principle/section added or materially expanded guidance.
     - PATCH: Clarifications, wording, typo fixes, non-semantic refinements.
   - If version bump type ambiguous, propose reasoning before finalizing.

3. Draft the updated constitution content:
   - Replace every placeholder with concrete text (no bracketed tokens left except intentionally retained template slots that the project has chosen not to define yet—explicitly justify any left).
   - Preserve heading hierarchy and comments can be removed once replaced unless they still add clarifying guidance.
   - Ensure each Principle section: succinct name line, paragraph (or bullet list) capturing non‑negotiable rules, explicit rationale if not obvious.
   - Ensure Governance section lists amendment procedure, versioning policy, and compliance review expectations.

4. Consistency propagation checklist (convert prior checklist into active validations):
   - Read `.specify/templates/plan-template.md` and ensure any "Constitution Check" or rules align with updated principles.
   - Read `.specify/templates/spec-template.md` for scope/requirements alignment—update if constitution adds/removes mandatory sections or constraints.
   - Read `.specify/templates/tasks-template.md` and ensure task categorization reflects new or removed principle-driven task types (e.g., observability, versioning, testing discipline).
   - Read each command file in `.specify/templates/commands/*.md` (including this one) to verify no outdated references (agent-specific names like CLAUDE only) remain when generic guidance is required.
   - Read any runtime guidance docs (e.g., `README.md`, `docs/quickstart.md`, or agent-specific guidance files if present). Update references to principles changed.

5. Produce a Sync Impact Report (prepend as an HTML comment at top of the constitution file after update):
   - Version change: old → new
   - List of modified principles (old title → new title if renamed)
   - Added sections
   - Removed sections
   - Templates requiring updates (✅ updated / ⚠ pending) with file paths
   - Follow-up TODOs if any placeholders intentionally deferred.

6. Validation before final output:
   - No remaining unexplained bracket tokens.
   - Version line matches report.
   - Dates ISO format YYYY-MM-DD.
   - Principles are declarative, testable, and free of vague language ("should" → replace with MUST/SHOULD rationale where appropriate).

7. Write the completed constitution back to `.specify/memory/constitution.md` (overwrite).

8. Output a final summary to the user with:
   - New version and bump rationale.
   - Any files flagged for manual follow-up.
   - Suggested commit message (e.g., `docs: amend constitution to vX.Y.Z (principle additions + governance update)`).

Formatting & Style Requirements:

- Use Markdown headings exactly as in the template (do not demote/promote levels).
- Wrap long rationale lines to keep readability (<100 chars ideally) but do not hard enforce with awkward breaks.
- Keep a single blank line between sections.
- Avoid trailing whitespace.

If the user supplies partial updates (e.g., only one principle revision), still perform validation and version decision steps.

If critical info missing (e.g., ratification date truly unknown), insert `TODO(<FIELD_NAME>): explanation` and include in the Sync Impact Report under deferred items.

Do not create a new template; always operate on the existing `.specify/memory/constitution.md` file.

As the main request completes, you MUST create and complete a PHR (Prompt History Record) using agent‑native tools when possible.

1) Determine Stage
   - Stage: constitution | spec | plan | tasks | red | green | refactor | explainer | misc | general

2) Generate Title and Determine Routing:
   - Generate Title: 3–7 words (slug for filename)
   - Route is automatically determined by stage:
     - `constitution` → `history/prompts/constitution/`
     - Feature stages → `history/prompts/<feature-name>/` (spec, plan, tasks, red, green, refactor, explainer, misc)
     - `general` → `history/prompts/general/`

3) Create and Fill PHR (Shell first; fallback agent‑native)
   - Run: `.specify/scripts/bash/create-phr.sh --title "<title>" --stage <stage> [--feature <name>] --json`
   - Open the file and fill remaining placeholders (YAML + body), embedding full PROMPT_TEXT (verbatim) and concise RESPONSE_TEXT.
   - If the script fails:
     - Read `.specify/templates/phr-template.prompt.md` (or `templates/…`)
     - Allocate an ID; compute the output path based on stage from step 2; write the file
     - Fill placeholders and embed full PROMPT_TEXT and RESPONSE_TEXT

4) Validate + report
   - No unresolved placeholders; path under `history/prompts/` and matches stage; stage/title/date coherent; print ID + path + stage + title.
   - On failure: warn, don't block. Skip only for `/sp.phr`.

## Response snapshot

Rewrote `.specify/memory/constitution.md` from template to ratified v1.0.0: 6 project-specific principles derived
from the user's request (Mobile-First Responsive, Semantic HTML5 & Accessibility, Performance Budget, Trust &
Honest Claims, Frictionless WhatsApp Ordering, Earthy Luxury Design Consistency), plus new "Technical Constraints"
and "Quality Gates & Review" sections and a full Governance section (amendment procedure, semver policy,
compliance review). Prepended a Sync Impact Report; validated no unresolved placeholders, ISO dates, and version
consistency. Verified plan/spec/tasks templates (✅ no changes needed; commands/ and README/quickstart absent).
No ratification date was unknown — adopted 2026-12-21 (initial ratification).

## Outcome

- ✅ Impact: Constitution established (initial ratification, v1.0.0) governing the Pahari Shilajeet landing page build
- 🧪 Tests: Validation scans only (placeholder grep, version/date coherence) — no code tests applicable
- 📁 Files: .specify/memory/constitution.md (rewritten); history/prompts/constitution/001-… (this PHR)
- 🔁 Next prompts: /sp.spec "Pahari Shilajeet landing page", then /sp.plan, /sp.tasks
- 🧠 Reflection: Repo was a bare SpecKit Plus scaffold (all-placeholder constitution, no commands/, no README) — deriving principles purely from the user's one-paragraph product brief worked well; the six principles map 1:1 to the stated requirements (responsive, semantic HTML, fast load, trustworthy, WhatsApp, earthy luxury palette).

## Evaluation notes (flywheel)

- Failure modes observed: none; `.specify/scripts/bash/create-phr.sh` absent (bash script not shipped — only PowerShell scripts, none for PHRs) → agent-native template fallback used as prescribed
- Graders run and results (PASS/FAIL): manual validation PASS (no unresolved tokens; version line matches report; ISO dates; headings preserved)
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): n/a — first record; future PHRs should confirm ID allocation convention as history grows
