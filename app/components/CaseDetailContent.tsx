"use client";

import Link from "next/link";
import { FadeIn } from "./FadeIn";
import { ImageGallery } from "./ImageGallery";

interface CaseNarrative {
  clinicalProblem?: string;
  diagnosticReasoning?: string;
  digitalSolution?: string;
}

interface CaseDetailContentProps {
  type: string;
  title: string;
  images: { src: string; alt: string }[];
  nextSlug?: string;
  nextTitle?: string;
  narrative?: CaseNarrative;
}

export function CaseDetailContent({
  type,
  title,
  images,
  nextSlug,
  nextTitle,
  narrative,
}: CaseDetailContentProps) {
  return (
    <div style={{ paddingTop: 72 }}>
      <section className="section">
        <div className="container">
          <FadeIn>
            <Link href="/cases" style={styles.backLink}>
              &larr; All cases
            </Link>
          </FadeIn>

          <FadeIn delay={100}>
            {images.length > 0 ? (
              <ImageGallery images={images} />
            ) : (
              <div style={styles.pendingBox}>
                <span style={styles.pendingText}>Case imagery pending</span>
              </div>
            )}
          </FadeIn>

          <FadeIn delay={200}>
            <div style={styles.meta}>
              <span style={styles.tag}>{type}</span>
              <span style={styles.dot}>&middot;</span>
              <span style={styles.turnaround}>24h turnaround</span>
            </div>

            <h1 style={styles.title}>{title}</h1>
          </FadeIn>

          {narrative?.clinicalProblem && (
            <FadeIn delay={300}>
              <div style={styles.section}>
                <h2 style={styles.sectionTitle}>The Clinical Problem</h2>
                <p style={styles.sectionBody}>{narrative.clinicalProblem}</p>
              </div>
            </FadeIn>
          )}

          {narrative?.diagnosticReasoning && (
            <FadeIn delay={400}>
              <div style={styles.section}>
                <h2 style={styles.sectionTitle}>The Diagnostic Reasoning</h2>
                <p style={styles.sectionBody}>{narrative.diagnosticReasoning}</p>
              </div>
            </FadeIn>
          )}

          {narrative?.digitalSolution && (
            <FadeIn delay={500}>
              <div style={styles.section}>
                <h2 style={styles.sectionTitle}>The Digital Solution</h2>
                <p style={styles.sectionBody}>{narrative.digitalSolution}</p>
              </div>
            </FadeIn>
          )}

          <div style={styles.hairline} />

          {nextSlug && (
            <FadeIn delay={550}>
              <div style={styles.nextCase}>
                <Link href={`/cases/${nextSlug}`} style={styles.nextLink}>
                  Next case: {nextTitle} &rarr;
                </Link>
              </div>
            </FadeIn>
          )}
        </div>
      </section>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  backLink: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    color: "var(--mo-text-muted)",
    textDecoration: "none",
    display: "inline-block",
    marginBottom: 32,
    letterSpacing: "0.04em",
    transition: "color 0.25s",
  },
  meta: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },
  tag: {
    fontFamily: "var(--font-body)",
    fontSize: 11,
    letterSpacing: "0.16em",
    textTransform: "uppercase",
    color: "var(--mo-gold)",
  },
  dot: {
    color: "var(--mo-text-muted)",
  },
  turnaround: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    color: "var(--mo-text-muted)",
  },
  title: {
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: "clamp(28px, 5vw, 48px)",
    lineHeight: 1.1,
    letterSpacing: "-0.02em",
    color: "var(--mo-ivory)",
    marginBottom: 40,
  },
  hairline: {
    height: 1,
    background: "var(--mo-hairline)",
    margin: "48px 0",
  },
  section: {
    marginBottom: 40,
    maxWidth: 640,
  },
  sectionTitle: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontWeight: 400,
    fontSize: "clamp(22px, 3vw, 32px)",
    color: "var(--mo-ivory)",
    marginBottom: 16,
  },
  bodyTodo: {
    fontFamily: "var(--font-body)",
    fontSize: 16,
    lineHeight: 1.7,
    color: "var(--mo-text-muted)",
    fontStyle: "italic",
  },
  sectionBody: {
    fontFamily: "var(--font-body)",
    fontSize: 16,
    lineHeight: 1.75,
    color: "var(--mo-ivory)",
    whiteSpace: "pre-line" as const,
  },
  pendingBox: {
    width: "100%",
    maxWidth: 800,
    aspectRatio: "16 / 10",
    border: "1px solid var(--mo-hairline-soft)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 40,
  },
  pendingText: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    fontStyle: "italic",
    color: "var(--mo-text-muted)",
    letterSpacing: "0.04em",
  },
  nextCase: {
    paddingTop: 8,
  },
  nextLink: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--mo-ivory)",
    textDecoration: "none",
    display: "inline-block",
    paddingBottom: 4,
    borderBottom: "1px solid var(--mo-gold)",
  },
};
