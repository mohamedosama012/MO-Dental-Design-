"use client";

import { Stat } from "../Stat";
import { FadeIn } from "../FadeIn";
import { FLAGS } from "../../../config/flags";

export function AuthorityNumbers() {
  return (
    <section className="section">
      <div className="container">
        <div style={styles.hairline} />
        <FadeIn>
          {FLAGS.SHOW_STATS ? (
            <>
              <div className="authority-grid">
                <Stat value="1,000+" label="Crowns & Bridges" />
                <Stat value="800+" label="Dentures" />
                <Stat value="300+" label="Smile Design" sublabel="& Veneers" />
                <Stat value="100+" label="All-on-X" />
                <Stat value="24h" label="Turnaround" />
              </div>
              <p style={styles.asOf}>As of 2026</p>
            </>
          ) : (
            <div style={styles.minimal}>
              <Stat value="24h" label="Turnaround" />
              <p style={styles.serving}>
                Serving labs and clinics in the US, Canada, Mexico, Europe and the Gulf.
              </p>
            </div>
          )}
        </FadeIn>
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
  asOf: {
    marginTop: 16,
    fontFamily: "var(--font-body)",
    fontSize: 12,
    color: "var(--mo-text-muted)",
    opacity: 0.7,
  },
  minimal: {
    display: "flex",
    flexWrap: "wrap" as const,
    alignItems: "center",
    gap: 32,
  },
  serving: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--mo-text-muted)",
    lineHeight: 1.6,
    maxWidth: 440,
  },
};
