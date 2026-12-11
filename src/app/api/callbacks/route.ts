import { NextResponse } from "next/server";
import { saveCallback } from "@/lib/db";
import { callbackInputSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = callbackInputSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message ?? "Invalid callback request." },
        { status: 400 }
      );
    }

    const saved = await saveCallback(parsed.data);
    return NextResponse.json({ callback: saved }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error && err.message.includes("DATABASE_URL")
        ? "Database is not configured. Please set DATABASE_URL."
        : "Unable to submit callback request right now. Please try again.";
    console.error("POST /api/callbacks error:", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
