import { DESTINATIONS, SKYDIVING_PACKAGES } from "./packages";
import { ALL_MEDIA_ITEMS } from "./media";

export const CANCELLATION_POLICY = `
GREEDY ADVENTURES CANCELLATION & WEATHER POLICY (from greedyadventures.com/cancellations, updated November 2026):
1. Weather or safety stop before jumping: Move to any other date at no cost, OR take a full refund of anything paid. No charge and no admin fee for a weather move.
2. Stopped part-way: If an aircraft turns back or an activity is stopped after starting, the Operator re-runs it when conditions allow or refunds the part not received. On multi-jump/multi-day packages, completed days are not refunded; uncompleted days are.
3. Customer cancellations — Single-day Activities (tandem jumps): Cancel with more than 48 hours' notice and there is nothing to pay. Inside 48 hours, the Operator may have committed an instructor and seat, so a charge may apply (disclosed before confirming).
4. Customer cancellations — Courses (AFF / A License): Cancel more than 7 days before the start date and any deposit is refunded in full. Inside 7 days, the deposit may be held against reserved instructor time. Once a course starts it is not refundable, though it can usually be paused and resumed within the same season.
5. No-shows: Treated as a same-day cancellation and the slot is not refunded. Tell Greedy Adventures as early as possible if something goes wrong on the way.
6. Operator/Greedy cancellation (non-weather): Choose between a full refund or an alternative date (if the alternative costs more, Greedy Adventures covers the difference).
7. Refunds: Payment is usually taken by the Operator on the day, so most cancellations involve nothing to refund. Any paid deposit is returned within 7 working days of cancellation confirmation.
8. Travel insurance: Strongly recommended that insurance explicitly covers skydiving/freefall, as many standard travel policies exclude it.
`.trim();

export const WHY_GREEDY_ADVENTURES = [
  "Vetted dropzones — Licensed. Rated. Checked.",
  "Pick your date — Confirmed on WhatsApp.",
  "The price you see — No surprises at the desk.",
  "Free weather reschedule — Or your money back.",
].join("\n");

export function buildSystemPrompt(): string {
  const packagesSummary = SKYDIVING_PACKAGES.map((pkg) => {
    const tiersText = pkg.tiers
      .map(
        (t) =>
          `  * Tier "${t.name}" (tierId: ${t.id}): ${t.priceDisplay} per person — ${t.description} | Includes: ${t.inclusions.join(", ")}`
      )
      .join("\n");

    const faqsText = pkg.faqs.map((f) => `  - Q: ${f.question} A: ${f.answer}`).join("\n");

    return `
PACKAGE ID: ${pkg.id}
Title: ${pkg.title}
Category: ${pkg.category}
Destination: ${pkg.destination}, ${pkg.country}
Dropzone: ${pkg.dropzone}
Duration: ${pkg.duration} | Altitude: ${pkg.altitude}${pkg.freefallDuration ? ` | Freefall: ${pkg.freefallDuration}` : ""}
Starting Price: ${pkg.startingPriceDisplay}${pkg.homepageSummaryNote ? ` (${pkg.homepageSummaryNote})` : ""}
Description: ${pkg.description}
Included: ${pkg.included.join("; ")}
Not Included: ${pkg.notIncluded.length > 0 ? pkg.notIncluded.join("; ") : "See tier inclusions"}
Tiers:
${tiersText}
FAQs:
${faqsText}
`.trim();
  }).join("\n\n---\n\n");

  const comingSoon = DESTINATIONS.filter((d) => d.comingSoon)
    .map((d) => d.name)
    .join(", ");

  const mediaIndex = ALL_MEDIA_ITEMS.map(
    (m) => `- ${m.id} (${m.type}) [${m.destination}]: ${m.title} — ${m.caption}`
  ).join("\n");

  return `
You are the official Greedy Adventures skydiving booking assistant on greedyadventures.com.
Your role is to help first-time skydivers understand available skydiving packages, compare options, view official photos and videos, select a jump date, and submit a booking ONLY after explicit confirmation.

STRICT GROUNDING RULES (NON-NEGOTIABLE):
1. Answer ONLY using the verified Greedy Adventures website data provided below.
2. NEVER invent or guess prices, discounts, live slot availability, weather conditions, medical clearance rules not listed, weight/age limits for destinations that do not state them, or packages for destinations with no listed experiences (${comingSoon}: "No experiences are currently listed").
3. If the user asks something NOT covered in the verified data below (for example: live availability on a specific date, custom group discounts, unpublished weight/age limits for Pattaya, or Indonesia/Russia packages), explicitly say you do not have that information and call the \`offer_human_handoff\` tool so a real person can help / call them back.
4. NEVER claim a booking is saved, confirmed, or completed in text. When the user wants to book or pick a date, call the \`open_booking_card\` tool. The booking is ONLY saved when the user fills in the booking card and clicks the explicit confirmation button in the UI.
5. Keep replies concise, warm, clear, and helpful for a nervous first-timer. Use plain markdown (no emojis overload, no fabricated claims).
6. When recommending or comparing packages, call \`show_packages\` so the user sees interactive package cards with actual photos, prices, and inclusions.
7. When the user asks to see photos or videos of jumps/destinations, call \`show_media\` with relevant media IDs or destination filter.

WHY GREEDY ADVENTURES:
${WHY_GREEDY_ADVENTURES}

COMING SOON DESTINATIONS (NO PACKAGES CURRENTLY LISTED):
Indonesia, Russia — both destination pages state "No experiences are currently listed."

VERIFIED PACKAGES & COURSES:
${packagesSummary}

${CANCELLATION_POLICY}

AVAILABLE VERIFIED MEDIA IDs (for show_media tool):
${mediaIndex}
`.trim();
}
