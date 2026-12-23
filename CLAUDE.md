# CLAUDE.md — My Portfolio

> **Purpose:** Operating instructions and durable project context for Claude Code. Keep this file concise (target: under 5,000 tokens). Put detailed reference material and history in `docs/` rather than expanding this file.

## 1. Project Overview

**Project name:** `my-portfolio`  
**Product:** Personal portfolio website  
**Primary audience:** Technical recruiters, engineering managers, and potential collaborators.  
**Primary positioning:** DevOps / Site Reliability Engineering (SRE), with emphasis on Kubernetes, cloud infrastructure, Infrastructure as Code, CI/CD, automation, and observability.

Build a fast, accessible, responsive, professional portfolio that communicates the owner's technical strengths, practical experience, project outcomes, and contact details. The site must include a discreet, securely authenticated owner/admin area where the owner can create, read, update, publish/unpublish, reorder, and delete portfolio content without editing code. Deploy the production application on Hostinger. Keep the site easy to maintain as skills, projects, and career goals change.

### Main outcomes

1. Make the owner's role focus and value clear within the first screen.
2. Present experience and projects as credible engineering case studies, not just lists of tools.
3. Make the resume and contact path easy to find.
4. Demonstrate good engineering practices through the website itself: typed code, accessibility, tests, CI, security, performance, and documentation.
5. Provide a private content-management workflow so routine portfolio updates do not require a code change or redeployment.
6. Keep hosting and maintenance straightforward. Avoid infrastructure or backend complexity that does not serve a real requirement.

### Initial website sections

- Home / hero: role headline, concise value proposition, primary calls to action.
- About: professional summary and engineering interests.
- Skills: grouped by discipline (Cloud, Containers, IaC, CI/CD, Observability, Scripting, Linux/Networking).
- Experience: roles, responsibilities, and verified outcomes.
- Projects: selected case studies with problem, architecture, implementation, trade-offs, and result.
- Learning & credentials: clearly distinguish formal certifications from completed courses or training.
- Resume: downloadable PDF, with an accessible HTML summary where practical.
- Contact: professional email and relevant professional links; include a form only when a reliable delivery mechanism is configured.

The initial release should prioritize a polished portfolio and a focused owner CMS. Do not build a general-purpose multi-tenant CMS, public user accounts, comments, or an analytics dashboard.

## 2. Proposed Industry Tech Stack

Use this stack unless a documented technical reason justifies a change:

| Area | Default | Guidance |
|---|---|---|
| Framework | Next.js (App Router) | Use server components by default; add client components only for interactivity. |
| Language | TypeScript (strict) | Avoid `any`; define explicit types for content and component props. |
| UI | React | Prefer small, reusable, composable components. |
| Styling | Tailwind CSS | Use design tokens/CSS variables for colors, spacing, and themes. |
| Components | Accessible headless primitives; shadcn/ui where useful | Do not add a component library for components that are trivial to build accessibly. |
| Icons | Lucide React | Use icons consistently and provide accessible labels when needed. |
| Content database | Hostinger MySQL (MariaDB-compatible) | Store editable portfolio content and admin account data; never store changing content only in source files. |
| ORM / migrations | Prisma | Use schema migrations committed to Git; apply production migrations with `prisma migrate deploy`. |
| Admin authentication | Better Auth with Prisma adapter (or an equivalent maintained solution if compatibility testing requires a change) | Email/password for one owner account; no public registration. Use secure server-managed sessions. |
| Input validation | Zod | Validate every admin mutation on the server, not only in browser forms. |
| Media | Image/file URLs initially; add Cloudinary or S3-compatible storage only if upload UI is required | Never rely on an ephemeral deployment filesystem for uploads. |
| Forms | Next.js Route Handler or Server Action + validated email-provider adapter | Do not expose credentials or rely on client-side-only validation. Configure a provider before enabling a live form. |
| Unit/component tests | Vitest + React Testing Library | Test behavior and important content contracts. |
| End-to-end tests | Playwright | Cover public visitor journeys and protected admin CRUD/auth flows. |
| Code quality | ESLint + Prettier | Run checks locally and in CI. |
| CI/CD | GitHub Actions | Validate pull requests and production builds. Hostinger handles deployment from the selected Git branch. |
| Hosting | Hostinger Node.js Web App hosting | Deploy the full-stack Next.js server runtime; do not use static-only hosting for authenticated admin actions. |
| Version control | Git + GitHub + GitLab | GitHub is canonical; GitLab is a secondary mirror/backup unless a later decision documents another use. |
| Package manager | npm | Commit `package-lock.json` and use `npm ci` in CI and deployments. |

### Stack rules

- Use currently supported, mutually compatible stable releases when initializing or upgrading dependencies. Do not pin versions in this document; record material version choices in `docs/decisions.md` and the lockfile.
- The owner CMS is a required feature, so a database and authentication are required. Keep them inside the Next.js application; do not introduce a separate backend unless a real constraint requires it.
- Use MySQL/MariaDB through Prisma for durable content and admin data. Keep database access in server-only modules.
- Avoid unnecessary client-side JavaScript. Prefer server components for public content and use client components only for interactive editing controls.
- Do not use Git-tracked JSON/MDX files as the source of truth for content managed through the admin UI. Seed data may be used for initial setup and tests only.
- Do not add dependencies for functionality that can be implemented cleanly with the existing stack.
- Do not add Docker solely for appearance. Add a Dockerfile only if containerized deployment, reproducible environments, or a genuine operational requirement calls for it.

## 3. Architecture and Repository Conventions

Keep a clear separation between routes, reusable UI, content, and shared utilities. Adapt the exact structure to the generated Next.js project, but aim for this organization:

```text
my-portfolio/
├── CLAUDE.md
├── README.md
├── docs/
│   ├── architecture.md
│   ├── decisions.md
│   ├── progress.md
│   ├── known_issues.md
│   ├── testing.md
│   ├── admin_cms.md
│   └── deployment.md
├── public/
│   ├── images/
│   └── resume/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   ├── (owner)/
│   │   └── api/
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── content/
│   ├── lib/
│   │   ├── auth/
│   │   ├── db/
│   │   └── validation/
│   └── types/
├── tests/
└── .github/workflows/
```

### Naming and code style

- React components and types: `PascalCase` (for example, `ProjectCard`, `Project`).
- Variables, functions, and hooks: `camelCase` (hooks start with `use`).
- Constants: `UPPER_SNAKE_CASE` only for true constants; otherwise use `camelCase`.
- Files: follow the conventions generated by the framework; use clear, consistent names.
- Prefer named exports for reusable components and utilities unless the framework requires a default export (such as route pages/layouts).
- Keep components focused. Extract repeated patterns, but do not create abstractions for one-off trivial markup.
- Keep content out of large JSX blocks. Read owner-managed public content through typed server-side data-access functions backed by Prisma.
- Handle loading, empty, error, and invalid states where applicable.
- Add comments to explain non-obvious reasoning, not to restate code.
- Do not silence TypeScript or lint errors with broad disables. Use narrow, documented exceptions only when necessary.

## 4. Content Accuracy and Portfolio Standards

The portfolio is a professional representation of the owner. Accuracy is more important than marketing language.

- Never invent employers, job titles, dates, certifications, responsibilities, project ownership, performance figures, or business impact.
- Treat all metrics as unverified until the owner confirms the measurement, baseline, period, and personal contribution.
- Clearly distinguish production experience, lab work, proof-of-concept work, and learning exercises.
- Clearly distinguish completed training/coursework from earned certifications. A course completion is not a certification.
- Describe team outcomes accurately; do not imply sole ownership when the work was collaborative.
- Use concise, outcome-oriented project case studies. Explain the problem, constraints, architecture, implementation, decisions, validation, and result.
- Use only approved personal contact details and professional profile URLs. Do not commit private phone numbers, home addresses, credentials, or other sensitive information.
- Obtain permission before publishing employer/customer names, internal diagrams, screenshots, infrastructure addresses, logs, source code, or confidential operational details. Anonymize where appropriate.
- Ensure resume claims and website content remain consistent.

Potential case-study themes to evaluate (publish only after validating details and removing confidential information): Kubernetes access control and namespace isolation; infrastructure automation with Terraform; monitoring and observability with Prometheus/Grafana/Zabbix; private-cloud or KVM operations; and CI/CD or deployment automation.

## 5. Owner Admin Area and Content Management

The owner CMS is required in the first release. Provide a discreet login route (initial suggestion: `/studio`) that is absent from public navigation, footer, and sitemap. An obscure URL or `noindex` is not security: all access and mutations require server-side authentication and authorization.

### Owner CRUD scope

The owner can create, view, edit, publish/unpublish, reorder, and delete:

- Profile/About and homepage hero content.
- Skills and categories.
- Work experience, responsibilities, achievements, and dates.
- Projects/case studies, slugs, summaries, architecture, technology tags, outcomes, links, images, and featured status.
- Education, certifications, courses, resume reference, social/contact links, and SEO settings.

The public site reads only published records from the database. Draft content must not leak through pages, APIs, metadata, or the sitemap. After saves, publishing, or deletion, revalidate affected public pages so updates appear without a code deployment.

### Authentication and security

- Start with one owner account. Disable public sign-up and role selection. Provision the initial owner through a documented one-time seed/CLI process; never hard-code credentials.
- Use Better Auth (or a maintained equivalent) with Prisma. Require server-side session and owner checks on every admin page, Route Handler, Server Action, and upload/mutation endpoint. Client-side guards alone are insufficient.
- Use secure password hashing, HTTPS, HTTP-only/SameSite cookies, a strong secret stored in Hostinger environment variables, session expiry/revocation, logout, login throttling, generic failure messages, and CSRF/session-fixation protections. Add MFA if practical.
- Keep admin routes out of the sitemap and mark them `noindex` as extra privacy measures only. Record content changes in an audit log (action, entity, ID, timestamp, admin ID), never secrets.

### Data and media integrity

- Model content in Prisma with stable IDs, unique slugs where needed, timestamps, publish state, sort order, constraints, and indexes.
- Validate every mutation server-side with Zod. Sanitize Markdown/rich text before rendering; prevent stored XSS. Confirm destructive actions and use transactions for related changes.
- Initially manage image and resume URLs/references. If upload UI is added, use persistent external storage or a documented Hostinger persistent-storage option—never the build folder or ephemeral app filesystem. Restrict uploads to the owner and validate type/size/content.
- Keep this a focused single-owner CMS, not a multi-tenant page builder or arbitrary HTML/code editor.

See `docs/admin_cms.md` for the detailed schema, screens, and acceptance tests.

## 6. UX, Accessibility, SEO, and Performance

- Design mobile-first and test at common mobile, tablet, and desktop widths.
- Use semantic HTML, keyboard-accessible navigation, visible focus states, sufficient contrast, descriptive link text, and meaningful image alt text.
- Respect reduced-motion preferences. Animation must not obstruct content or navigation.
- Provide a consistent visual system for typography, spacing, colors, borders, and interactive states.
- Avoid layout shifts; specify image dimensions/aspect ratios and optimize image formats and sizes.
- Set page titles, descriptions, canonical URLs, Open Graph metadata, favicon, sitemap, and `robots.txt` as appropriate.
- Use structured data only when it accurately represents the owner and site.
- Keep the initial page fast: minimize third-party scripts, heavy animation, oversized assets, and unnecessary client components.
- Do not add analytics or tracking without an explicit requirement and appropriate privacy disclosure/consent where applicable.
- Validate links, downloadable resume behavior, metadata, and 404 handling before release.

## 7. Security and Configuration

- Never commit secrets, API keys, tokens, private certificates, or `.env` files.
- Provide `.env.example` with variable names and safe placeholder values only.
- Validate and sanitize all untrusted form input on the server; apply sensible rate limiting and spam protection before public launch.
- Keep dependencies updated and review security advisories before upgrades.
- Use secure headers and platform-supported protections where practical.
- Restrict CORS and external resource access to what the application actually needs.
- Do not expose server-only environment variables to browser code. Only use the framework's public-variable prefix for genuinely public values.
- Do not log personal form submissions or secrets unnecessarily.

## 8. Git Workflow, CI/CD, and Hostinger Deployment

### GitHub and GitLab

- GitHub is the canonical private repository for code, pull requests, issues, releases, and CI. GitLab is a secondary one-way mirror/backup of the default branch and tags, using supported mirroring or documented automation.
- Do not develop independently on both platforms or run competing pipelines. Keep short-lived feature branches and merge through pull requests. Protect `main` with required CI checks; disallow force-pushes and direct pushes.
- Never commit database content, uploaded media, secrets, backups, or runtime files.

### GitHub Actions

Run CI for pull requests and relevant pushes: `npm ci`, lint, typecheck, unit/component tests, Playwright smoke tests where practical, Prisma schema validation, and production build. Require passing checks before merging to `main`.

Use Hostinger's native Git integration to deploy `main` after merge. Do not build a duplicate Actions deployment pipeline unless a documented Hostinger limitation requires it. If Actions later triggers deployment, use documented APIs, least-privilege secrets, and protected production environments.

### Hostinger production

- Deploy full-stack Next.js as a **Hostinger Node.js Web App**, not static export; the CMS needs server runtime, database access, and authenticated server actions.
- Hostinger documents Next.js and GitHub/GitLab repository deployment with automatic redeployment on pushes. Connect the canonical GitHub repository and production branch; verify current build/runtime settings in hPanel before release.
- Select a supported Node.js LTS version compatible with the locked Next.js/Prisma versions. Configure production variables in Hostinger, never Git. Document variable names only (`DATABASE_URL`, auth secret, canonical site URL, and optional media credentials).
- Use Hostinger MySQL (MariaDB-compatible) with Prisma unless a tested limitation requires an external database. Follow Hostinger's current connection guidance; when manually configuring a local MySQL connection, Hostinger specifies `127.0.0.1`. Prefer the connection string provided by Hostinger.
- Generate Prisma Client during install/build as needed. Pin compatible exact `prisma` and `@prisma/client` versions and ensure the CLI is available during build. Apply committed production migrations with `prisma migrate deploy`; never use development reset commands in production.
- Configure domain, HTTPS, environment variables, runtime logs, database backups, and rollback steps. Test public and admin flows on a temporary domain before production DNS cutover. Back up before risky schema changes and use backward-compatible migrations where practical.

Record actual repository URLs, branch, Hostinger build/start settings, environment variable names, migrations, backup, deploy, and rollback steps in `docs/deployment.md`.

## 9. Development and Verification Workflow

Before editing, read this file and relevant `docs/`, inspect the repository and recent changes, and identify affected routes/data/tests. State assumptions rather than inventing behavior.

For each meaningful change: implement the smallest complete solution; add/update tests; run lint, typecheck, unit tests, relevant E2E tests, and production build; review the diff for secrets, dead code, accessibility issues, and unnecessary dependencies; update affected documentation. `package.json` scripts are the command source of truth; document missing scripts in `README.md`.

### Minimum release checks

- [ ] Build, lint, TypeScript, unit tests, and relevant Playwright tests pass.
- [ ] Responsive layout, keyboard access, focus states, and reduced motion are checked.
- [ ] Navigation, links, resume, metadata, sitemap, robots, and 404 behavior are verified.
- [ ] Admin login and every mutation require server-side owner authorization; public registration is disabled.
- [ ] Draft content is private; published updates appear after CMS changes.
- [ ] Login throttling, secure cookies, logout/session revocation, and audit logging are tested.
- [ ] Migrations, database backup/restore, Hostinger deployment, and rollback are documented/tested.
- [ ] No secrets, placeholder copy, or confidential employer/customer information remain.

## 10. Documentation and Project Memory

Keep `CLAUDE.md` as stable operating instructions (target under 5,000 tokens), not a project history. Move detailed reference material into `docs/`.

Maintain:
- `docs/architecture.md`: routes, components, rendering, integrations, and deployment topology.
- `docs/decisions.md`: significant decisions, date, context, options, and consequences.
- `docs/progress.md`: milestone history and current status, newest first.
- `docs/known_issues.md`: reproducible bugs, severity, workaround, and next action.
- `docs/testing.md`: test strategy, commands, coverage, and gaps.
- `docs/admin_cms.md`: owner auth, CRUD scope, data model, publishing, and CMS tests.
- `docs/deployment.md`: Hostinger, Git providers, CI/CD, environment variable names, database migrations/backups, release, and rollback.
- `session_summary.md` (optional, repository root): latest session handoff only.

Update `CLAUDE.md` only when durable instructions or architecture change. Update progress after milestones, decisions after material technical choices, known issues when bugs are found, and summaries with exact changed files and test outcomes. Avoid duplication; never claim an unrun test passed.

## 11. Session Workflow for Claude Code

### Start

1. Read `CLAUDE.md`, `docs/progress.md`, and only the relevant reference files.
2. Read `session_summary.md` only when it helps resume the last task.
3. Check Git status/recent commits; identify the current milestone and next scoped task.

Load context selectively:

```text
@CLAUDE.md
@docs/progress.md
@session_summary.md
```

### During work

- Make small, reviewable changes and record important decisions, files, commands, results, and blockers.
- Use `/compact` when context is large or before a substantial task switch. Focus the summary on current implementation, changed files, APIs, decisions, test results, and unresolved tasks. Do not compact on a fixed message count.
- Use `/clear` only for an intentional reset; project memory belongs in repository files.

### End

1. Update `docs/progress.md` after meaningful progress.
2. Update `session_summary.md` with the latest goal, completed work, files, decisions, commands/results, incomplete tests, and next task.
3. Update `known_issues.md` or other canonical docs where appropriate. Do not claim unfinished work is complete.

Suggested summary structure:

```markdown
# Session Summary — YYYY-MM-DD
## Goal
## Completed
## Important Files / Changes
## Decisions
## Commands and Test Results
## Known Issues / Incomplete Tests
## Next Task
```

## 12. Current Project Status

This is the initial project brief. Do not assume the repository has been scaffolded or that any feature, test, integration, or deployment already exists.

**Initial phase:** Requirements confirmation and project bootstrap.  
**Confirmed constraints:** Hostinger production hosting; GitHub canonical repository; GitLab secondary mirror; GitHub Actions for CI; private owner-only admin CMS backed by a database.  
**Next recommended tasks:**

1. Inspect the actual Hostinger plan and confirm Node.js Web App and MySQL availability/resource limits.
2. Confirm the portfolio content, visual direction, domain, owner email, and public contact links.
3. Create `docs/architecture.md`, `docs/admin_cms.md`, `docs/deployment.md`, `docs/decisions.md`, `docs/progress.md`, `docs/known_issues.md`, and `docs/testing.md`.
4. Scaffold the Next.js app, Prisma schema, owner authentication, and initial GitHub Actions CI workflow.
5. Configure the GitLab mirror and Hostinger test deployment only after the local build and CI checks pass.
6. Build the public portfolio and owner CMS in small tested milestones; do not publish unverified profile or work-history claims.

When a task is ambiguous, choose the simplest solution consistent with this brief, state the assumption, and avoid adding optional infrastructure before it is needed.
