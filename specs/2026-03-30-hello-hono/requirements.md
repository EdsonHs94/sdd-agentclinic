# Phase 1 Requirements — Hello Hono

## Scope

Install and configure Hono with a `tsx` dev server. Expose a single `/` route that renders a responsive HTML home page via Hono JSX and the shared header/main/footer layout. Confirm TypeScript types work end-to-end and validate behavior with Vitest.

## Out of Scope

- No navigation beyond the header's home link
- No database or additional routes
- No CI/CD pipeline

## Decisions

### Pin Hono version
Record the exact Hono version in `package.json` with no range prefix (e.g., `"hono": "4.x.y"`). Future phases must not silently upgrade without deliberate review.

### Enforce strict TypeScript
`tsconfig.json` must include `"strict": true`. This is non-negotiable from the first commit so the codebase never accumulates loose types.

## Responsive Acceptance Criteria

- Follow the product-wide responsive requirements in `../mission.md` and `../tech-stack.md`.
- Include viewport metadata with device width and an initial scale of 1, without restricting zoom.
- At widths of 320, 375, 768, and 1280 CSS pixels, render header, main, and footer in order with readable text, fluid gutters, and no page-level horizontal scrolling, clipped content, or overlap.
- At 200% browser zoom, content and the home link remain readable and usable. Long headings and tagline text must wrap within the available width.
- The header home link has a touch target at least 44 by 44 CSS pixels. Keep a capped reading width on larger screens and fit media within the content area.

## Context

This phase proves the baseline works: Node runs TypeScript, Hono serves a responsive home page, and the dev loop and Vitest validation are functional.

The home page should render an `<h1>` containing "AgentClinic" and a short tagline that reflects the mission. The route returns HTML, not a plain string — Hono JSX handles the rendering.

This is the first visible page a developer sees when they clone and run the project.

## Stakeholder Notes

- **Mary** needs TypeScript end-to-end (satisfied by `strict: true` + successful `tsc --noEmit`)
- **Steve** needs a responsive page that works on phones, tablets, and desktops from the first release
