import type { Metadata } from "next";
import { SITE } from "../../config/site";

export const metadata: Metadata = {
  title: "Privacy Policy | MO Dental Design",
  description:
    "What MO Dental Design collects when you visit this site or send a case: cookieless analytics, form submissions emailed to Dr. Mohamed Osama, and no sale of your data.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div style={{ paddingTop: 120, paddingBottom: 96 }} className="container">
      <h1 style={styles.title}>Privacy Policy</h1>

      <div style={styles.section}>
        <h2 style={styles.heading}>Analytics</h2>
        <p style={styles.body}>
          This site uses cookieless analytics (Vercel Web Analytics and, where enabled, Umami) to
          count page views and measure which pages and buttons are used. No cookies are set and no
          personal profile is built from this data.
        </p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.heading}>Case submissions</h2>
        <p style={styles.body}>
          Information you submit through the Send a Case form — name, lab or clinic, country, case
          type, file link, and notes — is sent directly to {SITE.email} and used only to respond to
          your case. It is not added to a mailing list or shared with any third party.
        </p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.heading}>No selling of data</h2>
        <p style={styles.body}>
          Your data is never sold, rented, or shared with advertisers.
        </p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.heading}>Contact</h2>
        <p style={styles.body}>
          Questions about this policy: <a href={`mailto:${SITE.email}`} style={styles.link}>{SITE.email}</a>.
        </p>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  title: {
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: "clamp(32px, 5vw, 48px)",
    color: "var(--mo-ivory)",
    marginBottom: 48,
  },
  section: {
    marginBottom: 32,
    maxWidth: 640,
  },
  heading: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontWeight: 400,
    fontSize: 22,
    color: "var(--mo-ivory)",
    marginBottom: 12,
  },
  body: {
    fontFamily: "var(--font-body)",
    fontSize: 16,
    lineHeight: 1.7,
    color: "var(--mo-text-muted)",
  },
  link: {
    color: "var(--mo-gold)",
  },
};
