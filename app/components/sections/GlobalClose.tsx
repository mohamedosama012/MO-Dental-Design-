"use client";

import { FadeIn } from "../FadeIn";

export function GlobalClose() {
  return (
    <section className="section">
      <div className="container" style={styles.inner}>
        <div style={styles.hairline} />

        <FadeIn>
          <h2 style={styles.heading}>
            Wherever your clinic or lab is,{" "}
            <em style={styles.goldItalic}>your next case can start here.</em>
          </h2>
        </FadeIn>

        <FadeIn delay={200}>
          <a
            href="https://wa.me/qr/XUCW7NNQXMQ7A1"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Send your case &rarr;
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  inner: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    textAlign: "center" as const,
    gap: 40,
  },
  hairline: {
    height: 1,
    background: "var(--mo-hairline)",
    width: "100%",
    marginBottom: 24,
  },
  heading: {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: "clamp(28px, 4vw, 43px)",
    lineHeight: 1.2,
    letterSpacing: "-0.01em",
    color: "var(--mo-ivory)",
    maxWidth: 640,
  },
  goldItalic: {
    color: "var(--mo-gold)",
    fontStyle: "italic",
    fontWeight: 400,
  },
};
