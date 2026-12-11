import { google } from "@ai-sdk/google";
import { convertToModelMessages, stepCountIs, streamText, tool, type UIMessage } from "ai";
import { NextResponse } from "next/server";
import { z } from "zod";
import { buildSystemPrompt } from "@/data/knowledge-base";
import { ALL_MEDIA_ITEMS } from "@/data/media";
import { getPackageById, SKYDIVING_PACKAGES } from "@/data/packages";

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      return NextResponse.json(
        {
          error:
            "AI assistant is not configured yet (missing GOOGLE_GENERATIVE_AI_API_KEY).",
        },
        { status: 503 }
      );
    }

    const body = await req.json();
    const messages = body?.messages as UIMessage[] | undefined;

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Conversation messages are required." },
        { status: 400 }
      );
    }

    const result = streamText({
      model: google("gemini-2.5-flash"),
      system: buildSystemPrompt(),
      messages: await convertToModelMessages(messages),
      stopWhen: stepCountIs(4),
      tools: {
        show_packages: tool({
          description:
            "Display verified Greedy Adventures skydiving package cards with photo, price, and inclusions inside the chat.",
          inputSchema: z.object({
            packageIds: z
              .array(z.string())
              .optional()
              .describe("Specific package IDs to show, if known."),
            destination: z
              .string()
              .optional()
              .describe("Filter by destination name, e.g. Dubai, Pattaya, Mount Abu, Nepal."),
            category: z
              .enum(["tandem", "course", "all"])
              .optional()
              .describe("Filter by tandem first-time jumps or training courses."),
          }),
          execute: async ({ packageIds, destination, category }) => {
            let matches = SKYDIVING_PACKAGES;
            if (packageIds && packageIds.length > 0) {
              matches = matches.filter((p) => packageIds.includes(p.id));
            }
            if (destination) {
              const q = destination.toLowerCase();
              matches = matches.filter(
                (p) =>
                  p.destination.toLowerCase().includes(q) ||
                  p.country.toLowerCase().includes(q) ||
                  p.title.toLowerCase().includes(q)
              );
            }
            if (category && category !== "all") {
              matches = matches.filter((p) => p.category === category);
            }
            return {
              packages: matches.map((p) => ({
                id: p.id,
                title: p.title,
                destination: p.destination,
                country: p.country,
                duration: p.duration,
                altitude: p.altitude,
                freefallDuration: p.freefallDuration,
                startingPriceDisplay: p.startingPriceDisplay,
                photoUrl: p.photoUrl,
                photoAlt: p.photoAlt,
                included: p.included,
                notIncluded: p.notIncluded,
                tiers: p.tiers,
              })),
            };
          },
        }),

        show_media: tool({
          description:
            "Display official Greedy Adventures photos and/or videos inside the chat message.",
          inputSchema: z.object({
            destination: z
              .string()
              .optional()
              .describe("Destination name like Pattaya, Dubai, Mount Abu, Nepal, or Russia."),
            mediaType: z
              .enum(["photo", "video", "all"])
              .optional()
              .describe("Whether to show photos, videos, or both."),
            mediaIds: z
              .array(z.string())
              .optional()
              .describe("Specific verified media IDs to display."),
          }),
          execute: async ({ destination, mediaType = "all", mediaIds }) => {
            let items = ALL_MEDIA_ITEMS;
            if (mediaIds && mediaIds.length > 0) {
              items = items.filter((m) => mediaIds.includes(m.id));
            }
            if (destination) {
              const q = destination.toLowerCase();
              items = items.filter(
                (m) =>
                  m.destination.toLowerCase().includes(q) ||
                  m.countryName.toLowerCase().includes(q)
              );
            }
            if (mediaType !== "all") {
              items = items.filter((m) => m.type === mediaType);
            }
            return { media: items.slice(0, 4) };
          },
        }),

        open_booking_card: tool({
          description:
            "Open an interactive booking card with a date picker and explicit user confirmation step. Does NOT save anything automatically.",
          inputSchema: z.object({
            packageId: z
              .string()
              .describe("Verified package ID from the knowledge base."),
            tierId: z
              .string()
              .optional()
              .describe("Optional preselected tier ID within the package."),
            preselectedDate: z
              .string()
              .optional()
              .describe("Optional YYYY-MM-DD date if the user already mentioned one."),
            guests: z
              .number()
              .int()
              .min(1)
              .max(10)
              .optional()
              .describe("Number of jumpers, default 1."),
          }),
          execute: async ({ packageId, tierId, preselectedDate, guests }) => {
            const pkg = getPackageById(packageId) ?? SKYDIVING_PACKAGES[0];
            const tier =
              pkg.tiers.find((t) => t.id === tierId) ?? pkg.tiers[0];
            return {
              packageId: pkg.id,
              packageTitle: pkg.title,
              destination: pkg.destination,
              country: pkg.country,
              duration: pkg.duration,
              altitude: pkg.altitude,
              photoUrl: pkg.photoUrl,
              tiers: pkg.tiers,
              selectedTierId: tier.id,
              preselectedDate: preselectedDate ?? "",
              guests: guests ?? 1,
            };
          },
        }),

        offer_human_handoff: tool({
          description:
            "Show a human assistance / callback request card when information is unavailable on greedyadventures.com or the user asks for a human.",
          inputSchema: z.object({
            reason: z
              .string()
              .describe("Short explanation of why human assistance is helpful."),
            suggestedQuestion: z
              .string()
              .optional()
              .describe("Pre-filled note or question for the Greedy Adventures team."),
          }),
          execute: async ({ reason, suggestedQuestion }) => ({
            reason,
            suggestedQuestion: suggestedQuestion ?? "",
          }),
        }),
      },
    });

    return result.toUIMessageStreamResponse();
  } catch (err) {
    console.error("POST /api/chat error:", err);
    return NextResponse.json(
      {
        error:
          "The assistant ran into a temporary issue. Please try again or request a human callback.",
      },
      { status: 500 }
    );
  }
}
