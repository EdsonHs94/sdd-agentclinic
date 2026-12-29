# Changelog

## 2026-12-29

- Add Vitest and `npm test`, with 12 tests covering the home page, layout components, viewport metadata, stylesheet delivery, and missing routes.
- Separate Hono app setup from server startup so route tests run without opening a port; include tests in TypeScript validation and add Node.js type definitions.
- Consolidate layout styles into the linked stylesheet and add mobile-first spacing, wrapping text, responsive media, and a minimum 44-by-44-pixel home-link touch target.
- Require responsive design across the product and feature specs, including checks at 320, 375, 768, and 1280 CSS pixels and at 200% browser zoom.
- Update feature validation guidance to use Vitest and browser checks for responsive reflow.

## 2026-12-23

- Set up the TypeScript Hono application, development server, and build and typecheck scripts.
- Add the AgentClinic home page with a shared layout and separate header, main, and footer components.
- Serve linked base and layout stylesheets for the web UI.
- Document the product mission, tech stack, roadmap, and Hello Hono feature requirements, plan, and validation.
