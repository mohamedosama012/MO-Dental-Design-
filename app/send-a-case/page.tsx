"use client";

import { FadeIn } from "../components/FadeIn";

export default function SendACasePage() {
  return (
    <div style={{ paddingTop: 72 }}>
      <section className="section">
        <div className="container" style={styles.inner}>
          <FadeIn>
            <div style={styles.eyebrow}>
              <span style={styles.dot} />
              Start a Case
            </div>

            <h1 style={styles.heading}>
              Send a <em style={styles.goldItalic}>Case</em>
            </h1>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="send-details">
              <div className="send-detail-row">
                <span style={styles.detailLabel}>Turnaround</span>
                <span style={styles.detailValue}>24 hours</span>
              </div>
              <div style={styles.hairlineThin} />
              <div className="send-detail-row">
                <span style={styles.detailLabel}>Delivery</span>
                <span style={styles.detailValue}>
                  Interactive HTML review file, sent for your approval before milling
                </span>
              </div>
              <div style={styles.hairlineThin} />
              <div className="send-detail-row">
                <span style={styles.detailLabel}>Pricing</span>
                <span style={styles.detailValue}>
                  Message me for the current rate card — no published price list
                </span>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <a
              href="https://wa.me/qr/XUCW7NNQXMQ7A1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Message me on WhatsApp &rarr;
            </a>
          </FadeIn>

          <div style={styles.hairline} />

          <FadeIn delay={400}>
            <p style={styles.newClient}>
              New collaboration? Your first case is on me at half the rate —
              because trust should go both ways.
            </p>
          </FadeIn>

        </div>
      </section>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  inner: {
    maxWidth: 640,
  },
  eyebrow: {
    fontFamily: "var(--font-body)",
    fontSize: 12,
    fontWeight: 500,
    letterSpacing: "0.28em",
    textTransform: "uppercase",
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
    fontWeight: 600,
    fontSize: "clamp(36px, 6vw, 64px)",
    lineHeight: 1.08,
    letterSpacing: "-0.02em",
    color: "var(--mo-ivory)",
    marginBottom: 40,
  },
  goldItalic: {
    color: "var(--mo-gold)",
    fontStyle: "italic",
    fontWeight: 500,
  },
  detailLabel: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: "var(--mo-gold)",
    flexShrink: 0,
  },
  detailValue: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--mo-ivory)",
    textAlign: "right",
  },
  hairlineThin: {
    height: 1,
    background: "var(--mo-hairline-soft)",
  },
  hairline: {
    height: 1,
    background: "var(--mo-hairline)",
    margin: "48px 0",
  },
  newClient: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontSize: 18,
    color: "var(--mo-text-muted)",
    lineHeight: 1.6,
    maxWidth: 480,
  },
};
