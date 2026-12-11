import { z } from "zod";
import { getPackageById } from "@/data/packages";

export const bookingInputSchema = z
  .object({
    packageId: z.string().min(1, "Please select a package."),
    tierId: z.string().min(1, "Please select a package option."),
    jumpDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Please pick a valid date (YYYY-MM-DD)."),
    guests: z.coerce
      .number()
      .int()
      .min(1, "At least 1 jumper is required.")
      .max(10, "For groups over 10, please request a human callback."),
    customerName: z
      .string()
      .trim()
      .min(2, "Please enter your full name.")
      .max(100, "Name is too long."),
    customerContact: z
      .string()
      .trim()
      .min(5, "Please enter your phone/WhatsApp number or email.")
      .max(100, "Contact details are too long."),
    notes: z.string().trim().max(500).optional(),
    confirmed: z.literal(true, {
      error: "Explicit booking confirmation is required before saving.",
    }),
  })
  .superRefine((data, ctx) => {
    const pkg = getPackageById(data.packageId);
    if (!pkg) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["packageId"],
        message: "Unknown skydiving package selected.",
      });
      return;
    }

    const tier = pkg.tiers.find((t) => t.id === data.tierId);
    if (!tier) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["tierId"],
        message: "Selected package tier does not exist for this experience.",
      });
    }

    const todayStr = new Date().toISOString().slice(0, 10);
    if (data.jumpDate < todayStr) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["jumpDate"],
        message: "Jump date cannot be in the past.",
      });
    }
  });

export type BookingInput = z.infer<typeof bookingInputSchema>;

export const callbackInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name is too long."),
  phoneOrWhatsapp: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone or WhatsApp number.")
    .max(60, "Phone number is too long."),
  question: z.string().trim().max(500).optional(),
});

export type CallbackInput = z.infer<typeof callbackInputSchema>;
