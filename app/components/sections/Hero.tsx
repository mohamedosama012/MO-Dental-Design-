"use client";

import Link from "next/link";
import { FadeIn } from "../FadeIn";
import { SITE } from "../../../config/site";
import { track } from "../../lib/track";

export function HeroSection() {
  return (
    <section style={styles.hero}>
      <div style={styles.bgPattern} />
      <div className="container hero-inner" style={styles.inner}>
        <FadeIn delay={0} className="hero-photo-wrap">
          <div className="hero-photo-frame" style={styles.photoFrame}>
            <img
              className="hero-photo-img"
              src="/images/profile.webp"
              alt="Dr. Mohamed Osama, digital dental designer"
              width={518}
              height={960}
              style={styles.photo}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </FadeIn>

        <div className="hero-content" style={styles.content}>
          <FadeIn delay={200} className="hero-brand-block">
            <div style={styles.brandBlock}>
              <span style={styles.moMark}>MO</span>
              <div style={styles.goldLine} />
              <span style={styles.brandName}>Dental Design</span>
            </div>
          </FadeIn>

          <FadeIn delay={350}>
            <span style={styles.drName}>Dr. Mohamed Osama</span>
          </FadeIn>

          <FadeIn delay={500}>
            <h1 style={styles.headline}>
              The dentist{" "}
              <em style={styles.goldItalic}>who designs.</em>
            </h1>
          </FadeIn>

          <FadeIn delay={650}>
            <p style={styles.subline}>
              CAD/CAM design built on clinical reasoning — not just software output.
            </p>
            <span style={styles.credentialLine}>
              BDS, CAIRO UNIVERSITY &middot; LICENSED DENTIST, EGYPT &middot; EXOCAD DESIGNER SINCE 2021
            </span>
          </FadeIn>

          <FadeIn delay={800}>
            <div style={styles.ctaRow}>
              <a
                href={SITE.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                onClick={() => track("whatsapp_click", { source: "hero_cta" })}
              >
                Send your case &rarr;
              </a>
              <Link href="/cases" className="btn-ghost">
                View cases
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>

      <div style={styles.scrollHint}>
        <FadeIn delay={1200}>
          <div style={styles.scrollLine} />
        </FadeIn>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  hero: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 72,
    position: "relative",
    overflow: "hidden",
  },
  bgPattern: {
    position: "absolute",
    inset: 0,
    backgroundImage: "url(/images/bg/dental_pattern.png)",
    backgroundSize: "400px",
    backgroundRepeat: "repeat",
    opacity: 0.03,
    pointerEvents: "none",
  },
  inner: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 64,
    paddingTop: 80,
    paddingBottom: 80,
    position: "relative",
    zIndex: 1,
  },
  photoFrame: {
    border: "1px solid var(--mo-hairline)",
    lineHeight: 0,
    flexShrink: 0,
  },
  photo: {
    height: 480,
    width: "auto",
    maxWidth: "100%",
    display: "block",
  },
  content: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    textAlign: "left",
    gap: 20,
    flex: 1,
  },
  brandBlock: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 0,
  },
  moMark: {
    fontFamily: "var(--font-wordmark)",
    fontWeight: 600,
    fontSize: "clamp(48px, 8vw, 76px)",
    letterSpacing: "0.04em",
    color: "var(--mo-ivory)",
    lineHeight: 1,
  },
  goldLine: {
    width: 80,
    height: 1,
    background: "var(--mo-gold)",
    opacity: 0.8,
    margin: "16px 0",
  },
  brandName: {
    fontFamily: "var(--font-body)",
    fontWeight: 500,
    fontSize: 12,
    letterSpacing: "0.38em",
    textTransform: "uppercase" as const,
    color: "var(--mo-ash)",
  },
  drName: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    fontWeight: 400,
    color: "var(--mo-ivory)",
    letterSpacing: "0.04em",
  },
  headline: {
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: "clamp(32px, 5vw, 64px)",
    lineHeight: 1.08,
    letterSpacing: "-0.02em",
    color: "var(--mo-ivory)",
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
  },
  credentialLine: {
    display: "block",
    marginTop: 14,
    fontFamily: "var(--font-body)",
    fontSize: 11,
    letterSpacing: "0.18em",
    textTransform: "uppercase" as const,
    color: "var(--mo-ash)",
  },
  ctaRow: {
    display: "flex",
    gap: 16,
    marginTop: 8,
    flexWrap: "wrap" as const,
  },
  scrollHint: {
    position: "absolute",
    bottom: 32,
    left: "50%",
    transform: "translateX(-50%)",
  },
  scrollLine: {
    width: 1,
    height: 48,
    background: "linear-gradient(to bottom, var(--mo-gold), transparent)",
    opacity: 0.4,
  },
};
