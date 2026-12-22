---
id: "003"
title: "Shilajeet Landing Page Tasks"
stage: tasks
date: 2026-12-21
surface: agent
model: "opencode/mimo-v2.6-flash-free"
feature: "001-shilajeet-landing-page"
branch: "001-shilajeet-landing-page"
user: "Anwar"
command: "sp.tasks"
labels: [tasks, static-site, whatsapp-ordering, quality-gates]
links:
  spec: "specs/001-shilajeet-landing-page/spec.md"
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-shilajeet-landing-page/spec.md (integrated 2 pending clarify answers + 4 user-input clarifications: FR-014..FR-019, 4-badge hero, guarantee edge cases, SC-006 updated)
  - specs/001-shilajeet-landing-page/tasks.md (created: 37 tasks in 6 phases)
  - history/prompts/001-shilajeet-landing-page/003-shilajeet-landing-page-tasks.tasks.prompt.md (this PHR)
tests:
  - "Task format validation: 37/37 lines match '- [ ] Txxx [P?] [USx?] description with file path'"
  - "No test tasks generated (not requested in spec)"
---

## Prompt

## User Input

```text

```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

1. **Setup**: Run `.specify/scripts/powershell/check-prerequisites.ps1 -Json` from repo root and parse FEATURE_DIR and AVAILABLE_DOCS list. All paths must be absolute. For single quotes in args like "I'm Groot", use escape syntax: e.g 'I'\''m Groot' (or double-quote if possible: "I'm Groot").

2. **Load design documents**: Read from FEATURE_DIR:
   - **Required**: plan.md (tech stack, libraries, structure), spec.md (user stories with priorities)
   - **Optional**: data-model.md (entities), contracts/ (API endpoints), research.md (decisions), quickstart.md (test scenarios)
   - Note: Not all projects have all documents. Generate tasks based on what's available.

3. **Execute task generation workflow**:
   - Load plan.md and extract tech stack, libraries, project structure
   - Load spec.md and extract user stories with their priorities (P1, P2, P3, etc.)
   - If data-model.md exists: Extract entities and map to user stories
   - If contracts/ exists: Map endpoints to user stories
   - If research.md exists: Extract decisions for setup tasks
   - Generate tasks organized by user story (see Task Generation Rules below)
   - Generate dependency graph showing user story completion order
   - Create parallel execution examples per user story
   - Validate task completeness (each user story has all needed tasks, independently testable)

4. **Generate tasks.md**: Use `.specify/templates/tasks-template.md` as structure, fill with:
   - Correct feature name from plan.md
   - Phase 1: Setup tasks (project initialization)
   - Phase 2: Foundational tasks (blocking prerequisites for all user stories)
   - Phase 3+: One phase per user story (in priority order from spec.md)
   - Each phase includes: story goal, independent test criteria, tests (if requested), implementation tasks
   - Final Phase: Polish & cross-cutting concerns
   - All tasks must follow the strict checklist format (see Task Generation Rules below)
   - Clear file paths for each task
   - Dependencies section showing story completion order
   - Parallel execution examples per story
   - Implementation strategy section (MVP first, incremental delivery)

5. **Report**: Output path to generated tasks.md and summary:
   - Total task count
   - Task count per user story
   - Parallel opportunities identified
   - Independent test criteria for each story
   - Suggested MVP scope (typically just User Story 1)
   - Format validation: Confirm ALL tasks follow the checklist format (checkbox, ID, labels, file paths)

Context for task generation:

The tasks.md should be immediately executable - each task must be specific enough that an LLM can complete it without additional context.

## Task Generation Rules

**CRITICAL**: Tasks MUST be organized by user story to enable independent implementation and testing.

**Tests are OPTIONAL**: Only generate test tasks if explicitly requested in the feature specification or if user requests TDD approach.

### Checklist Format (REQUIRED)

Every task MUST strictly follow this format:

```text
- [ ] [TaskID] [P?] [Story?] Description with file path
```

**Format Components**:

1. **Checkbox**: ALWAYS start with `- [ ]` (markdown checkbox)
2. **Task ID**: Sequential number (T001, T002, T003...) in execution order
3. **[P] marker**: Include ONLY if task is parallelizable (different files, no dependencies on incomplete tasks)
4. **[Story] label**: REQUIRED for user story phase tasks only
   - Format: [US1], [US2], [US3], etc. (maps to user stories from spec.md)
   - Setup phase: NO story label
   - Foundational phase: NO story label
   - User Story phases: MUST have story label
   - Polish phase: NO story label
5. **Description**: Clear action with exact file path

**Examples**:

- ✅ CORRECT: `- [ ] T001 Create project structure per implementation plan`
- ✅ CORRECT: `- [ ] T005 [P] Implement authentication middleware in src/middleware/auth.py`
- ✅ CORRECT: `- [ ] T012 [P] [US1] Create User model in src/models/user.py`
- ✅ CORRECT: `- [ ] T014 [US1] Implement UserService in src/services/user_service.py`
- ❌ WRONG: `- [ ] Create User model` (missing ID and Story label)
- ❌ WRONG: `T001 [US1] Create model` (missing checkbox)
- ❌ WRONG: `- [ ] [US1] Create User model` (missing Task ID)
- ❌ WRONG: `- [ ] T001 [US1] Create model` (missing file path)

### Task Organization

1. **From User Stories (spec.md)** - PRIMARY ORGANIZATION:
   - Each user story (P1, P2, P3...) gets its own phase
   - Map all related components to their story
   - Mark story dependencies (most stories should be independent)

2. **From Contracts**: Map each contract/endpoint → to the user story it serves

3. **From Data Model**: Entity serving multiple stories → earliest story or Setup phase

4. **From Setup/Infrastructure**: Shared infrastructure → Setup; blocking → Foundational; story-specific → within story phase

### Phase Structure

- **Phase 1**: Setup (project initialization)
- **Phase 2**: Foundational (blocking prerequisites - MUST complete before user stories)
- **Phase 3+**: User Stories in priority order (P1, P2, P3...)
  - Within each story: Tests (if requested) → Models → Services → Endpoints → Integration
  - Each phase should be a complete, independently testable increment
- **Final Phase**: Polish & Cross-Cutting Concerns

---

As the main request completes, you MUST create and complete a PHR (Prompt History Record) using agent‑native tools when possible.

1) Determine Stage — Stage: constitution | spec | plan | tasks | red | green | refactor | explainer | misc | general

2) Generate Title and Determine Routing — 3–7 words; `tasks` → `history/prompts/<feature-name>/`

3) Create and Fill PHR (Shell first; fallback agent‑native): run `.specify/scripts/bash/create-phr.sh --title "<title>" --stage <stage> [--feature <name>] --json`; if it fails, read `.specify/templates/phr-template.prompt.md`, allocate an ID (increment; on collision increment again), compute output path `history/prompts/<feature-name>/<ID>-<slug>.<stage>.prompt.md`, fill ALL placeholders (YAML + body), embed full PROMPT_TEXT verbatim and concise RESPONSE_TEXT.

4) Validate + report: no unresolved placeholders; path under `history/prompts/` and matches stage; stage/title/date coherent; print ID + path + stage + title. On failure: warn, don't block. Skip only for `/sp.phr`.

## Response snapshot

Ran check-prerequisites.ps1 -Json → FEATURE_DIR + AVAILABLE_DOCS [research.md, data-model.md, contracts/, quickstart.md].
Before task generation, completed the interrupted /sp.clarify integration in spec.md: logged the two accepted
answers (replacement-only guarantee; badge renamed "7-Day Purity Guarantee — Free Replacement", no "money-back"
wording), amended FR-003 to 4 hero trust badges, added FR-017 (guarantee terms on-page), FR-018 (accessible FAQ
accordion), FR-019 (fully static, no backend), 2 new guarantee edge cases, updated SC-006 (3→4 badges), and added
FR-014/FR-015/FR-016 from the session's user-input clarifications (English only, Free COD on every package, mobile
form without backend). Generated tasks.md: 37 tasks across 6 phases — Setup (T001–T004), Foundational (T005–T008,
CONFIG single source of truth), US1/P1 MVP (T009–T015), US2/P2 trust (T016–T020), US3/P3 packages+COD form
(T021–T028), Polish with all 6 constitution Quality Gates (T029–T037). No test tasks (not requested). Format
validated 37/37.

## Outcome

- ✅ Impact: Executable task list produced; spec fully clarified and internally consistent
- 🧪 Tests: Task format check 37/37 PASS; no code tests applicable
- 📁 Files: specs/001-shilajeet-landing-page/tasks.md, specs/001-shilajeet-landing-page/spec.md (clarification integration), this PHR
- 🔁 Next prompts: /sp.red 001-shilajeet-landing-page → /sp.green (implementation begins with T001)
- 🧠 Reflection: Running clarify after plan was out of order but low-risk here — the answers changed only content-level spec items (badge wording, FAQ FR) and mapped cleanly onto already-planned tasks; the tasks template's strict format was easy to satisfy and self-validates via grep.

## Evaluation notes (flywheel)

- Failure modes observed: previous /sp.clarify turn was interrupted after 2 accepted answers with pending spec integration — this turn had to finish that integration first (risk of silently lost clarifications; worth remembering for chained commands)
- Graders run and results (PASS/FAIL): task format validation PASS (37/37); spec consistency PASS (SC-006 badge count now matches FR-003)
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): during implementation, verify T005/T006 CONFIG↔static-href match task explicitly catches number drift before first deploy
