"use client";

import { FadeIn } from "../FadeIn";

export function BeyondSoftware() {
  return (
    <section className="section">
      <div className="container">
        <FadeIn>
          <div style={styles.eyebrow}>
            <span style={styles.dot} />
            Clinical Philosophy
          </div>
        </FadeIn>

        <FadeIn delay={150}>
          <h2 style={styles.heading}>
            Beyond the <em style={styles.goldItalic}>software.</em>
          </h2>
        </FadeIn>

        <FadeIn delay={300}>
          <p style={styles.body}>
            Unlike a software-only designer, clinical reasoning governs every
            decision I make. Function, biology, and occlusion define the
            architecture — not just the visual output. Because I&apos;ve been on
            the other side of the chair.
          </p>
        </FadeIn>

        <div style={styles.examples}>
          {/* TODO: clinical example 1 — e.g. a specific margin/occlusion decision with rationale */}
          <FadeIn delay={450}>
            <p style={styles.example}>
              <span style={styles.arrow}>&rarr;</span>{" "}
              <span style={styles.todoText}>[Clinical example 1 — pending from Dr. Mohamed]</span>
            </p>
          </FadeIn>

          {/* TODO: clinical example 2 */}
          <FadeIn delay={550}>
            <p style={styles.example}>
              <span style={styles.arrow}>&rarr;</span>{" "}
              <span style={styles.todoText}>[Clinical example 2 — pending from Dr. Mohamed]</span>
            </p>
          </FadeIn>

          {/* TODO: clinical example 3 */}
          <FadeIn delay={650}>
            <p style={styles.example}>
              <span style={styles.arrow}>&rarr;</span>{" "}
              <span style={styles.todoText}>[Clinical example 3 — pending from Dr. Mohamed]</span>
            </p>
          </FadeIn>
        </div>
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
    marginBottom: 24,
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
    color: "var(--mo-ivory)",
    maxWidth: 640,
    textAlign: "left" as const,
    marginBottom: 40,
  },
  examples: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 16,
    maxWidth: 640,
  },
  example: {
    fontFamily: "var(--font-body)",
    fontSize: 16,
    lineHeight: 1.6,
    color: "var(--mo-ivory)",
    display: "flex",
    gap: 8,
  },
  arrow: {
    color: "var(--mo-gold)",
    flexShrink: 0,
  },
  todoText: {
    color: "var(--mo-text-muted)",
    fontStyle: "italic",
  },
};
