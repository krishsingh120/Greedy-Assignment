"use client";

import { useMemo, useState } from "react";
import type { PackageTier } from "@/data/packages";
import type { SavedBooking } from "@/lib/db";

export interface BookingCardPayload {
  packageId: string;
  packageTitle: string;
  destination: string;
  country: string;
  duration: string;
  altitude: string;
  photoUrl: string;
  tiers: PackageTier[];
  selectedTierId: string;
  preselectedDate: string;
  guests: number;
}

interface BookingCardProps {
  data: BookingCardPayload;
}

function formatCurrency(amount: number, currency: string): string {
  if (currency === "AED") return `AED ${amount.toLocaleString("en-US")}`;
  if (currency === "THB") return `฿${amount.toLocaleString("en-US")}`;
  if (currency === "INR") return `₹${amount.toLocaleString("en-IN")}`;
  if (currency === "USD") return `$${amount.toLocaleString("en-US")}`;
  return `${currency} ${amount.toLocaleString("en-US")}`;
}

export function BookingCard({ data }: BookingCardProps) {
  const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const [tierId, setTierId] = useState(data.selectedTierId || data.tiers[0]?.id || "");
  const [jumpDate, setJumpDate] = useState(
    data.preselectedDate && data.preselectedDate >= todayStr ? data.preselectedDate : ""
  );
  const [guests, setGuests] = useState<number>(data.guests || 1);
  const [customerName, setCustomerName] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [notes, setNotes] = useState("");
  const [step, setStep] = useState<"edit" | "review" | "saved">("edit");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedBooking, setSavedBooking] = useState<SavedBooking | null>(null);

  const selectedTier = data.tiers.find((t) => t.id === tierId) ?? data.tiers[0];
  const unitPrice = selectedTier?.priceNumeric ?? 0;
  const currency = selectedTier?.currency ?? "";
  const totalAmount = unitPrice * guests;

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!jumpDate || jumpDate < todayStr) {
      setError("Please select a valid jump date (today or later).");
      return;
    }
    if (customerName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (customerContact.trim().length < 5) {
      setError("Please enter your WhatsApp number, phone, or email.");
      return;
    }
    setStep("review");
  };

  const handleConfirm = async () => {
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageId: data.packageId,
          tierId: selectedTier.id,
          jumpDate,
          guests,
          customerName: customerName.trim(),
          customerContact: customerContact.trim(),
          notes: notes.trim() || undefined,
          confirmed: true,
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        setError(payload.error ?? "Could not save booking. Please try again.");
        return;
      }
      setSavedBooking(payload.booking);
      setStep("saved");
    } catch {
      setError("Network error while saving your booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (step === "saved" && savedBooking) {
    return (
      <div className="rounded-2xl border border-[#0fa36b] bg-white p-4 text-[#111111]">
        <div className="flex items-center gap-2 text-[#0fa36b]">
          <svg
            className="h-5 w-5 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          <span className="text-xs font-semibold uppercase tracking-wider">
            Booking Confirmed &amp; Saved
          </span>
        </div>

        <h4 className="mt-2 text-[15.5px] font-semibold">{savedBooking.packageTitle}</h4>
        <p className="text-xs text-[#6b6b6b]">
          {savedBooking.tierName} · {savedBooking.destination}
        </p>

        <dl className="mt-3 space-y-1.5 border-t border-[#e7e7e7] pt-3 text-xs">
          <div className="flex justify-between">
            <dt className="text-[#6b6b6b]">Reference</dt>
            <dd className="font-semibold text-[#111111]">{savedBooking.referenceCode}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#6b6b6b]">Jump date</dt>
            <dd className="font-semibold text-[#111111]">{savedBooking.jumpDate}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#6b6b6b]">Jumpers</dt>
            <dd className="font-medium text-[#111111]">{savedBooking.guests}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#6b6b6b]">Total</dt>
            <dd className="font-semibold text-[#111111]">
              {formatCurrency(savedBooking.totalPrice, savedBooking.currency)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#6b6b6b]">Contact</dt>
            <dd className="font-medium text-[#111111]">
              {savedBooking.customerName} ({savedBooking.customerContact})
            </dd>
          </div>
        </dl>

        <p className="mt-3 rounded-xl bg-[#f3f4f6] px-3 py-2 text-[11.5px] text-[#2b2b2b]">
          Our team confirms final slot timing on WhatsApp. Weather reschedules are free.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#e7e7e7] bg-white overflow-hidden text-[#111111]">
      <div className="flex items-center gap-3 border-b border-[#e7e7e7] p-3.5">
        <img
          src={data.photoUrl}
          alt={data.packageTitle}
          className="h-14 w-14 rounded-xl object-cover bg-[#f3f4f6] shrink-0"
        />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6b6b6b]">
            {data.destination} · {data.duration}
          </p>
          <h4 className="truncate text-[14.5px] font-semibold text-[#111111]">
            {data.packageTitle}
          </h4>
          <p className="text-xs text-[#2b2b2b]">
            {selectedTier?.name} · <strong>{selectedTier?.priceDisplay}</strong> per person
          </p>
        </div>
      </div>

      {step === "edit" ? (
        <form onSubmit={handleReview} className="p-3.5 space-y-3">
          {data.tiers.length > 1 && (
            <div>
              <label
                htmlFor={`tier-${data.packageId}`}
                className="block text-[11px] font-semibold uppercase tracking-wider text-[#6b6b6b]"
              >
                Package option
              </label>
              <select
                id={`tier-${data.packageId}`}
                value={tierId}
                onChange={(e) => setTierId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#e7e7e7] bg-white px-3 py-2 text-xs font-medium text-[#111111] focus:border-[#111111] focus:outline-none"
              >
                {data.tiers.map((tier) => (
                  <option key={tier.id} value={tier.id}>
                    {tier.name} — {tier.priceDisplay} per person
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label
                htmlFor={`date-${data.packageId}`}
                className="block text-[11px] font-semibold uppercase tracking-wider text-[#6b6b6b]"
              >
                Jump date
              </label>
              <input
                id={`date-${data.packageId}`}
                type="date"
                min={todayStr}
                value={jumpDate}
                onChange={(e) => setJumpDate(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-[#e7e7e7] bg-white px-2.5 py-2 text-xs font-medium text-[#111111] focus:border-[#111111] focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#6b6b6b]">
                People
              </span>
              <div className="mt-1 flex h-[34px] items-center justify-between rounded-xl border border-[#e7e7e7] px-2">
                <button
                  type="button"
                  aria-label="Decrease people"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  disabled={guests <= 1}
                  className="h-6 w-6 rounded-full border border-[#e7e7e7] text-sm font-medium disabled:opacity-35"
                >
                  −
                </button>
                <span className="text-xs font-semibold tabular-nums">{guests}</span>
                <button
                  type="button"
                  aria-label="Increase people"
                  onClick={() => setGuests((g) => Math.min(10, g + 1))}
                  disabled={guests >= 10}
                  className="h-6 w-6 rounded-full border border-[#e7e7e7] text-sm font-medium disabled:opacity-35"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor={`name-${data.packageId}`}
              className="block text-[11px] font-semibold uppercase tracking-wider text-[#6b6b6b]"
            >
              Your name
            </label>
            <input
              id={`name-${data.packageId}`}
              type="text"
              placeholder="Full name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              required
              className="mt-1 w-full rounded-xl border border-[#e7e7e7] bg-white px-3 py-2 text-xs text-[#111111] placeholder:text-[#8a8a8a] focus:border-[#111111] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor={`contact-${data.packageId}`}
              className="block text-[11px] font-semibold uppercase tracking-wider text-[#6b6b6b]"
            >
              WhatsApp / phone or email
            </label>
            <input
              id={`contact-${data.packageId}`}
              type="text"
              placeholder="+91 ... or email@example.com"
              value={customerContact}
              onChange={(e) => setCustomerContact(e.target.value)}
              required
              className="mt-1 w-full rounded-xl border border-[#e7e7e7] bg-white px-3 py-2 text-xs text-[#111111] placeholder:text-[#8a8a8a] focus:border-[#111111] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor={`notes-${data.packageId}`}
              className="block text-[11px] font-semibold uppercase tracking-wider text-[#6b6b6b]"
            >
              Notes (optional)
            </label>
            <input
              id={`notes-${data.packageId}`}
              type="text"
              placeholder="Preferred time or questions"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#e7e7e7] bg-white px-3 py-2 text-xs text-[#111111] placeholder:text-[#8a8a8a] focus:border-[#111111] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between border-t border-[#e7e7e7] pt-2.5 text-xs">
            <span className="text-[#6b6b6b]">Estimated total</span>
            <strong className="text-[15px] font-semibold tabular-nums text-[#111111]">
              {formatCurrency(totalAmount, currency)}
            </strong>
          </div>

          {error && (
            <p className="rounded-lg bg-[#fff1f3] px-2.5 py-1.5 text-xs text-[#c0283f]" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-[#111111] py-2.5 text-xs font-medium text-white hover:bg-black transition-colors"
          >
            Review booking details
          </button>
          <p className="text-center text-[11px] text-[#6b6b6b]">
            Nothing is saved until you confirm on the next step.
          </p>
        </form>
      ) : (
        <div className="p-3.5 space-y-3">
          <div className="rounded-xl bg-[#f3f4f6] p-3 text-xs space-y-1.5">
            <p className="font-semibold text-[#111111]">Please confirm your booking details</p>
            <div className="flex justify-between">
              <span className="text-[#6b6b6b]">Option</span>
              <span className="font-medium">{selectedTier?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6b6b6b]">Date</span>
              <span className="font-medium">{jumpDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6b6b6b]">Jumpers</span>
              <span className="font-medium">{guests}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6b6b6b]">Name</span>
              <span className="font-medium">{customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6b6b6b]">Contact</span>
              <span className="font-medium">{customerContact}</span>
            </div>
            <div className="flex justify-between border-t border-[#e7e7e7] pt-1.5">
              <span className="font-semibold">Total</span>
              <span className="font-semibold">{formatCurrency(totalAmount, currency)}</span>
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-[#fff1f3] px-2.5 py-1.5 text-xs text-[#c0283f]" role="alert">
              {error}
            </p>
          )}

          <div className="flex gap-2">
            <button
              type="button"
              disabled={submitting}
              onClick={() => setStep("edit")}
              className="rounded-full border border-[#e7e7e7] bg-white px-3.5 py-2 text-xs font-medium text-[#111111] hover:border-[#111111] disabled:opacity-50"
            >
              Edit
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={handleConfirm}
              className="flex-1 rounded-full bg-[#111111] py-2 text-xs font-medium text-white hover:bg-black disabled:opacity-50"
            >
              {submitting ? "Saving booking..." : "Confirm booking"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
