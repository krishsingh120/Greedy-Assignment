# Development Notes

## How We Started
1. Audited the workspace (`c:\Users\Asus\Desktop\Greedy-Assignment`) — started from an empty directory.
2. Inspected the live `https://greedyadventures.com` website directly (homepage HTML/RSC payload, compiled CSS tokens, `/cancellations`, `/destinations/indonesia`, `/destinations/russia`, and all 6 package/course pages: Dubai Palm Tandem, Pattaya Sea View Tandem, Mount Abu Tandem, Pokhara Nepal Tandem, Pattaya AFF Course, Pattaya A License Course).
3. Documented exact design tokens (`Inter` + `League Gothic`, `#111111` ink, `#ffffff` surface, `#f3f4f6` mist, `#e7e7e7` hairline borders, `#2f7fe0` sky blue, `#0fa36b` mint checks, `#0a0a0a` footer) and real media URLs (photos from `v2studio.greedyadventures.com` & Unsplash, plus 11 `.mp4` reels from `greedyadventures.com/media/reels/`).

## Planning & Technical Decisions
- **Chat SDK Selection — Vercel AI SDK (`ai` + `@ai-sdk/react`):**
  - Chose Vercel AI SDK over `assistant-ui`, `CopilotKit`, and `Stream Chat` because it provides streaming `streamText` + Zod-typed tool calling on the backend and headless `useChat` state on the frontend. This keeps dependencies minimal and allows rendering custom Package, Media, Booking, and Human Handoff cards in Greedy Adventures' exact visual style rather than a generic chat template.
- **AI Model Selection — Google Gemini 2.5 Flash (`@ai-sdk/google`):**
  - Has a free tier via Google AI Studio, low streaming latency on Vercel, and reliable structured tool calling for strict knowledge-base grounding.
- **Database Selection — Neon Serverless Postgres (`@neondatabase/serverless`):**
  - Local SQLite files do not persist across Vercel serverless invocations. `@neondatabase/serverless` works cleanly both locally and on Vercel without ORM/binary cold-start overhead, using parameterized SQL and idempotent `CREATE TABLE IF NOT EXISTS` initialization.
- **Explicit Booking Confirmation Guardrail:**
  - The AI model only has read-only display tools (`show_packages`, `show_media`, `open_booking_card`, `offer_human_handoff`). It has *no* write tool to insert a booking. Only the user clicking the explicit **Confirm booking** button inside `BookingCard` submits `POST /api/bookings` to persist to Postgres.
- **Design Restriction Enforcement:**
  - Although the live site contains two minor orange/violet icon accents and subtle sky gradient masks, all chat UI components and copied sections strictly avoid orange, violet, gradients, and sparkle icons per assignment rules.
