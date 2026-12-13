"use client";

import Link from "next/link";
import { FadeIn } from "../FadeIn";

const featured = [
  {
    slug: "smile-design-case",
    title: "Anterior Smile Redesign",
    type: "Smile Design",
    image: "/images/cases/smile/smile_1_5.webp",
  },
  {
    slug: "immediate-denture",
    title: "Immediate Denture",
    type: "Digital Denture",
    image: "/images/cases/immediate/immediate_1.webp",
  },
  {
    slug: "full-arch-case-2",
    title: "Full-Arch Implant Restoration",
    type: "Full-Arch",
    image: "/images/cases/implant/fullarch_c2_1.webp",
  },
  {
    slug: "bite-splint",
    title: "Bite Splint (Night Guard)",
    type: "Bite Splint",
    image: "/images/cases/splint/splint_2.webp",
  },
];

export function FeaturedCases() {
  return (
    <section className="section">
      <div className="container">
        <FadeIn>
          <div style={styles.eyebrow}>
            <span style={styles.dot} />
            Featured Work
          </div>
          <h2 style={styles.heading}>
            Recent <em style={styles.goldItalic}>cases.</em>
          </h2>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="featured-grid">
            {featured.map((c) => (
              <Link
                key={c.slug}
                href={`/cases/${c.slug}`}
                className="case-card"
                style={styles.card}
              >
                <div style={styles.imageWrap}>
                  <img
                    src={c.image}
                    alt={c.title}
                    style={styles.image}
                    loading="lazy"
                  />
                </div>
                <div style={styles.cardBody}>
                  <span style={styles.tag}>{c.type}</span>
                  <h3 style={styles.cardTitle}>{c.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={350}>
          <div style={styles.viewAll}>
            <Link href="/cases" className="btn-ghost">
              View all cases &rarr;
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
  card: {
    display: "block",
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
    transition: "transform 0.5s cubic-bezier(0.22,0.61,0.36,1)",
  },
  cardBody: {
    padding: "16px 18px",
  },
  tag: {
    fontFamily: "var(--font-body)",
    fontSize: 10,
    letterSpacing: "0.16em",
    textTransform: "uppercase" as const,
    color: "var(--mo-gold)",
    display: "block",
    marginBottom: 6,
  },
  cardTitle: {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: 17,
    color: "var(--mo-ivory)",
    letterSpacing: "-0.01em",
  },
  viewAll: {
    marginTop: 40,
  },
};
