# Project memory

## Product intent & audience

- Project: River View Guest House — premium single-page marketing website.
- Audience: prospective guests; goal is to showcase rooms/property and drive booking enquiries via WhatsApp.

## Brand personality & voice

- Premium, warm, welcoming guest-house brand tone.

## Visual design & UX direction

- Real local photos imported directly in code; no external stock photos, Base64/data-URI images, or JSON image galleries (explicit constraint from previous turns).
- Hero carousel, sticky navbar with mobile menu, smooth scroll/animation effects.
- Gallery with lightbox; FAQ accordion; floating contact (call/WhatsApp) buttons.
- Booking enquiry form with validation that generates a dynamic WhatsApp message.
- Google Maps embed, tel links, directions link, SEO metadata, and structured business data (schema.org).

## Decisions, constraints & rationale

- Verification pipeline: strict type check, test suite, and production build — all currently passing.
- `typecheck` script exists in `package.json` (was repaired from a malformed JSON escape issue).
- Strict TypeScript typing enforced; indexing and form prop typing issues were fixed rather than relaxed.
- Decorative data-URI texture removed to satisfy the "no data-image handling" constraint.
- Do not redo completed steps; resume only unfinished work.

## Open questions & assumptions

- WhatsApp number, phone, and Maps details assumed correct as entered; verify real business info before launch.
- Assumed no backend — bookings handled entirely via WhatsApp; confirm if online booking is ever needed.