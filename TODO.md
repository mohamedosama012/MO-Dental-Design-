# TODO — things only Dr. Mohamed can supply

Grouped by what each unlocks. Each item is gated behind a flag or a safe fallback until filled in.

## ✅ Done
- **WhatsApp number**: `201123427740` set in `config/site.ts`. All "Send a case" buttons now use the real prefilled-message link.
- **Stats bar**: confirmed accurate — `FLAGS.SHOW_STATS` is on.
- **Patient photo consent**: confirmed — `FLAGS.SHOW_CONSENT_LINE` is on, footer shows "Patient photos shared with consent."
- **Payment methods**: bank transfer, PayPal, or Payoneer — added to the Terms page content.
- **Spanish landing pages**: copy approved — `FLAGS.SHOW_SPANISH` is on, `/es` and `/es/send-a-case` are live.
- **12 case drafts**: reviewed by summary — staying unpublished for now, no further action needed.
- **Fiverr badge**: skipped, not wanted.
- **exocad modules line** (Digital Dentures page): skipped, staying hidden (`FLAGS.SHOW_DENTURE_MODULES` stays off).
- **License registration number** (About page): skipped, not needed.

## Still open

### Unlocks Terms page (`FLAGS.SHOW_TERMS`) — currently returns 404 if visited directly
- Revision policy: if a client asks for a change after delivery, is there a limit on free revisions, or is every revision charged? (Payment methods are already filled in — this is the only piece left.)

### Unlocks the testimonials section (`FLAGS.SHOW_TESTIMONIALS`)
- Not needed right now — revisit later if you want real client quotes added.

### Unlocks click-event analytics (WhatsApp/email/form/case-view clicks)
- Not wanted right now. Page-view analytics (Vercel Web Analytics) is already live and needs nothing further.

### Unlocks the contact form on /send-a-case (`FLAGS.SHOW_CONTACT_FORM`)
- Not wanted right now (tied to the same Formspree decision as above).

## Noted, not blocking anything
- **Per-case Open Graph images**: all case pages use the brand default `/brand/og-image.png` instead of a per-case photo crop — kept this way since generating safe crops needs a face-visibility check per photo.
- **Baked-in red/green annotation stickers**: `public/images/cases/full-denture-occlusal-midline-correction/01-clinical-photo-midline-canine.webp` has "Incorrect/Correct Midline" labels burned into the pixels in Photoshop, not a CSS overlay — staying as-is per your instruction.
