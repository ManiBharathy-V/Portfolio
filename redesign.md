# Task: Modernize the Existing Portfolio UI/UX

Act as a Senior Product Designer and Senior Frontend Engineer specializing in premium SaaS products, modern developer portfolios and high-end web experiences.

I want you to completely modernize the existing personal portfolio website.

The current design looks basic, generic and outdated. Transform it into a visually impressive, premium, modern engineering portfolio suitable for a DevOps Engineer / Site Reliability Engineer / Cloud Engineer.

## 1. Primary Design Direction

Create a premium, contemporary engineering portfolio inspired by modern SaaS websites, editorial layouts and high-end developer portfolios.

Design characteristics:
- Premium dark theme with carefully selected accent colors.
- Deep charcoal / near-black backgrounds.
- Electric blue, cyan or violet accents.
- Modern typography using Geist, Inter or Manrope.
- Strong visual hierarchy.
- Generous whitespace.
- Bento grid layouts.
- Subtle borders and refined shadows.
- Modern gradients used sparingly.
- Smooth transitions and micro-interactions.
- Clean, sophisticated visual composition.

Avoid generic templates and repetitive card-based layouts.

## 2. Hero Section

Create a visually compelling hero section.

Include:
- Professional name and role.
- Strong engineering-focused introduction.
- Short professional summary.
- Current availability indicator.
- View Resume CTA.
- Contact Me CTA.
- GitHub and LinkedIn links.
- Subtle animated visual elements.

The hero must immediately communicate technical expertise and professional credibility.

## 3. Engineering Overview

Create a modern Bento Grid section highlighting:
- Professional experience.
- Cloud infrastructure.
- Kubernetes and containerization.
- Infrastructure as Code.
- CI/CD automation.
- Observability and monitoring.
- Production infrastructure experience.

Use meaningful visual representations instead of ordinary text cards.

## 4. Technical Skills

Create visually organized skill categories:
- Cloud Platforms
- Containers and Orchestration
- Infrastructure as Code
- CI/CD
- Monitoring and Observability
- Programming and Scripting
- Operating Systems
- Networking

Use recognizable technology icons where appropriate.

Avoid arbitrary skill percentage bars.

## 5. Featured Projects

Create an impressive project showcase.

Each project should support:
- Project title and description.
- Architecture diagram or project preview.
- Technologies used.
- Problem statement.
- Implementation approach.
- Engineering challenges.
- Results and measurable impact.
- GitHub repository link.
- Detailed project view.

Use editorial layouts, alternating compositions and large visual project previews.

## 6. Professional Experience

Create a sophisticated professional experience timeline.

Include:
- Company.
- Designation.
- Employment duration.
- Responsibilities.
- Technical contributions.
- Measurable achievements.

## 7. Additional Sections

Modernize:
- About Me.
- Education.
- Certifications and training.
- Contact section.
- Footer.

## 8. Animation and Interaction

Use Framer Motion if compatible with the existing project.

Implement:
- Smooth page transitions where appropriate.
- Scroll-triggered reveal animations.
- Subtle hover interactions.
- Button feedback.
- Refined navigation transitions.
- Subtle background effects.

Respect prefers-reduced-motion accessibility settings.

Do not overuse animations or create unnecessary performance overhead.

## 9. Responsive Design

The website must look excellent on:
- Desktop.
- Laptop.
- Tablet.
- Mobile.

Ensure proper typography scaling, navigation behavior, spacing and responsive grids.

## 10. Admin CMS Compatibility — CRITICAL

The existing project has a private admin dashboard and database-backed CMS.

Preserve all existing functionality.

Requirements:
- All portfolio sections must continue to retrieve content dynamically from the database.
- Existing CRUD operations must continue working.
- Admin changes must reflect on the public website.
- Draft and published content must remain supported.
- Do not hardcode existing portfolio content into frontend components.
- Keep reusable components and clean separation of concerns.
- Preserve authentication, authorization and API integrations.

If additional CMS fields are required for the redesigned sections, propose the database changes before implementing them.

## 11. Engineering Standards

- Inspect the existing project before modifying anything.
- Read CLAUDE.md and relevant documentation.
- Reuse existing dependencies wherever possible.
- Follow existing architecture and naming conventions.
- Use reusable, maintainable components.
- Avoid unnecessary dependencies.
- Optimize performance and SEO.
- Ensure accessibility and semantic HTML.
- Maintain TypeScript type safety.
- Avoid hydration errors and console warnings.

## 12. Implementation Workflow

Follow these steps:

Phase 1: Analyze the existing UI and project architecture.

Phase 2: Identify design weaknesses and propose the new visual direction.

Phase 3: Present the proposed page layouts, component structure, typography, colors and interactions.

Phase 4: Wait for my approval.

Phase 5: Implement the redesign section by section.

Phase 6: Verify desktop, tablet and mobile responsiveness.

Phase 7: Test all CMS integrations and existing functionality.

Phase 8: Run production build and resolve errors.

Phase 9: Update docs/progress.md, known_issues.md and session_summary.md.

IMPORTANT:
Do not rebuild the application from scratch.
Do not remove existing functionality.
Do not modify the database without justification.
Do not use placeholder content when actual CMS data is available.

The final result should look like a premium, professionally designed engineering portfolio rather than a basic developer template.