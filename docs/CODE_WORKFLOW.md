# Code Workflow

This document describes how code changes move from idea to production in the
fleet-management repository.

## 1. Branching
- `main` is the protected, always-releasable branch. Never push to it directly.
- Create a branch from an up-to-date `main` for every change:
  - `feat/<short-description>` – new features
  - `fix/<short-description>` – bug fixes
  - `docs/<short-description>` – documentation only
  - `chore/<short-description>` – tooling, dependencies, refactors
- Keep branches short-lived and focused on one concern.

## 2. Development
1. Read the task and its acceptance criteria before starting.
2. Pull the latest `main` and branch from it.
3. Make small, logically separate commits.
4. Add or update tests and documentation alongside the code.
5. Run linting and the test suite locally before pushing.

## 3. Commit Messages
Use the Conventional Commits style:

```
<type>(<optional scope>): <summary in imperative mood>

<optional body explaining what and why>
```

Types: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `ci`.

## 4. Pull Requests
- Push the branch and open a PR targeting `main`.
- The description should state the purpose, summary of changes, how it was
  tested, and link the related task or issue.
- Keep PRs small enough to review in one sitting.
- Mark work in progress as a draft PR.

## 5. Code Review
- At least one approving review is required before merge.
- Reviewers check correctness, readability, test coverage, security, and
  adherence to acceptance criteria.
- Authors respond to every comment and push follow-up commits; avoid
  force-pushing after review has started.

## 6. Continuous Integration
Every PR must pass automated checks before merging:
- Lint / formatting
- Unit and integration tests
- Build

## 7. Merging
- Merge only when reviews are approved and CI is green.
- Prefer squash merge to keep `main` history clean.
- Delete the branch after merging.

## 8. Release
- Releases are cut from `main` and tagged using semantic versioning
  (`vMAJOR.MINOR.PATCH`).
- Maintain a changelog of notable changes per release.
- Hotfixes follow the same flow using a `fix/` branch, with expedited review.

## 9. Definition of Done
- Acceptance criteria met
- Tests added and passing
- Documentation updated
- PR reviewed and approved
- CI green and merged to `main`
