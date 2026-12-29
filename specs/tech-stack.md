# Tech Stack

AgentClinic is a server-side TypeScript application. All rendering happens on the server; the browser receives plain HTML that works well and looks good.

## Core

| Layer | Choice | Rationale |
|---|---|---|
| Language | TypeScript | Type safety end-to-end; satisfies Mary's requirement |
| Runtime | Node.js | Stable, well-supported, vast ecosystem |
| Server framework | **Hono** | Lightweight, TypeScript-first, fast, excellent DX; routes and middleware feel natural |
| Templating | Hono JSX (server-side) | JSX without React overhead; components are just functions |
| CSS | Plain CSS + CSS custom properties | Mobile-first responsive layouts with fluid sizing and media queries; no CSS build step required |

## Recommended: Hono

[Hono](https://hono.dev) is chosen over Express/Fastify because:

- First-class TypeScript with zero config
- Built-in JSX renderer for server-side HTML
- Middleware model is simple and composable
- Runs on Node, Deno, Bun, and edge runtimes without changes

## Responsive Design

- All pages use the shared layout and `<meta name="viewport" content="width=device-width, initial-scale=1.0">`; browser zoom remains enabled.
- Start with a single-column layout at 320 CSS pixels. Use flexible widths, wrapping text, responsive media, and a capped reading width; add media queries when content needs more space.
- Use relative units and shared CSS custom properties for spacing. Navigation and controls must remain usable on touch screens, with primary targets at least 44 by 44 CSS pixels.
- Follow the viewport and zoom acceptance criteria in `mission.md` for every feature. Keep wide tables in labeled local scroll regions rather than causing page-level overflow.

## Data

- **SQLite** (via `better-sqlite3`) for local development and early production — simple, embedded, no infrastructure
- Migrations via plain SQL files; no ORM to start

## Testing

- **Vitest** is the test runner for automated validation of application behavior and spec acceptance criteria.
- Write TypeScript tests in `*.test.ts` or `*.test.tsx` files.
- Run `npm test` (`vitest run`) for a single validation run that exits with a nonzero status on failure.
- Run `npm run typecheck` alongside the tests to validate TypeScript types.
- Vitest covers markup and behavior, including the viewport metadata. Validate actual reflow in a browser at 320, 375, 768, and 1280 CSS pixels and at 200% zoom; server-rendered HTML assertions alone do not verify layout.

## Tooling

- `tsx` for development (run TypeScript directly, no build step needed)
- `tsc` for production builds
- `prettier` for formatting

## What We Are Not Using

- No React, Vue, or Svelte — server-side rendering keeps the stack simple
- No ORM — SQL is sufficient at this scale
- No Docker — not yet; that's a later phase concern
