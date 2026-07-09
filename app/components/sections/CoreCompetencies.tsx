"use client";

import Link from "next/link";
import { FadeIn } from "../FadeIn";

export function CoreCompetencies() {
  return (
    <section className="section">
      <div className="container">
        <FadeIn>
          <div style={styles.eyebrow}>
            <span style={styles.dot} />
            Core Competencies
          </div>
        </FadeIn>

        <FadeIn delay={150}>
          <div className="competencies-grid">
            <Link href="/digital-dentures" style={{ ...cardBase, gridRow: "1", textDecoration: "none" }} className="card">
              <span style={styles.kicker}>Primary Specialization</span>
              <h3 style={styles.titleGold}>Digital Denture Design</h3>
              <p style={styles.body}>
                Full &middot; Immediate &middot; Copy &middot; Flexible Partial &middot;
                Digital Baseplate &middot; Try-in Blocks &middot; Custom Trays
              </p>
              <span style={styles.link}>Learn more &rarr;</span>
            </Link>

            <Link href="/cases?filter=smile" style={{ ...cardBase, textDecoration: "none" }} className="card">
              <span style={styles.kicker}>Esthetic</span>
              <h3 style={styles.titleIvory}>Smile Design</h3>
              <p style={styles.body}>
                Anterior esthetic cases with photo-guided digital mockup and facial
                integration planning.
              </p>
              <span style={styles.link}>View cases &rarr;</span>
            </Link>

            <Link href="/cases?filter=arch" style={{ ...cardBase, textDecoration: "none" }} className="card">
              <span style={styles.kicker}>Implant</span>
              <h3 style={styles.titleIvory}>All-on-X / Full-Arch</h3>
              <p style={styles.body}>
                Implant-supported prosthetic design with prosthetically-driven
                positioning and screw-retained workflows.
              </p>
              <span style={styles.link}>View cases &rarr;</span>
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

const cardBase: React.CSSProperties = {
  background: "var(--mo-raised)",
  border: "1px solid var(--mo-hairline-soft)",
  padding: "32px 28px",
  transition: "border-color 0.3s cubic-bezier(0.22,0.61,0.36,1)",
  display: "flex",
  flexDirection: "column",
};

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
    marginBottom: 32,
  },
  dot: {
    width: 6,
    height: 6,
    background: "var(--mo-gold)",
    flexShrink: 0,
  },
  kicker: {
    fontFamily: "var(--font-body)",
    fontSize: 11,
    letterSpacing: "0.16em",
    textTransform: "uppercase" as const,
    color: "var(--mo-gold)",
    display: "block",
    marginBottom: 14,
  },
  titleGold: {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: 24,
    letterSpacing: "-0.01em",
    color: "var(--mo-gold)",
    margin: "0 0 12px",
  },
  titleIvory: {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: 21,
    letterSpacing: "-0.01em",
    color: "var(--mo-ivory)",
    margin: "0 0 10px",
  },
  body: {
    fontFamily: "var(--font-body)",
    color: "var(--mo-text-muted)",
    fontSize: 14,
    lineHeight: 1.6,
    textAlign: "left" as const,
    flex: 1,
  },
  link: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    color: "var(--mo-ivory)",
    letterSpacing: "0.04em",
    marginTop: 16,
  },
};
