import { z } from "zod";

const phoneSchema = z
  .string()
  .trim()
  .min(8, "Enter a valid phone number.")
  .max(24, "Enter a valid phone number.")
  .refine(
    (phone) => {
      const digits = phone.replace(/\D/g, "");
      return /^\+?[\d\s()-]+$/.test(phone) && digits.length >= 8 && digits.length <= 15;
    },
    "Enter a valid phone number, including country code if needed.",
  );

const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a valid date.")
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }, "Choose a valid date.");

export const bookingEnquirySchema = z
  .object({
    guestName: z
      .string()
      .trim()
      .min(2, "Please enter your name.")
      .max(100, "Name must be 100 characters or fewer."),
    guestPhone: phoneSchema,
    checkIn: dateSchema,
    checkOut: dateSchema,
    adults: z.coerce.number().int().min(1, "At least one adult is required.").max(50),
    children: z.coerce.number().int().min(0).max(50),
    accommodationPreference: z.enum(["standard", "family", "multi-bedroom", "unsure"]),
    additionalMessage: z.string().trim().max(1000, "Message must be 1,000 characters or fewer."),
  })
  .superRefine((booking, context) => {
    if (booking.checkOut <= booking.checkIn) {
      context.addIssue({
        code: "custom",
        path: ["checkOut"],
        message: "Check-out must be after check-in.",
      });
    }
  });

export type BookingEnquiryValues = z.infer<typeof bookingEnquirySchema>;

const accommodationLabels: Record<BookingEnquiryValues["accommodationPreference"], string> = {
  standard: "Standard guest room",
  family: "Family accommodation",
  "multi-bedroom": "Multi-bedroom option",
  unsure: "Please advise",
};

export function buildBookingWhatsAppMessage(booking: BookingEnquiryValues): string {
  return [
    "Hello, I would like to enquire about a stay at River View Guest House, Chamba.",
    "",
    `Guest name: ${booking.guestName}`,
    `Phone number: ${booking.guestPhone}`,
    `Check-in: ${booking.checkIn}`,
    `Check-out: ${booking.checkOut}`,
    `Adults: ${booking.adults}`,
    `Children: ${booking.children}`,
    `Accommodation preference: ${accommodationLabels[booking.accommodationPreference]}`,
    `Additional message: ${booking.additionalMessage || "None"}`,
    "Please let me know about current availability and arrangements.",
  ].join("\n");
}

export function buildBookingWhatsAppUrl(booking: BookingEnquiryValues): string {
  const message = buildBookingWhatsAppMessage(booking);
  return `https://wa.me/918894133094?text=${encodeURIComponent(message)}`;
}