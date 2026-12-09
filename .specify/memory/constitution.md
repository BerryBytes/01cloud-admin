# 01Cloud Admin Constitution

This constitution records how 01Cloud Admin is already built and the rules every change follows.
It applies to all specs, plans, tasks and code produced for this repository.

## Core Principles

### I. Established Stack First

- New code MUST use the existing stack: React 16 in JavaScript, Material-UI v4, Redux with
  redux-saga, React Router v5 and i18next, built with Vite 8 on Node.js 26 LTS
  (pinned in `.nvmrc`).
- New code MUST follow the existing layout in `src/`:
  - feature screens go in `pages/<area>/`, with their actions, reducers and sagas in
    `pages/<area>/redux/`;
  - reusable UI goes in `components/`, app shell and layout in `containers/`;
  - API setup goes in `services/`, endpoints and paths in `constants/`, helpers in `helpers/`;
  - the theme lives in `theme/`.
- Tables MUST use the shared `components/muidatatable/DataTable` (mui-datatables). Charts MUST
  use the libraries already in use (chart.js 2 through react-chartjs-2, and ApexCharts).
- Adding another UI framework, state library, router, chart or table library, or build tool
  MUST go through a constitution amendment.

Rationale: a single, predictable stack keeps the codebase (about 470 source files) reviewable
and lets any contributor find and change code quickly.

### II. Tests Accompany Every Change (NON-NEGOTIABLE)

- Every feature and bug fix MUST ship with Jest tests. Test files sit next to the code under
  test as `<Name>.test.js` and are written with Enzyme or React Testing Library.
- `npm test` MUST pass before a change is merged.
- Tests MUST NOT be deleted, skipped or weakened to make a change pass. A stale test is fixed
  so that it asserts the intended behaviour.
- Existing `data-test` attributes MUST be kept, because tests select elements by them.

Rationale: the admin panel manages real users, billing, clusters and resources, so regressions
are costly. The test suite is the main safety net.

### III. Quality Gates

- `npm run lint` (ESLint 9 flat config) MUST report 0 errors.
- `npm run build` MUST succeed.
- All three Docker builds MUST succeed: `docker build --target lint .`,
  `docker build --target test .` and `docker build .`. The final image depends only on the
  build stage, so a plain `docker build .` does not run lint or tests.
- All hooks in `.pre-commit-config.yaml` MUST pass: the standard checks, codespell, gitleaks,
  stylelint and the trivy secret scan.

Rationale: automated gates catch defects before review and keep the main branch releasable.

### IV. Runtime Configuration and Security

- Environment-specific values come from `/config.js` through `window.config`. These include the
  REST API and socket endpoints, Auth0 settings and the console URL. They MUST NOT be hardcoded
  or baked into the bundle.
- In Kubernetes, `config.js` is mounted from a ConfigMap. The image MUST NOT ship one.
- Secrets, tokens and credentials MUST NOT be committed. `public/config.sample.js` holds only
  placeholders.
- Endpoints MUST be defined in `src/constants/endpoints.js`. HTTP calls MUST go through the
  shared axios setup in `src/services/configureAxios.js`, which handles auth headers,
  session expiry and retries.

Rationale: one image is deployed to several environments, and central request handling keeps
authentication and error behaviour consistent.

### V. Consistent UX, Theming and Internationalization

- User-facing text MUST use react-i18next translation keys, with entries in every locale under
  `src/locales/` (currently `en` and `hin`).
- Colours, spacing and typography MUST come from the theme in `src/theme/`: `theme.palette`, or
  the `--app-*` CSS variables in plain `.css` files. New hardcoded colours are not allowed.
- Every screen MUST work in both light and dark mode.
- Screens MUST reuse the shared building blocks in `src/components/`: toast, confirm and delete
  popups, loader, skeletons, `muidatatable/DataTable` and `dashboard/KpiCard`. One-off widgets
  are not allowed.

Rationale: shared components, theme tokens and translations give administrators a coherent
product in both colour modes.

### VI. Minimal, Current Dependencies

- New dependencies MUST be justified in the plan. Prefer the existing libraries and the
  platform.
- `package-lock.json` MUST be committed. Installs MUST use `npm ci` and MUST NOT need
  `--legacy-peer-deps` or `--force`.
- Deprecated packages SHOULD be upgraded or replaced rather than pinned. Any package knowingly
  kept on a deprecated line MUST be listed in the plan with its reason. The same applies to any
  entry in `overrides`.

Rationale: fewer, well-maintained dependencies mean fewer vulnerabilities and easier upgrades.

## Technology and Security Constraints

- Runtime: Node.js 26 LTS for development, CI and the Docker build stages.
- Browser support follows the `browserslist` entry in `package.json`.
- The production image serves the static `build/` output through nginx, using
  `nginx/default.conf`:
  - `index.html`, `config.js`, `meta.json` and `service-worker.js` are served with
    `Cache-Control: no-cache`;
  - `/assets/` is cached as immutable;
  - `public/service-worker.js` is a self-destroying worker and MUST stay deployed.
- Jest runs with `TZ=Asia/Kathmandu` (set in `jest.config.cjs`) so that date tests are
  deterministic.
- Known legacy constraints, kept until a dedicated migration spec: React 16, Material-UI v4,
  Enzyme with the React 16 adapter, chart.js 2 and mui-datatables 3.

## Development Workflow

- Work is done on short-lived branches and merged through pull requests.
- Commit messages follow Conventional Commits (`type(scope): summary`).
- Non-trivial features follow Spec Kit: `/speckit-specify` → (`/speckit-clarify`) →
  `/speckit-plan` → `/speckit-tasks` → (`/speckit-analyze`) → `/speckit-implement` →
  `/speckit-converge`. Each plan includes a Constitution Check against these principles.
- Reviewers verify the quality gates (Principle III) and the tests (Principle II) before
  approving.

## Governance

- This constitution supersedes ad-hoc practices. Where a guide or habit conflicts with it,
  the constitution wins.
- Amendments are made by a pull request that updates this file, explains the change and its
  impact, and bumps the version:
  - MAJOR for removing or redefining a principle;
  - MINOR for adding a principle or section, or materially expanding guidance;
  - PATCH for clarifications and wording.
- Every pull request review MUST confirm compliance. Any justified exception MUST be recorded
  in the plan's Complexity Tracking section.

**Version**: 1.0.0 | **Ratified**: 2026-12-09 | **Last Amended**: 2026-12-09
