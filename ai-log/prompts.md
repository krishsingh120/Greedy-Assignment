# Prompts Log

Chronological, unedited record of prompts sent during this project.

---

## Prompt 1 (2026-12-11 14:19 IST)

> *(Attached PDF: `Take-home assignment: AI booking assistant — Greedy Adventures · Full-Stack AI Intern`)*
>
> # Role: Senior Full-Stack Engineer & AI Engineering Partner
>
> You are working with me on the **Greedy Adventures – Full-Stack AI Intern Take-Home Assignment**.
>
> Your job is to help me build exactly what the assignment requires, with clean engineering practices, minimal complexity, and a professional implementation.
>
> I have only **3 days**. Prioritize completing the required functionality over unnecessary features.
>
> ## 1. First: Understand the assignment
>
> Build an AI chat assistant for https://greedyadventures.com that helps a first-time skydiver:
> - Understand available skydiving packages.
> - Compare packages and choose the right one.
> - View package photos, prices, and inclusions.
> - View relevant photos and videos inside the chat.
> - Select a booking date through a date picker.
> - Confirm the booking before anything is saved.
> - Get answers strictly from information available on the official website.
> - If information is unavailable or uncertain, clearly say so and offer human assistance.
>
> *(Full structured specification for Steps 1–12 requesting Step 1: Analyze first without writing application code yet.)*

**Outcome:** Inspected empty workspace, fetched and parsed `https://greedyadventures.com`, its stylesheets, `/cancellations`, `/destinations/indonesia`, `/destinations/russia`, and all 6 package/course pages; compared open-source chat SDKs (`Vercel AI SDK`, `assistant-ui`, `CopilotKit`, `Stream Chat`); proposed minimal Next.js + Vercel AI SDK + Gemini 2.5 Flash + Neon Postgres architecture and 3-day plan.

---

## Prompt 2 (2026-12-11 14:46 IST)

> build

**Outcome:** Approved Step 1 plan; initialized git repository, `ai-log/`, Next.js 15 + TypeScript + Tailwind CSS v4 project, structured verified data from `greedyadventures.com`, built homepage copy, branded chat widget with package/media/booking/human-handoff cards, grounded Gemini 2.5 Flash `/api/chat` route, and Neon Postgres persistence (`/api/bookings`, `/api/callbacks`).

---

## Prompt 3 (2026-12-11 19:02 IST)

> hi

---

## Prompt 4 (2026-12-11 19:11 IST)

> no need to check i want, you remove all the unnesary comments andmake variable name and func name mid length 
>
> and final check all req implementation and feature are proper build or not as per Assignment pdf

**Outcome:** Removed unnecessary inline/JSX comments, normalized variable and function names to mid-length across `src/`, verified `npm run typecheck` and `npm run build` passed, and audited all features against the assignment PDF.

---

## Prompt 5 (2026-12-11 19:28 IST)

> https://github.com/krishsingh120/Greedy-Assignment.git
>
> push on github
