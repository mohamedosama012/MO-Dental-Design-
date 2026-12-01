"use client";

import Link from "next/link";
import { FadeIn } from "../FadeIn";
import { BeforeAfterSlider } from "../BeforeAfterSlider";

export function CaseDemo() {
  return (
    <section className="section">
      <div className="container">
        <FadeIn>
          <div style={styles.eyebrow}>
            <span style={styles.dot} />
            Case Demonstration
          </div>
          <h2 style={styles.heading}>
            Clinical reasoning, <em style={styles.goldItalic}>made visible.</em>
          </h2>
        </FadeIn>

        <FadeIn delay={200}>
          <BeforeAfterSlider
            image="/images/cases/full-denture-occlusal-midline-correction/01-clinical-photo-midline-canine.webp"
            beforeAlt="Before — incorrect midline and canine position"
            afterAlt="After — corrected midline and canine position, verified at try-in"
          />
        </FadeIn>

        <FadeIn delay={350}>
          <div style={styles.caseInfo}>
            <h3 style={styles.caseTitle}>
              Full Denture — Occlusal Plane &amp; Midline Correction
            </h3>
            <p style={styles.caseDesc}>
              A denture design where the midline, canine position, occlusal plane, and occlusion all needed correction before try-in — corrected against facial reference landmarks rather than the arch alone.
            </p>
            <Link href="/cases/full-denture-occlusal-midline-correction" style={styles.caseLink}>
              Read the full case &rarr;
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  eyebrow: {
    fontFamily: "var(--font-body)",
    fontSize: 12,
    fontWeight: 500,
    letterSpacing: "0.28em",
    textTransform: "uppercase" as const,
    color: "var(--mo-gold)",
    display: "inline-flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 24,
  },
  dot: {
    width: 6,
    height: 6,
    background: "var(--mo-gold)",
    flexShrink: 0,
  },
  heading: {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: "clamp(32px, 5vw, 57px)",
    lineHeight: 1.15,
    letterSpacing: "-0.01em",
    color: "var(--mo-ivory)",
    marginBottom: 48,
  },
  goldItalic: {
    color: "var(--mo-gold)",
    fontStyle: "italic",
    fontWeight: 400,
  },
  caseInfo: {
    marginTop: 32,
    maxWidth: 640,
  },
  caseTitle: {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: 24,
    color: "var(--mo-ivory)",
    marginBottom: 8,
  },
  caseDesc: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--mo-text-muted)",
    fontStyle: "italic",
    marginBottom: 16,
  },
  caseLink: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--mo-ivory)",
    textDecoration: "none",
    display: "inline-block",
    paddingBottom: 4,
    borderBottom: "1px solid var(--mo-gold)",
  },
};
