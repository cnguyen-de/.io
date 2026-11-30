/**
 * Contact details. These must never reach the page as plain text: render them with
 * <Protected /> and pass `encode(...)` wherever a whole value is needed (see src/lib/protect.ts).
 * The postal address belongs on the imprint only.
 */
export const EMAIL = "contact@may-solutions.io";
export const ADDRESS = "Ella-Bergmann-Michel-Str. 3 · 60438 Frankfurt am Main";

// Booking page for a 30-minute intro call (the hero CTA). A public link, so it needs no encoding.
export const BOOKING_URL = "https://cal.com/cnguyen-de/30min";
