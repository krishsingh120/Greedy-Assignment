# Greedy Adventures — AI Booking Assistant

AI booking assistant integrated into a faithful copy of the [Greedy Adventures](https://greedyadventures.com) homepage to help first-time skydivers compare packages, view real photos and jump videos, pick a jump date, and confirm a booking.

## Main Features

- **Faithful Homepage Copy & Branded Chat Widget**: Matches Greedy Adventures' typography (`Inter` and `League Gothic`), color system, pill buttons, destination cards, experiences, training courses, and memories video reels—with zero gradients, orange, violet, sparkle icons, or generic chat templates.
- **Grounded AI Answers**: Powered by Google Gemini 2.5 Flash using verified package, pricing, FAQ, itinerary, media, and cancellation data extracted directly from `greedyadventures.com`. Unknown questions or unpublished details trigger a clear fallback and human callback request.
- **Interactive Package Cards**: Displays real package photos, pricing, tier selectors (e.g., ECO / Deluxe / VIP / Platinum, Handycam / Outside Cameraman), and verified inclusions directly inside chat.
- **Inline Photos & Videos**: Renders official Greedy Adventures photos and playable `.mp4` reels inside chat messages.
- **Confirmed-Only Booking Flow**: Provides an interactive booking card with a date picker, jumper stepper, and a two-step explicit review/confirmation flow. Nothing is saved to the database until the user explicitly confirms.

## Tech Stack

- **Framework**: Next.js 15 (App Router, TypeScript, Tailwind CSS v4)
- **Chat SDK**: Vercel AI SDK (`ai`, `@ai-sdk/react`, `@ai-sdk/google`)
- **AI Model**: Google Gemini 2.5 Flash (`gemini-2.5-flash`)
- **Database**: Neon Serverless Postgres (`@neondatabase/serverless`)
- **Validation**: Zod

## Chat SDK Selection & Reasoning

I researched **Vercel AI SDK**, **assistant-ui**, **CopilotKit**, and **Stream Chat SDK**, and chose **Vercel AI SDK** (`ai` + `@ai-sdk/react`):
- **Why Vercel AI SDK**: Native Next.js App Router streaming, Zod-typed server tool calling, and headless `useChat` state. Because it does not force opinionated UI chrome, every chat card (package cards, media gallery, booking date picker, human callback card) matches Greedy Adventures' exact visual identity.
- **Trade-offs**: Unlike `assistant-ui` or `CopilotKit`, we author our own chat panel and card components, which adds ~4 small React components in exchange for full brand control and minimal dependencies.

## AI Model Selection & Reasoning

- **Google Gemini 2.5 Flash** (`@ai-sdk/google`): Offers a free tier via Google AI Studio, low streaming latency on Vercel serverless functions, and reliable structured tool calling for strict knowledge-base grounding.

## Architecture Overview

1. **Client (`src/app/page.tsx`, `src/components/chat/`)**: Renders the homepage copy and expandable `ChatWidget` using `useChat` (`DefaultChatTransport` -> `/api/chat`). Tool outputs render custom inline cards (`PackageCard`, `MediaCard`, `BookingCard`, `HumanHandoffCard`).
2. **AI Route (`src/app/api/chat/route.ts`)**: Injects verified website data (`src/data/knowledge-base.ts`) into the system prompt and exposes **read-only** UI tools (`show_packages`, `show_media`, `open_booking_card`, `offer_human_handoff`). The model has no database write tool.
3. **Persistence (`src/app/api/bookings/route.ts`, `src/app/api/callbacks/route.ts`, `src/lib/db.ts`)**: Validates requests with Zod (`src/lib/validation.ts`)—including `confirmed: true`, valid package/tier IDs, and non-past jump dates—before persisting to Neon Postgres.

## Environment Variables

Copy `.env.example` to `.env.local` and set:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_google_ai_studio_key
DATABASE_URL=postgresql://user:pass@host/db?sslmode=require
```

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Known Limitations & Missing Features

- **No live dropzone slot calendar**: Slot availability by date is not exposed publicly on `greedyadventures.com`, so date selection captures the user's preferred date and confirms final slot timing via the team/WhatsApp workflow.
- **No payments or user authentication**: Intentionally omitted per assignment scope.
- **Coming-soon destinations**: Indonesia and Russia currently have no listed experiences on `greedyadventures.com`, so the assistant directs interested users to human assistance.

## Deployment

- Live Vercel URL: *Pending deployment (configure `GOOGLE_GENERATIVE_AI_API_KEY` and `DATABASE_URL` in Vercel project settings).*
