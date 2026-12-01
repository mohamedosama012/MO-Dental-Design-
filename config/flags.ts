// Feature flags gating anything that depends on a [TODO] in TODO.md.
// Flip to true once the matching TODO is filled in; build must pass with all flags off.

export const FLAGS = {
  // Confirmed accurate by Dr. Mohamed.
  SHOW_STATS: true,
  // Unlocks when: real client testimonials are supplied.
  SHOW_TESTIMONIALS: false,
  // Confirmed by Dr. Mohamed — patient photos are shared with consent.
  SHOW_CONSENT_LINE: true,
  // Confirmed by Dr. Mohamed — payment terms and revision policy set.
  SHOW_TERMS: true,
  // Unlocks when: exocad module list for Digital Dentures is confirmed.
  SHOW_DENTURE_MODULES: false,
  // Unlocks when: Formspree form id is set.
  SHOW_CONTACT_FORM: Boolean(process.env.NEXT_PUBLIC_FORMSPREE_ID),
  // Unlocks when: Fiverr profile URL is confirmed.
  SHOW_FIVERR_BADGE: false,
  // Approved by Dr. Mohamed.
  SHOW_SPANISH: true,
} as const;
