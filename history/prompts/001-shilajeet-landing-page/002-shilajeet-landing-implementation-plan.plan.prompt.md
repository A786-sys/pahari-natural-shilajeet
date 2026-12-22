---
id: "002"
title: "Shilajeet Landing Page Plan"
stage: plan
date: 2026-12-21
surface: agent
model: "opencode/mimo-v2.6-flash-free"
feature: "001-shilajeet-landing-page"
branch: "001-shilajeet-landing-page"
user: "Anwar"
command: "sp.plan"
labels: [plan, static-site, github-pages, whatsapp-ordering, research]
links:
  spec: "specs/001-shilajeet-landing-page/spec.md"
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-shilajeet-landing-page/plan.md (created via setup-plan.ps1, filled: Technical Context, Constitution Check pre/post, structure)
  - specs/001-shilajeet-landing-page/research.md (created: 11 decisions, all unknowns resolved)
  - specs/001-shilajeet-landing-page/data-model.md (created: 6 entities + UI state)
  - specs/001-shilajeet-landing-page/contracts/whatsapp-message.md (created: T1-T3 message templates)
  - specs/001-shilajeet-landing-page/contracts/cod-order-form.md (created: form behavior contract)
  - specs/001-shilajeet-landing-page/quickstart.md (created: local run, deploy, gate checklist)
  - AGENTS.md (created by update-agent-context.ps1)
tests:
  - "Constitution Check gate: PASS pre-design and post-design (no violations, no complexity tracking)"
  - "NEEDS CLARIFICATION count in Technical Context: 0 (all resolved in research.md)"
---

## Prompt

## User Input

```text
Structure the project cleanly with index.html, style.css, and script.js so it works seamlessly on GitHub Pages without needing a backend server. Use Tailwind CSS CDN for styling, FontAwesome CDN for icons, and Google Fonts (Playfair Display for headings, Inter for body text). Write vanilla JavaScript in script.js for:
1. Mobile menu toggle and smooth scrolling.
2. Interactive FAQ accordion and Lab Report modal popup.
3. Package selection button that scrolls smoothly to the COD order form and auto-selects the chosen jar size in the dropdown.
4. COD Order Form submission handler that validates inputs and generates a pre-filled WhatsApp message containing Customer Name, Phone, City, Address, and Selected Package (using placeholder number 923001234567).
5. Direct… 
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

1. **Setup**: Run `.specify/scripts/powershell/setup-plan.ps1 -Json` from repo root and parse JSON for FEATURE_SPEC, IMPL_PLAN, SPECS_DIR, BRANCH. For single quotes in args like "I'm Groot", use escape syntax: e.g 'I'\''m Groot' (or double-quote if possible: "I'm Groot").

2. **Load context**: Read FEATURE_SPEC and `.specify/memory/constitution.md`. Load IMPL_PLAN template (already copied).

3. **Execute plan workflow**: Follow the structure in IMPL_PLAN template to:
   - Fill Technical Context (mark unknowns as "NEEDS CLARIFICATION")
   - Fill Constitution Check section from constitution
   - Evaluate gates (ERROR if violations unjustified)
   - Phase 0: Generate research.md (resolve all NEEDS CLARIFICATION)
   - Phase 1: Generate data-model.md, contracts/, quickstart.md
   - Phase 1: Update agent context by running the agent script
   - Re-evaluate Constitution Check post-design

4. **Stop and report**: Command ends after Phase 2 planning. Report branch, IMPL_PLAN path, and generated artifacts.

## Phases

### Phase 0: Outline & Research

1. **Extract unknowns from Technical Context** above:
   - For each NEEDS CLARIFICATION → research task
   - For each dependency → best practices task
   - For each integration → patterns task

2. **Generate and dispatch research agents**:

   ```text
   For each unknown in Technical Context:
     Task: "Research {unknown} for {feature context}"
   For each technology choice:
     Task: "Find best practices for {tech} in {domain}"
   ```

3. **Consolidate findings** in `research.md` using format:
   - Decision: [what was chosen]
   - Rationale: [why chosen]
   - Alternatives considered: [what else evaluated]

**Output**: research.md with all NEEDS CLARIFICATION resolved

### Phase 1: Design & Contracts

**Prerequisites:** `research.md` complete

1. **Extract entities from feature spec** → `data-model.md`:
   - Entity name, fields, relationships
   - Validation rules from requirements
   - State transitions if applicable

2. **Generate API contracts** from functional requirements:
   - For each user action → endpoint
   - Use standard REST/GraphQL patterns
   - Output OpenAPI/GraphQL schema to `/contracts/`

3. **Agent context update**:
   - Run `.specify/scripts/powershell/update-agent-context.ps1 -AgentType opencode`
   - These scripts detect which AI agent is in use
   - Update the appropriate agent-specific context file
   - Add only new technology from current plan
   - Preserve manual additions between markers

**Output**: data-model.md, /contracts/*, quickstart.md, agent-specific file

## Key rules

- Use absolute paths
- ERROR on gate failures or unresolved clarifications

---

As the main request completes, you MUST create and complete a PHR (Prompt History Record) using agent‑native tools when possible.

1) Determine Stage — Stage: constitution | spec | plan | tasks | red | green | refactor | explainer | misc | general

2) Generate Title and Determine Routing — 3–7 words; `plan` → `history/prompts/<feature-name>/`

3) Create and Fill PHR (Shell first; fallback agent‑native): run `.specify/scripts/bash/create-phr.sh --title "<title>" --stage <stage> [--feature <name>] --json`; if it fails, read `.specify/templates/phr-template.prompt.md`, allocate an ID (increment; on collision increment again), compute output path `history/prompts/<feature-name>/<ID>-<slug>.<stage>.prompt.md`, fill ALL placeholders (YAML + body), embed full PROMPT_TEXT verbatim and concise RESPONSE_TEXT.

4) Validate + report: no unresolved placeholders; path under `history/prompts/` and matches stage; stage/title/date coherent; print ID + path + stage + title. On failure: warn, don't block. Skip only for `/sp.phr`.

## Response snapshot

Ran `setup-plan.ps1 -Json` (succeeded; branch validation skipped — no git). Filled plan.md: Technical Context
(static HTML5/CSS3/JS ES2020+, Tailwind Play CDN v3 + FontAwesome cdnjs + Google Fonts, GitHub Pages,
<500KB gzip / Lighthouse ≥90 budgets), Constitution Check table covering all 6 principles + technical
constraints → PASS pre-design, plus a post-design re-check → PASS (no violations; Complexity Tracking empty).
Phase 0 research.md: 11 decisions (D1 static three-file deploy, D2 Tailwind Play CDN + style.css layer,
D3 wa.me pattern with CONFIG-rewrite + plain-href no-JS fallback, D4 client-side COD validation → message,
D5 fonts display=swap, D6 FontAwesome as stylesheet asset, D7 accessible accordion/dialog, D8 package→form
pre-select with reduced-motion guard, D9 CSS-first smooth scroll, D10 WebP/lazy images, D11 checklist-based
verification) — 0 NEEDS CLARIFICATION remaining. Phase 1: data-model.md (6 entities + UI state machine),
contracts/whatsapp-message.md (T1–T3 fixed message templates), contracts/cod-order-form.md (fields,
validation, states), quickstart.md (local run, GitHub Pages deploy, 6-gate checklist), and
`update-agent-context.ps1 -AgentType opencode` created AGENTS.md. Stopped per outline — tasks.md belongs to
/sp.tasks.

## Outcome

- ✅ Impact: Plan complete and constitution-compliant; all artifacts generated for Phase 2
- 🧪 Tests: Constitution Check PASS ×2 (pre/post design); 0 unresolved clarifications (N/A for code tests)
- 📁 Files: specs/001-shilajeet-landing-page/{plan.md, research.md, data-model.md, quickstart.md, contracts/whatsapp-message.md, contracts/cod-order-form.md}, AGENTS.md, this PHR
- 🔁 Next prompts: /sp.tasks 001-shilajeet-landing-page (then /sp.red → /sp.green implementation)
- 🧠 Reflection: No backend means the "API contract" phase maps cleanly onto the WhatsApp message format + form contract — documenting that substitution explicitly kept the contract step honest; the constitution's single-config-point vs no-JS-href tension needed the dual-strategy (static href + CONFIG rewrite) worked out in research D3.

## Evaluation notes (flywheel)

- Failure modes observed: setup-plan.ps1 emitted an escaped-HTML warning line before JSON but still parsed cleanly; update-agent-context.ps1 auto-generated AGENTS.md with generic backend/frontend + npm boilerplate that does not match this static site (candidate for manual cleanup between its MANUAL ADDITIONS markers)
- Graders run and results (PASS/FAIL): Constitution Check PASS (pre + post); NEEDS CLARIFICATION = 0 PASS
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): manually correct the generated AGENTS.md "Project Structure"/"Commands" sections to reflect the static three-file layout before implementation
