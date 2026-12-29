# Phase 1 Validation — Hello Hono

## Definition of Done

All of the following must be true before this branch is merged.

### 1. TypeScript compiles cleanly

```
npm run typecheck
```

Must exit with code 0 and produce no errors or warnings.

### 2. Server starts

```
npm run dev
```

Must start without errors. The terminal should show the server is listening (port 3000 or logged port).

### 3. Route returns an HTML home page

```
curl -s http://localhost:3000
```

HTTP status must be `200 OK`. Response body must be HTML and must contain:

- An `<h1>` element with the text `AgentClinic`
- A tagline (any short descriptive text; exact wording is implementation choice)

### 4. Hono version is pinned

`package.json` must list `hono` without a `^` or `~` range prefix.

### 5. Strict TypeScript is on

`tsconfig.json` must contain `"strict": true`.

### 6. Vitest validation passes

Run `npm test`. Route and component tests must pass, including checks for a single main landmark, the stylesheet link, and device-width viewport metadata without zoom restrictions.

### 7. Responsive browser validation passes

Open the home page at viewport widths of 320, 375, 768, and 1280 CSS pixels. At each width confirm:

- Header, main, and footer remain in order without overlap or clipped text.
- The page has no horizontal scrolling; long heading and tagline text wrap within the content width.
- The home link remains usable with a target at least 44 by 44 CSS pixels.
- Gutters fit narrow screens; the main content has a capped reading width on desktop.

Repeat at 200% browser zoom and confirm content and navigation remain usable. Verify the viewport metadata does not disable scaling. Use browser inspection or browser automation for these checks; HTML-only tests and curl cannot establish responsive reflow.

## Not Required

- No CI pipeline required
