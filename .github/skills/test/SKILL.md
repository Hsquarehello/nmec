---
name: test
description: Select, write, and run a small, high-value set of behavior-focused tests for changed project code.
---

# Project Testing Skill

Use this skill when adding or changing tests for the Nickel Monastic Education Centre website. Keep tests focused on observable behavior, project requirements in `spec.md`, and regressions introduced by the change.

## Before writing tests

1. Read `spec.md` and `.github/copilot-instructions.md`.
2. Inspect the repository state, changed files, existing tests, nearby test helpers, package manifest, lockfile, and test scripts. This repository may still be at the specification stage; do not assume application code, dependencies, test configuration, services, or commands exist.
3. Identify the externally observable behavior that changed and the smallest test layer that can prove it. Extend an existing test or helper when appropriate; do not create a duplicate suite.
4. Confirm the behavior is required or implemented. Do not invent business rules to make a test pass. Ask for clarification when implementation and specification conflict or the expected behavior is ambiguous.

## Choose the smallest useful test set

- Prefer a few representative cases that would fail if the behavior regressed.
- Cover the success path and the most consequential boundary or failure case.
- Test inputs, outputs, rendered behavior, authorization results, or persisted state—not private implementation details, call counts, incidental CSS, or framework behavior.
- Avoid exhaustive permutations, redundant snapshots, tests of constants or trivial accessors, and tests added only to increase coverage.
- Keep tests deterministic, isolated, readable, and fast. Use existing fixtures, factories, mocks, and setup conventions.
- Mock external boundaries when testing local behavior; do not mock the function or rule the test is intended to verify.
- Do not add testing dependencies, services, configuration, or broad refactors unless explicitly requested.

## Select a test layer

### Vitest: unit and server logic

Use Vitest for focused pure logic and server-side behavior, such as:

- Input schemas, slug normalization, localization fallback, and small DTO mapping.
- Publication validation and filtering.
- Authorization helper outcomes when the project exposes a testable boundary.
- Image metadata, count, and size validation.

Keep test inputs explicit. For validation, include a valid baseline plus a small number of cases for missing, malformed, or over-limit data.

### React Testing Library: component behavior

Use React Testing Library for user-visible component interactions:

- Render by accessible role and name; interact as a visitor or administrator would.
- Check labels, validation feedback, empty/loading/error states, and keyboard-relevant behavior when affected.
- Prefer assertions on visible output and resulting behavior over component state, implementation selectors, or snapshots.
- Do not add component tests for static markup when a server or unit test is the more direct proof.

### Integration tests: actions, handlers, and database behavior

Use the repository's existing integration-test setup when a change crosses server, database, authentication, or provider boundaries:

- Verify each sensitive Server Action or protected Route Handler rejects unauthenticated or unauthorized requests independently of route/layout protection.
- Test publication visibility through public data-access functions: drafts and unpublished albums must not be returned publicly.
- Test mutation rules such as required fields, unique slugs, category deletion constraints, and image ordering at the boundary that enforces them.
- Verify transactions or cleanup behavior when a change can leave related records or media inconsistent.
- Exercise real database constraints with an isolated test database when configured. Do not rely only on application validation to prove a database constraint.
- Never point tests at production or run destructive/reset operations against an unknown database.

### Playwright: critical end-to-end flows

Use Playwright only for important user journeys or behavior that unit/integration tests cannot confidently cover. Keep the E2E set small:

- Locale switching from a nested route and the resulting locale/content fallback.
- A critical admin journey such as login, a content mutation, publication visibility, and logout, when those features exist.
- A representative upload flow when the upload integration is configured; avoid making ordinary tests depend on live Cloudinary credentials or external network access.

Prefer stable accessible locators and assert visible outcomes. Avoid duplicating every lower-level validation case in the browser suite.

## Project-specific priorities

Choose relevant items only when the changed code implements them:

1. **Authentication and authorization:** denied access for anonymous/non-admin users; protected operations enforce authorization at the action, handler, or data-access boundary.
2. **Bilingual behavior:** locale routes use `my` and `en`; missing English database content falls back to Myanmar; UI dictionary keys have parity; locale switching preserves the current page and relevant query parameters.
3. **Validation and content lifecycle:** Myanmar-required fields, unique slugs, draft versus published rules, and `eventDate` optional for drafts but required for published activities.
4. **CRUD and database integrity:** create/update/delete behavior, duplicate slugs, category deletion while in use, foreign-key constraints, image ownership/order, and transaction behavior.
5. **Publication filtering:** public reads exclude drafts/unpublished content; admin reads may include drafts only when authorized.
6. **Cloudinary media:** unauthorized upload requests fail; unsupported file types and files over 5 MB fail; an activity allows at most 10 images including its cover; an album allows at most 40 images; public IDs, ordering, and cleanup follow the implemented behavior.
7. **UI behavior:** accessible labels, useful error states, keyboard interaction, and responsive-critical behavior where the change affects them.

These are specification priorities, not permission to assume the corresponding feature or test infrastructure is already implemented. Follow the actual code and current `spec.md`; if behavior differs from the specification, report the discrepancy rather than silently changing the requirement.

## Run and report tests

1. Read the manifest and existing scripts before choosing a command. Use the repository's package manager and configured test runner; do not invent commands or install missing tools.
2. Run the narrowest relevant test file or selector first. Run related focused checks together only if the existing runner supports them. Run broader suites only when required by the change or when focused results indicate risk.
3. Report the exact checks run and whether they passed. For failures, give a concise explanation, identify the affected behavior, and distinguish test failures from environment/setup blockers.
4. Never claim an unrun test passed. If tests cannot run because the project lacks configuration or dependencies, say so and describe the missing prerequisite without creating setup files unless asked.
5. Do not modify application code merely to make a test pass unless the task also requests fixing the behavior; report discovered defects clearly.

## Examples

**Good:** For a change to activity publishing validation, extend the existing validation test with a draft lacking `eventDate` that succeeds and a published activity lacking `eventDate` that fails.

**Avoid:** Adding a large matrix for every optional field, snapshotting the full form, and duplicating the same cases in Vitest, component tests, and Playwright.

**Good:** For category deletion behavior, test that a referenced category is retained and a clear failure is returned; add a database integration assertion only if the configured test database can verify the actual foreign-key/delete constraint safely.

**Avoid:** Mocking away the database constraint and claiming that proves referential integrity.
