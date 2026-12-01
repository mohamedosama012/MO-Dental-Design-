"use client";

import Link from "next/link";
import { FadeIn } from "../FadeIn";

const cases = [
  {
    slug: "posterior-palatal-seal",
    image: "/images/cases/posterior-palatal-seal/02-post-dam-seal-depths.webp",
    title: "The Posterior Palatal Seal",
    teach: "The 2mm detail that decides whether a full upper retains",
  },
  {
    slug: "single-unit-restoration",
    image: "/images/cases/single-unit-restoration/03-embrasure-occlusal-gingival.webp",
    title: "Single Unit Restoration",
    teach: "What one crown teaches about contact and occlusion",
  },
  {
    slug: "three-unit-posterior-bridge",
    image: "/images/cases/three-unit-posterior-bridge/02-embrasure-buccal-lingual.webp",
    title: "3-Unit Posterior Bridge",
    teach: "Why a bridge is a system — embrasures, contacts, and curves",
  },
  {
    slug: "maxillary-limiting-structures",
    image: "/images/cases/maxillary-limiting-structures/06-posterior-palatal-seal.webp",
    title: "The Six Limiting Structures — Maxillary Arch",
    teach: "Six anatomical borders — one boundary a denture has to respect",
  },
  {
    slug: "mandibular-limiting-structures",
    image: "/images/cases/mandibular-limiting-structures/01-retromolar-pad.webp",
    title: "The Six Limiting Structures — Mandibular Arch",
    teach: "No palate to hold it down — so the borders have to",
  },
  {
    slug: "optical-illusions-anterior-design",
    image: "/images/cases/optical-illusions-anterior-design/01-intro-same-width-same-length.webp",
    title: "Optical Illusions in Anterior Design",
    teach: "Why two identical teeth can look completely different",
  },
];

export function LearnFromCases() {
  return (
    <section className="section">
      <div className="container">
        <FadeIn>
          <div style={styles.eyebrow}>
            <span style={styles.dot} />
            Case Studies
          </div>
          <h2 style={styles.heading}>
            Learn from <em style={styles.goldItalic}>real cases.</em>
          </h2>
          <p style={styles.subline}>
            Every case on this site is written to teach, not to impress.
          </p>
        </FadeIn>

        <div className="learn-cases-grid" style={styles.grid}>
          {cases.map((c, i) => (
            <FadeIn key={c.slug} delay={200 + i * 150}>
              <Link href={`/cases/${c.slug}`} style={styles.card} className="card">
                {c.image ? (
                  <div style={styles.imageWrap}>
                    <img src={c.image} alt={c.title} style={styles.image} loading="lazy" />
                  </div>
                ) : (
                  <div style={styles.pendingWrap}>
                    <span style={styles.pendingText}>Images pending</span>
                  </div>
                )}
                <div style={styles.cardBody}>
                  <h3 style={styles.cardTitle}>{c.title}</h3>
                  <p style={styles.cardTeach}>{c.teach}</p>
                  <span style={styles.cardLink}>Read the case &rarr;</span>
                </div>
              </Link>
            </FadeIn>
          ))}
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
    fontWeight: 600,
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
  subline: {
    fontFamily: "var(--font-body)",
    fontSize: 17,
    color: "var(--mo-text-muted)",
    maxWidth: 560,
    lineHeight: 1.6,
    marginBottom: 48,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 20,
  },
  pendingWrap: {
    width: "100%",
    aspectRatio: "4 / 3",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "var(--mo-black)",
  },
  pendingText: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    fontStyle: "italic",
    color: "var(--mo-text-muted)",
    letterSpacing: "0.04em",
  },
  card: {
    display: "flex",
    flexDirection: "column" as const,
    background: "var(--mo-raised)",
    border: "1px solid var(--mo-hairline-soft)",
    textDecoration: "none",
    overflow: "hidden",
    transition: "border-color 0.3s cubic-bezier(0.22,0.61,0.36,1)",
  },
  imageWrap: {
    width: "100%",
    overflow: "hidden",
    lineHeight: 0,
  },
  image: {
    width: "100%",
    height: "auto",
    display: "block",
  },
  cardBody: {
    padding: "24px 26px 28px",
    display: "flex",
    flexDirection: "column" as const,
    flex: 1,
  },
  cardTitle: {
    fontFamily: "var(--font-body)",
    fontWeight: 700,
    fontSize: 18,
    color: "var(--mo-ivory)",
    marginBottom: 8,
  },
  cardTeach: {
    fontFamily: "var(--font-body)",
    fontWeight: 400,
    fontSize: 14,
    color: "var(--mo-text-muted)",
    lineHeight: 1.6,
    marginBottom: 16,
    flex: 1,
  },
  cardLink: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--mo-gold)",
    letterSpacing: "0.02em",
  },
};
