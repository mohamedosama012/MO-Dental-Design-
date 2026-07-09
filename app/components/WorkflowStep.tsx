"use client";

import { useState } from "react";

interface WorkflowStepProps {
  number: string;
  title: string;
  detail: string;
}

export function WorkflowStep({ number, title, detail }: WorkflowStepProps) {
  const [open, setOpen] = useState(false);

  return (
    <div style={styles.step}>
      <button
        style={styles.trigger}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <div style={styles.left}>
          <span style={styles.number}>{number}</span>
          <span style={styles.title}>{title}</span>
        </div>
        <span style={{
          ...styles.arrow,
          transform: open ? "rotate(180deg)" : "rotate(0deg)",
        }}>
          &#9662;
        </span>
      </button>
      <div style={{
        ...styles.detail,
        maxHeight: open ? 200 : 0,
        opacity: open ? 1 : 0,
        paddingTop: open ? 16 : 0,
        paddingBottom: open ? 8 : 0,
      }}>
        <span style={styles.arrow_gold}>&rarr;</span> {detail}
      </div>
      <div style={styles.hairline} />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  step: {
    width: "100%",
  },
  trigger: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    padding: "20px 0",
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "var(--mo-ivory)",
  },
  left: {
    display: "flex",
    alignItems: "baseline",
    gap: 16,
  },
  number: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontSize: 20,
    color: "var(--mo-gold)",
    minWidth: 28,
  },
  title: {
    fontFamily: "var(--font-body)",
    fontSize: 16,
    fontWeight: 500,
    color: "var(--mo-ivory)",
  },
  arrow: {
    fontSize: 14,
    color: "var(--mo-gold)",
    transition: "transform 0.3s cubic-bezier(0.22,0.61,0.36,1)",
  },
  detail: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--mo-text-muted)",
    paddingLeft: 44,
    overflow: "hidden",
    transition: "all 0.3s cubic-bezier(0.22,0.61,0.36,1)",
    lineHeight: 1.6,
  },
  arrow_gold: {
    color: "var(--mo-gold)",
    marginRight: 6,
  },
  hairline: {
    height: 1,
    background: "var(--mo-hairline-soft)",
  },
};
