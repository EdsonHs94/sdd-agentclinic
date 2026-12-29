# Roadmap

Phases are intentionally small — each one is a shippable slice of work, independently reviewable and testable.

Every web feature must meet the responsive design requirements in `mission.md` and `tech-stack.md` from its first release. Validate at 320, 375, 768, and 1280 CSS pixels and at 200% zoom; responsive design is part of each phase's definition of done.

---

## Phase 1 — Hello Hono ✅
- Install and configure Hono with `tsx` dev server
- Single `/` route returning "AgentClinic is open for business"
- Confirm TypeScript types work end-to-end
- Home page heading and tagline reflow without clipping or horizontal page scrolling

## Phase 2 — Base Layout, Agents & Ailments

### Base Layout

- Server-side JSX layout component (header, nav, main, footer)
- Basic CSS (custom properties, reset, typography)
- All routes render inside the shared layout
- Mobile-first header, navigation, main, and footer with fluid spacing, wrapped text, and usable touch targets

### Agent List

- SQLite database + first migration (`agents` table)
- Seed a handful of fictional agents
- `/agents` page listing all agents
- Agent lists reflow on narrow screens; long agent names wrap and profile links remain easy to tap

### Agent Detail

- `/agents/:id` page showing a single agent's profile
- Name, model type, current status, presenting complaints
- Profile fields and long complaints stack and wrap on phones

### Ailments Catalog

- `ailments` table + seed data (e.g., "context-window claustrophobia", "prompt fatigue")
- `/ailments` list page
- Link agents to one or more ailments
- Catalog entries and linking controls remain readable and usable at narrow widths

## Phase 3 — Therapies Catalog
- `therapies` table + seed data
- `/therapies` list page
- Map ailments → recommended therapies
- Therapy entries and mappings reflow without clipped descriptions or controls

## Phase 4 — Appointment Booking
- `appointments` table (agent, therapist, datetime, status)
- Form to book an appointment from an agent's detail page
- Basic validation and confirmation page
- Booking fields, validation messages, and confirmation content fit narrow screens with usable touch targets

## Phase 5 — Staff Dashboard
- `/dashboard` with summary counts: agents, open appointments, ailments in-flight
- Simple table views for staff to manage records
- Mary's dashboard is now real
- Summary cards reflow; wide tables use labeled local scroll regions without overflowing the page

## Phase 6 — Polish & Accessibility
- Audit and polish responsive behavior across all existing features using the shared viewport and zoom checks
- Semantic HTML audit
- Keyboard navigation and focus styles

## Phase 7 — Hardening
- Error pages (404, 500)
- Input sanitization on all forms
- Basic logging middleware
- Error pages meet the same responsive layout and zoom requirements as other pages

---

Later phases (not yet planned): auth, email notifications, therapist profiles, reporting.
