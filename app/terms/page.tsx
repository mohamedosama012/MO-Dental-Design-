import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FLAGS } from "../../config/flags";

export const metadata: Metadata = {
  title: "Terms | MO Dental Design",
  description:
    "Terms for digital dental design files delivered by MO Dental Design: usage, clinical verification responsibility, and payment terms.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  if (!FLAGS.SHOW_TERMS) {
    notFound();
  }

  return (
    <div style={{ paddingTop: 120, paddingBottom: 96 }} className="container">
      <h1 style={styles.title}>Terms</h1>

      <div style={styles.section}>
        <h2 style={styles.heading}>Use of design files</h2>
        <p style={styles.body}>
          Design files are delivered for the client&apos;s use in producing the restoration or
          appliance ordered. The client is responsible for clinical verification of fit, occlusion,
          and function before manufacturing or delivering any restoration to a patient.
        </p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.heading}>Payment terms</h2>
        <p style={styles.body}>
          Accepted payment methods: bank transfer, PayPal, or Payoneer.
        </p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.heading}>Revisions</h2>
        <p style={styles.body}>
          Revisions are free of charge until the design meets your approval.
        </p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.heading}>Showing work</h2>
        <p style={styles.body}>
          I only show a case publicly (on this site or social media) with your permission, and
          always without patient names or identifying details.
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
};
