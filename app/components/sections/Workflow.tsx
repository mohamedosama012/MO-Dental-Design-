"use client";

import { FadeIn } from "../FadeIn";
import { WorkflowStep } from "../WorkflowStep";

const steps = [
  {
    number: "1.",
    title: "Upload records",
    detail: "STL files, bite registration, photos",
  },
  {
    number: "2.",
    title: "Clinical design",
    detail: "Built in Exocad based on functional parameters",
  },
  {
    number: "3.",
    title: "HTML review",
    detail: "Interactive 3D file sent for your approval before milling",
  },
  {
    number: "4.",
    title: "Final delivery",
    detail: "Milling-ready STL files within 24 hours",
  },
];

export function Workflow() {
  return (
    <section className="section">
      <div className="container">
        <FadeIn>
          <div style={styles.eyebrow}>
            <span style={styles.dot} />
            How It Works
          </div>
          <h2 style={styles.heading}>
            From scan to <em style={styles.goldItalic}>delivery.</em>
          </h2>
        </FadeIn>

        <FadeIn delay={200}>
          <div style={styles.steps}>
            {steps.map((step) => (
              <WorkflowStep key={step.number} {...step} />
            ))}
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
  steps: {
    maxWidth: 640,
  },
};
