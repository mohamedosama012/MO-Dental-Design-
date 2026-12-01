import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FLAGS } from "../../../config/flags";
import { SITE } from "../../../config/site";
import es from "../../../config/es.json";

export const metadata: Metadata = {
  title: "Enviar un Caso | MO Dental Design",
  description:
    "Envíe escaneos, registro de mordida y prescripción para iniciar su caso. Entrega en 24 horas para la mayoría de los diseños.",
  alternates: {
    canonical: "/es/send-a-case",
    languages: {
      en: "/send-a-case",
      es: "/es/send-a-case",
    },
  },
};

export default function SpanishSendACasePage() {
  if (!FLAGS.SHOW_SPANISH) {
    notFound();
  }

  const whatsappUrl = SITE.whatsapp.link(es.whatsapp.prefilledMessage);

  return (
    <div style={{ paddingTop: 120, paddingBottom: 96 }}>
      <div className="container" style={{ maxWidth: 640 }}>
        <span style={styles.eyebrow}>{es.sendACase.eyebrow}</span>
        <h1 style={styles.heading}>{es.sendACase.heading}</h1>

        <div style={styles.details}>
          <div style={styles.row}>
            <span style={styles.label}>{es.sendACase.turnaroundLabel}</span>
            <span style={styles.value}>{es.sendACase.turnaroundValue}</span>
          </div>
          <div style={styles.hairlineThin} />
          <div style={styles.row}>
            <span style={styles.label}>{es.sendACase.deliveryLabel}</span>
            <span style={styles.value}>{es.sendACase.deliveryValue}</span>
          </div>
          <div style={styles.hairlineThin} />
          <div style={styles.row}>
            <span style={styles.label}>{es.sendACase.pricingLabel}</span>
            <span style={styles.value}>{es.sendACase.pricingValue}</span>
          </div>
        </div>

        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
          {es.sendACase.ctaWhatsapp}
        </a>
        <div>
          <a href={`mailto:${SITE.email}`} style={styles.emailLink}>
            {es.sendACase.ctaEmail} {SITE.email}
          </a>
        </div>

        <div style={styles.hairline} />

        <p style={styles.promo}>{es.sendACase.promo}</p>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  eyebrow: {
    display: "inline-flex",
    fontFamily: "var(--font-body)",
    fontSize: 12,
    fontWeight: 500,
    letterSpacing: "0.28em",
    textTransform: "uppercase" as const,
    color: "var(--mo-gold)",
    marginBottom: 24,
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
  details: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 16,
    marginBottom: 40,
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    gap: 16,
    flexWrap: "wrap" as const,
  },
  label: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    letterSpacing: "0.14em",
    textTransform: "uppercase" as const,
    color: "var(--mo-gold)",
    flexShrink: 0,
  },
  value: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--mo-ivory)",
    textAlign: "right" as const,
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
  emailLink: {
    display: "inline-block",
    marginTop: 16,
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--mo-text-muted)",
    textDecoration: "underline",
  },
  promo: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontSize: 18,
    color: "var(--mo-text-muted)",
    lineHeight: 1.6,
    maxWidth: 480,
  },
};
