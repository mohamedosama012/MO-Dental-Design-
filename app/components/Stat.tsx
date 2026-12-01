"use client";

interface StatProps {
  value: string;
  label: string;
  sublabel?: string;
}

export function Stat({ value, label, sublabel }: StatProps) {
  return (
    <div style={styles.item}>
      <span style={styles.number}>{value}</span>
      <span style={styles.label}>{label}</span>
      {sublabel && <span style={styles.sublabel}>{sublabel}</span>}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  item: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  number: {
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: "clamp(32px, 4vw, 48px)",
    letterSpacing: "-0.02em",
    color: "var(--mo-ivory)",
    lineHeight: 1,
  },
  label: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    fontWeight: 500,
    letterSpacing: "0.06em",
    color: "var(--mo-text-muted)",
  },
  sublabel: {
    fontFamily: "var(--font-body)",
    fontSize: 11,
    color: "var(--mo-text-muted)",
    opacity: 0.7,
  },
};
