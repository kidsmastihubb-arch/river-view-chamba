import { describe, expect, it } from "vitest";

import {
  bookingEnquirySchema,
  buildBookingWhatsAppMessage,
  buildBookingWhatsAppUrl,
} from "@/lib/booking-enquiry";

const validEnquiry = {
  guestName: "Asha Mehta",
  guestPhone: "+91 98765 43210",
  checkIn: "2027-01-10",
  checkOut: "2027-01-12",
  adults: "2",
  children: "1",
  accommodationPreference: "family",
  additionalMessage: "Please share the available arrangements.",
};

describe("booking enquiry validation and WhatsApp message", () => {
  it("accepts a valid enquiry and rejects an invalid phone number", () => {
    expect(bookingEnquirySchema.safeParse(validEnquiry).success).toBe(true);
    expect(
      bookingEnquirySchema.safeParse({ ...validEnquiry, guestPhone: "not a phone" }).success,
    ).toBe(false);
  });

  it("requires check-out to be later than check-in", () => {
    const result = bookingEnquirySchema.safeParse({ ...validEnquiry, checkOut: "2027-01-10" });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.message === "Check-out must be after check-in.")).toBe(true);
    }
  });

  it("requires a positive adult count and non-negative child count", () => {
    expect(bookingEnquirySchema.safeParse({ ...validEnquiry, adults: "0" }).success).toBe(false);
    expect(bookingEnquirySchema.safeParse({ ...validEnquiry, children: "-1" }).success).toBe(false);
  });

  it("includes every submitted field in the WhatsApp enquiry", () => {
    const parsed = bookingEnquirySchema.parse(validEnquiry);
    const message = buildBookingWhatsAppMessage(parsed);
    const url = new URL(buildBookingWhatsAppUrl(parsed));

    expect(message).toContain("Asha Mehta");
    expect(message).toContain("+91 98765 43210");
    expect(message).toContain("2027-01-10");
    expect(message).toContain("2027-01-12");
    expect(message).toContain("Adults: 2");
    expect(message).toContain("Children: 1");
    expect(message).toContain("Family accommodation");
    expect(message).toContain("Please share the available arrangements.");
    expect(url.pathname).toBe("/918894133094");
    expect(url.searchParams.get("text")).toBe(message);
  });
});