"use client";

import { FadeIn } from "../FadeIn";
import { FLAGS } from "../../../config/flags";
import { SITE } from "../../../config/site";

// TODO(Dr. Mohamed): replace with real client quotes. Each quote is used only once confirmed.
const quotes: { quote: string; attribution: string }[] = [
  // { quote: "[TODO]", attribution: "[TODO: first name or initials, lab/clinic type, country]" },
];

export function Testimonials() {
  if (!FLAGS.SHOW_TESTIMONIALS && !FLAGS.SHOW_FIVERR_BADGE) return null;

  return (
    <section className="section">
      <div className="container">
        <div style={styles.hairline} />

        {FLAGS.SHOW_FIVERR_BADGE && SITE.social.fiverr && (
          <FadeIn>
            <a
              href={SITE.social.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.fiverrBadge}
            >
              Fiverr Level 2 &middot; 4.9
            </a>
          </FadeIn>
        )}

        {FLAGS.SHOW_TESTIMONIALS && (
          <div style={styles.grid}>
            {quotes.map((q, i) => (
              <FadeIn key={q.attribution} delay={i * 120}>
                <div style={styles.card}>
                  <p style={styles.quote}>&ldquo;{q.quote}&rdquo;</p>
                  <span style={styles.attribution}>{q.attribution}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        )}

        <div style={{ ...styles.hairline, marginTop: 64 }} />
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  hairline: {
    height: 1,
    background: "var(--mo-hairline)",
  },
  fiverrBadge: {
    display: "inline-block",
    marginTop: 40,
    fontFamily: "var(--font-body)",
    fontSize: 13,
    letterSpacing: "0.1em",
    textTransform: "uppercase" as const,
    color: "var(--mo-gold)",
    textDecoration: "none",
    borderBottom: "1px solid var(--mo-gold)",
    paddingBottom: 4,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 24,
    marginTop: 40,
  },
  card: {
    background: "var(--mo-raised)",
    border: "1px solid var(--mo-hairline-soft)",
    padding: 24,
  },
  quote: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontSize: 17,
    lineHeight: 1.6,
    color: "var(--mo-ivory)",
    marginBottom: 16,
  },
  attribution: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    color: "var(--mo-text-muted)",
    letterSpacing: "0.04em",
  },
};
