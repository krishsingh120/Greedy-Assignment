# CLAUDE.md — Project Context & AI Guardrails

## Project Overview
Greedy Adventures — Full-Stack AI Intern Take-Home Assignment.
An AI booking assistant embedded in a faithful copy of `https://greedyadventures.com` that helps first-time skydivers compare packages, inspect real photos/videos, select a jump date, confirm bookings (persisted only after explicit confirmation), and fall back to human assistance when unsure.

## Tech Stack
- **Framework:** Next.js (App Router, TypeScript)
- **Chat SDK:** Vercel AI SDK (`ai`, `@ai-sdk/react`, `@ai-sdk/google`)
- **AI Model:** Google Gemini 2.5 Flash (`gemini-2.5-flash`)
- **Database:** Neon Serverless Postgres (`@neondatabase/serverless`)
- **Validation:** Zod (`zod`)
- **Deployment Target:** Vercel

## Strict Design & Brand Rules
- Match `https://greedyadventures.com` visual identity:
  - Fonts: `Inter` (`--sans`) and `League Gothic` (`--display`, uppercase headings).
  - Palette: `#ffffff` background, `#f3f4f6` (`--mist`), `#e7e7e7` (`--line`), `#111111` (`--ink`/`--dark`), `#2b2b2b` (`--ink-2`), `#6b6b6b` (`--ga-muted`), `#2f7fe0` (`--sky`), `#0fa36b` (success/check), `#e0566b` (excluded cross), `#0a0a0a` (footer).
- **FORBIDDEN:**
  - No orange or violet anywhere.
  - No gradients anywhere in the chat UI or custom components.
  - No sparkle icons.
  - No generic AI chatbot template aesthetic.
  - No unnecessary animations or decorative clutter.

## Strict Grounding & Safety Rules
1. All skydiving package names, prices, inclusions, exclusions, FAQs, itineraries, policies, photos, and videos MUST come exclusively from verified data extracted from `https://greedyadventures.com`.
2. Never invent prices, live slot availability, weather forecasts, discounts, or packages for coming-soon destinations (Indonesia, Russia).
3. If the answer is not in the verified knowledge base, state clearly that the information is unavailable and offer human assistance (callback request / WhatsApp confirmation flow).
4. **Booking Safety:** The AI may display a booking card with a date picker, but MUST NEVER save a booking automatically or claim a booking is confirmed before the user clicks the explicit confirmation control and `/api/bookings` succeeds.

## Coding Conventions
- Keep functions small, single-purpose, and type-safe.
- Keep server-side secrets (`GOOGLE_GENERATIVE_AI_API_KEY`, `DATABASE_URL`) strictly in server routes and `.env.local` (never hardcoded or exposed to client).
- Validate all API payloads with Zod and return clean HTTP error responses.
- Avoid unnecessary abstractions, extra agents, admin dashboards, auth systems, or payment gateways.
