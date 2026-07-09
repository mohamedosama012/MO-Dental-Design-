"use client";

import { FadeIn } from "../FadeIn";

export function HtmlReviewDemos() {
  return (
    <section className="section">
      <div className="container">
        <FadeIn>
          <div style={styles.eyebrow}>
            <span style={styles.dot} />
            What You Receive
          </div>
          <h2 style={styles.heading}>
            Interactive <em style={styles.goldItalic}>HTML review.</em>
          </h2>
          <p style={styles.body}>
            Every case includes an interactive 3D review file — rotate, zoom,
            and inspect the design before approving it for production.
          </p>
        </FadeIn>

        <FadeIn delay={200}>
          <div style={styles.placeholder}>
            <div style={styles.placeholderInner}>
              <div style={styles.mockBrowser}>
                <div style={styles.browserBar}>
                  <span style={styles.browserDot} />
                  <span style={styles.browserDot} />
                  <span style={styles.browserDot} />
                  <span style={styles.browserUrl}>review_case_001.html</span>
                </div>
                <div style={styles.browserContent}>
                  <div style={styles.icon3d}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--mo-gold)" strokeWidth="1">
                      <path d="M12 2L2 7l10 5 10-5-10-5z" />
                      <path d="M2 17l10 5 10-5" />
                      <path d="M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <span style={styles.placeholderLabel}>
                    Interactive 3D review
                  </span>
                  <span style={styles.placeholderSub}>
                    Rotate, zoom, and inspect every surface before approving for milling
                  </span>
                </div>
              </div>
              <p style={styles.placeholderNote}>
                [Live demo files — pending from Dr. Mohamed]
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={350}>
          <div style={styles.features}>
            <div style={styles.featureItem}>
              <span style={styles.featureArrow}>&rarr;</span>
              <span style={styles.featureText}>Full 360-degree rotation of the final design</span>
            </div>
            <div style={styles.featureItem}>
              <span style={styles.featureArrow}>&rarr;</span>
              <span style={styles.featureText}>Zoom into margins, contacts, and occlusal surfaces</span>
            </div>
            <div style={styles.featureItem}>
              <span style={styles.featureArrow}>&rarr;</span>
              <span style={styles.featureText}>Approve or request changes before milling begins</span>
            </div>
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
    marginBottom: 16,
  },
  goldItalic: {
    color: "var(--mo-gold)",
    fontStyle: "italic",
    fontWeight: 400,
  },
  body: {
    fontFamily: "var(--font-body)",
    fontSize: 17,
    lineHeight: 1.7,
    color: "var(--mo-text-muted)",
    maxWidth: 560,
    textAlign: "left" as const,
    marginBottom: 40,
  },
  placeholder: {
    maxWidth: 800,
    marginBottom: 40,
  },
  placeholderInner: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 16,
  },
  mockBrowser: {
    border: "1px solid var(--mo-hairline-soft)",
    background: "var(--mo-raised)",
    overflow: "hidden",
  },
  browserBar: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "10px 16px",
    borderBottom: "1px solid var(--mo-hairline-soft)",
  },
  browserDot: {
    width: 8,
    height: 8,
    background: "rgba(245,241,232,0.12)",
    display: "block",
  },
  browserUrl: {
    fontFamily: "var(--font-body)",
    fontSize: 11,
    color: "var(--mo-text-muted)",
    marginLeft: 12,
    letterSpacing: "0.04em",
  },
  browserContent: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    justifyContent: "center",
    padding: "64px 40px",
    gap: 16,
    minHeight: 280,
  },
  icon3d: {
    opacity: 0.6,
  },
  placeholderLabel: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontSize: 20,
    color: "var(--mo-ivory)",
  },
  placeholderSub: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--mo-text-muted)",
    maxWidth: 360,
    textAlign: "center" as const,
    lineHeight: 1.5,
  },
  placeholderNote: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    color: "var(--mo-text-muted)",
    fontStyle: "italic",
  },
  features: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 14,
    maxWidth: 560,
  },
  featureItem: {
    display: "flex",
    gap: 10,
    alignItems: "baseline",
  },
  featureArrow: {
    color: "var(--mo-gold)",
    flexShrink: 0,
    fontSize: 16,
  },
  featureText: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--mo-ivory)",
    lineHeight: 1.5,
  },
};
