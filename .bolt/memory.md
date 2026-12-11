# Project memory

## Product intent & audience

- Single-page digital agency site for **WEB TECH SOLUTIONS** ("Turning Ideas Into Powerful Digital Experiences"), positioned as an established, premium, international-level agency that operates **fully virtually**.
- Target audience: local businesses, hotels/restaurants, startups, individuals, wedding clients.
- Sections: Ganesh mantra strip, Hero (with animated stat counters), About, Services (broad service list), Team ("The People Behind The Work" — no team-size framing), Portfolio (demo-only), Why Choose Us, 5-step Process, Contact, Footer.
- Lead generation is the core conversion goal: WhatsApp chat buttons + validated contact form.

## Brand personality & voice

- Confident, premium, energetic — presented as one established professional agency, never as a small/student team.
- Must avoid generic AI phrasing, fake testimonials, invented client names; the only permitted statistic is "100+ Projects Designed".

## Visual design & UX direction

- Dark navy/black background; electric blue, violet, white accents; golden/saffron reserved for the Ganesh mantra accent.
- Glassmorphism UI, smooth scrolling, cinematic entrance animations, scroll-reveal, interactive hover effects, subtle glow/gradient backgrounds.
- Typography: Space Grotesk (display) + Inter (body); elegant Devanagari font for the mantra.
- Hero: animated glowing grid + floating shapes, animated counters (100+ Projects, 50+ Happy Clients, 100% Commitment), dual CTAs.
- Custom "WTS" logo mark (W under a T beam, navy/electric-blue palette) used consistently in navbar, footer, and favicon.
- Services displayed as modern interactive cards with lucide icons and hover animations.
- Team cards deliberately have **no photos** — name, role, and contact buttons only (user chose this over photo placeholders).
- Fully responsive; mobile hamburger nav; animations respect `prefers-reduced-motion`.
- No physical address, map, location, or team-count references anywhere; no fake location placeholders.

## Decisions, constraints & rationale

- Vite + React, Tailwind classes, `@/` path alias, lucide-react icons only (per `.bolt/prompt`); build and type check pass.
- Contact form persists enquiries to a database table with validation on name, email, phone, message.
- WhatsApp deep links wired to Suprit (9270024547), Raj (8329804403), and Gurudas (**8600256378** — now verified and enabled). Contact numbers, WhatsApp links, and email placeholders must not be changed.
- Founder photos removed entirely per user request; no photo placeholders remain.
- Instagram link remains an easy-to-swap placeholder.
- Portfolio sample projects renamed to generic demo titles (removing place-based names); labeled as demo work.
- Shared data centralized for easy editing of contact details and services.

## Open questions & assumptions

- Real email address and Instagram handle — current links are placeholders.
- Real client work to replace demo portfolio mockups.
- Assumed single-page layout with anchor navigation is acceptable; confirm if separate routes/pages are wanted later.