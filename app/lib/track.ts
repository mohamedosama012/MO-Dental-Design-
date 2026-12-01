// Click/event tracking via Umami Cloud (free, cookieless).
// TODO(Dr. Mohamed): set NEXT_PUBLIC_UMAMI_WEBSITE_ID once you have a Umami Cloud website id.
// Until it's set, track() is a no-op — nothing breaks, nothing is sent.

declare global {
  interface Window {
    umami?: {
      track: (eventName: string, data?: Record<string, unknown>) => void;
    };
  }
}

const UMAMI_WEBSITE_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || "";

export const analyticsEnabled = Boolean(UMAMI_WEBSITE_ID);

export function track(eventName: string, data?: Record<string, unknown>): void {
  if (!analyticsEnabled) return;
  if (typeof window === "undefined" || !window.umami) return;
  window.umami.track(eventName, data);
}
