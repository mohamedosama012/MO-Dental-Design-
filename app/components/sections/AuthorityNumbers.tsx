"use client";

import { CountUp } from "../CountUp";
import { FadeIn } from "../FadeIn";

export function AuthorityNumbers() {
  return (
    <section className="section">
      <div className="container">
        <div style={styles.hairline} />
        <FadeIn>
          <div className="authority-grid">
            <CountUp end={1000} suffix="+" label="Total Cases" />
            <CountUp end={800} suffix="+" label="Denture Cases" />
            <CountUp end={200} suffix="+" label="Smile Design" sublabel="Cases" />
            <CountUp end={24} suffix="h" label="Turnaround" />
            <CountUp end={95} suffix="%" label="First-Time Seat" sublabel="Rate" />
          </div>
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
};
