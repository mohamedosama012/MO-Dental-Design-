import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FLAGS } from "../../config/flags";
import { SITE } from "../../config/site";
import es from "../../config/es.json";

export const metadata: Metadata = {
  title: "MO Dental Design | Dr. Mohamed Osama",
  description:
    "Diseño dental digital basado en razonamiento clínico. Dr. Mohamed Osama — el dentista que diseña. Especialista en exocad.",
  alternates: {
    canonical: "/es",
    languages: {
      en: "/",
      es: "/es",
    },
  },
};

const featured = [
  { slug: "smile-design-case", title: "Rediseño de Sonrisa Anterior", image: "/images/cases/smile/smile_1_5.webp" },
  { slug: "immediate-denture", title: "Dentadura Inmediata", image: "/images/cases/immediate/immediate_1.webp" },
  { slug: "full-arch-case-2", title: "Restauración de Arco Completo sobre Implantes", image: "/images/cases/implant/fullarch_c2_1.webp" },
];

export default function SpanishHomePage() {
  if (!FLAGS.SHOW_SPANISH) {
    notFound();
  }

  const whatsappUrl = SITE.whatsapp.link(es.whatsapp.prefilledMessage);

  return (
    <div style={{ paddingTop: 120, paddingBottom: 96 }}>
      <div className="container">
        <span style={styles.credentialLine}>{es.hero.credentialLine}</span>
        <h1 style={styles.headline}>
          El dentista <em style={styles.goldItalic}>que diseña.</em>
        </h1>
        <p style={styles.subline}>{es.hero.subline}</p>

        <div style={styles.ctaRow}>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            {es.hero.ctaPrimary}
          </a>
          <Link href="/es/send-a-case" className="btn-ghost">
            {es.hero.ctaSecondary}
          </Link>
        </div>

        <div style={styles.hairline} />

        <span style={styles.eyebrow}>{es.cases.eyebrow}</span>
        <div className="featured-grid" style={styles.grid}>
          {featured.map((c) => (
            <Link key={c.slug} href={`/cases/${c.slug}`} className="case-card" style={styles.card}>
              <img src={c.image} alt={c.title} style={styles.cardImage} loading="lazy" decoding="async" />
              <span style={styles.cardTitle}>{c.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  credentialLine: {
    display: "block",
    marginBottom: 16,
    fontFamily: "var(--font-body)",
    fontSize: 11,
    letterSpacing: "0.18em",
    textTransform: "uppercase" as const,
    color: "var(--mo-ash)",
  },
  headline: {
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: "clamp(32px, 5vw, 64px)",
    lineHeight: 1.08,
    letterSpacing: "-0.02em",
    color: "var(--mo-ivory)",
    marginBottom: 20,
  },
  goldItalic: {
    color: "var(--mo-gold)",
    fontStyle: "italic",
    fontWeight: 500,
  },
  subline: {
    fontFamily: "var(--font-body)",
    fontSize: "clamp(16px, 2vw, 18px)",
    color: "var(--mo-text-muted)",
    maxWidth: 480,
    lineHeight: 1.6,
    marginBottom: 32,
  },
  ctaRow: {
    display: "flex",
    gap: 16,
    flexWrap: "wrap" as const,
  },
  hairline: {
    height: 1,
    background: "var(--mo-hairline)",
    margin: "64px 0 40px",
  },
  eyebrow: {
    display: "block",
    fontFamily: "var(--font-body)",
    fontSize: 12,
    fontWeight: 500,
    letterSpacing: "0.28em",
    textTransform: "uppercase" as const,
    color: "var(--mo-gold)",
    marginBottom: 24,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 24,
  },
  card: {
    textDecoration: "none",
    display: "block",
  },
  cardImage: {
    width: "100%",
    height: 200,
    objectFit: "cover" as const,
    display: "block",
    border: "1px solid var(--mo-hairline-soft)",
    marginBottom: 12,
  },
  cardTitle: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--mo-ivory)",
  },
};
