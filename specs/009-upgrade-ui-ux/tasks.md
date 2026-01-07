---
description: "Task list for feature implementation"
---

# Tasks: Upgrade UI/UX for Docusaurus-based book_frontend

**Input**: Design documents from `specs/009-upgrade-ui-ux/`
**Prerequisites**: plan.md, spec.md, research.md

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- Paths shown below are relative to the repository root.

---

## Phase 1: Setup (Foundational)

**Purpose**: Install and configure Playwright for visual regression testing. This is a foundational step for validating UI/UX changes.

- [x] T001 Install Playwright and its dependencies (`@playwright/test`) in `front_book/package.json`.
- [x] T002 Create and configure `front_book/playwright.config.ts` for Docusaurus, including basic test setup.

---

## Phase 2: User Story 1 - Enhanced Reading Experience (Priority: P1) 🎯 MVP

**Goal**: Provide a modern, clean, and readable UI with improved typography, layout, and navigation on both desktop and mobile.

**Independent Test**: A user can navigate to any chapter on the `book_frontend` site (on desktop, tablet, and mobile) and observe improved readability, clear typography, and an intuitive layout. The content should be presented professionally without visual distractions.

### Implementation for User Story 1

- [x] T003 [P] [US1] Configure Docusaurus theme colors (primary, secondary, background, text) in `front_book/docusaurus.config.ts`.
- [x] T004 [P] [US1] Implement custom CSS for improved typography (fonts, line height, letter spacing, heading styles) in `front_book/src/css/custom.css`.
- [x] T005 [P] [US1] Optimize content layout, width, and margins for readability using CSS in `front_book/src/css/custom.css`.
- [x] T006 [P] [US1] Enhance sidebar styling for usability and aesthetics in `front_book/src/css/custom.css` (or `front_book/src/theme`).
- [x] T007 [P] [US1] Enhance navbar styling for usability and aesthetics in `front_book/src/css/custom.css` (or `front_book/src/theme`).
- [x] T008 [P] [US1] Implement responsive design adjustments for optimal display on desktop, tablet, and mobile in `front_book/src/css/custom.css`.

---

## Phase 3: User Story 2 - Maintainable and Compatible UI (Priority: P2)

**Goal**: Ensure the UI/UX upgrade is fully compatible with the Docusaurus theming system and leaves core content unchanged.

**Independent Test**: A developer can apply a custom Docusaurus theme or configuration change to the `book_frontend` site, and the upgraded UI/UX remains consistent and functional without requiring extensive rework. Core Markdown content files should remain untouched.

### Implementation for User Story 2 & Validation

- [ ] T009 [P] [US2] Capture initial "golden" screenshots of key Docusaurus pages (homepage, a doc page, a blog post) using Playwright. Store them in `front_book/tests/visual-regression/snapshots/`.
- [ ] T010 [US2] Add a Playwright test to compare current page screenshots against the "golden" snapshots, implementing visual regression testing in `front_book/tests/visual-regression/visual.spec.ts`.
- [ ] T011 [US2] Add a check or manual step to verify core Markdown content files (`front_book/docs/**/*.md`) remain unchanged by UI/UX modifications.

---

## Phase 4: Polish & Cross-Cutting Concerns

**Purpose**: Final checks and validation of the integrated UI/UX.

- [ ] T012 Run quickstart.md validation by starting the development server and verifying the new UI/UX appears correctly across various devices and browsers.

---

## Dependencies & Execution Order

### Phase Dependencies

-   **Setup (Phase 1)**: No dependencies - can start immediately.
-   **User Story 1 (Phase 2)**: Depends on Setup completion.
-   **User Story 2 (Phase 3)**: Depends on User Story 1 completion (to have a UI to test).
-   **Polish (Phase 4)**: Depends on User Story 2 completion.

### Within Each User Story

-   For User Story 1, tasks T003-T008 are largely independent and can be parallelized.
-   For User Story 2, T009 must precede T010.

### Parallel Opportunities

-   Tasks T003 through T008 can be performed in parallel.
-   Task T009 (capture golden screenshots) and T011 (content check) can be performed in parallel with or after the visual implementation.

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1.  Complete Phase 1: Setup.
2.  Complete Phase 2: User Story 1 (tasks T003-T008).
3.  **STOP and VALIDATE**: Test User Story 1 independently by running the Docusaurus server (`npm start`) and visually inspecting the UI/UX changes.
4.  Optionally, capture initial golden screenshots (T009) to establish a baseline.
5.  Deploy/demo if ready.

### Incremental Delivery

1.  Complete Setup (Phase 1).
2.  Add User Story 1 implementation (Phase 2).
3.  Add User Story 2 (Phase 3) for validation.
4.  Complete Polish (Phase 4).

### Parallel Team Strategy

With multiple developers:

1.  Team completes Setup (Phase 1) together.
2.  Once Setup is done:
    -   Developer A: Focuses on typography and layout (T003-T005).
    -   Developer B: Focuses on sidebar, navbar, and responsiveness (T006-T008).
    -   Developer C: Focuses on setting up and running visual regression tests (T009, T010) and content verification (T011).

---

## Notes

-   [P] tasks = different files, no dependencies
-   [Story] label maps task to specific user story for traceability
-   Each user story should be independently completable and testable
-   Verify tests fail before implementing
-   Commit after each task or logical group
-   Stop at any checkpoint to validate story independently
-   Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
