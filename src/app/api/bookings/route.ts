import { NextResponse } from "next/server";
import { getPackageById } from "@/data/packages";
import { saveBooking } from "@/lib/db";
import { bookingInputSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = bookingInputSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message ?? "Invalid booking details." },
        { status: 400 }
      );
    }

    const input = parsed.data;
    const pkg = getPackageById(input.packageId);
    const tier = pkg?.tiers.find((t) => t.id === input.tierId);

    if (!pkg || !tier) {
      return NextResponse.json(
        { error: "Selected package or option could not be verified." },
        { status: 400 }
      );
    }

    const saved = await saveBooking({
      packageId: pkg.id,
      packageTitle: pkg.title,
      destination: pkg.destination,
      tierId: tier.id,
      tierName: tier.name,
      priceDisplay: tier.priceDisplay,
      currency: tier.currency,
      unitPrice: tier.priceNumeric,
      guests: input.guests,
      totalPrice: tier.priceNumeric * input.guests,
      jumpDate: input.jumpDate,
      customerName: input.customerName,
      customerContact: input.customerContact,
      notes: input.notes,
    });

    return NextResponse.json({ booking: saved }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error && err.message.includes("DATABASE_URL")
        ? "Booking database is not configured. Please set DATABASE_URL."
        : "Unable to save booking right now. Please try again or request a human callback.";
    console.error("POST /api/bookings error:", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
