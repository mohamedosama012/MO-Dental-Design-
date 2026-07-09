import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "../components/FadeIn";

export const metadata: Metadata = {
  title: "Digital Denture Design | MO Dental Design",
  description:
    "Full, immediate, copy, and flexible partial digital denture design. Clinical reasoning-driven CAD/CAM by Dr. Mohamed Osama.",
};

const services = [
  "Full Denture",
  "Immediate Denture",
  "Copy Denture",
  "Flexible Partial Denture",
  "Digital Baseplate / Try-in Blocks",
  "Custom Trays",
];

export default function DigitalDenturesPage() {
  return (
    <div style={{ paddingTop: 72 }}>
      <section className="section">
        <div className="container">
          <FadeIn>
            <div style={styles.eyebrow}>
              <span style={styles.dot} />
              Pillar Specialization
            </div>

            <h1 style={styles.heading}>
              Digital Denture <em style={styles.goldItalic}>Design</em>
            </h1>

            <p style={styles.intro}>
              A denture isn&apos;t a copy of teeth. It&apos;s a device that has to stay put, spread load, and let someone eat and speak on tissue that&apos;s been changing shape for years. That&apos;s the part the software doesn&apos;t hand you.
            </p>
            <p style={styles.bodyText}>
              I spent years in the lab and chairside before I ever designed a denture on screen. So when I open a case, I&apos;m not looking for a shape that fills the arch — I&apos;m asking where this base is going to hold, where it&apos;s going to move, and which tissue is going to complain three weeks after it&apos;s seated. Every borderline and every tooth I place is answering one of those questions.
            </p>
            <p style={styles.bodyText}>
              This is the work I most want to be known for. Not because it&apos;s the easiest to make look good on a render — it&apos;s the opposite — but because it&apos;s the one where knowing the mouth, not just the mesh, actually shows.
            </p>
          </FadeIn>

          <div style={styles.hairline} />

          <FadeIn delay={150}>
            <div style={styles.servicesBlock}>
              <h2 style={styles.subheading}>Services</h2>
              <div style={styles.servicesList}>
                {services.map((s) => (
                  <div key={s} style={styles.serviceItem}>
                    <span style={styles.arrow}>&rarr;</span>
                    <span style={styles.serviceName}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <div style={styles.hairline} />

          <FadeIn delay={300}>
            <div style={styles.philosophyBlock}>
              <h2 style={styles.subheading}>How I design a denture</h2>

              <div style={styles.principle}>
                <h3 style={styles.principleTitle}>Support goes where the tissue can carry it.</h3>
                <p style={styles.principleText}>
                  The base loads the mouth for years, so I keep the pressure on structures built to take it — the buccal shelf below, the ridge slopes and rugae above — and relieve what can&apos;t: a sharp crest, the incisive papilla, the mid-palatine raphe. Loading the wrong zone is how a denture becomes a sore spot instead of a seat.
                </p>
              </div>

              <div style={styles.principle}>
                <h3 style={styles.principleTitle}>The border is read from anatomy, not traced from the scan.</h3>
                <p style={styles.principleText}>
                  Extension is where retention lives or dies. I follow the mylohyoid line on the lingual, use the retromylohyoid space and the tuberosity where they&apos;re available, and set the posterior palatal seal to the tissue&apos;s actual compressibility. A flange that ignores a muscle attachment will lift every time the patient swallows — no amount of adjustment fixes a border drawn in the wrong place.
                </p>
              </div>

              <div style={styles.principle}>
                <h3 style={styles.principleTitle}>The occlusal scheme is chosen for the ridge, not defaulted.</h3>
                <p style={styles.principleText}>
                  A well-formed ridge tolerates a bilateral balanced setup. A flat or resorbed one doesn&apos;t — the lateral forces just tip the denture off. On those cases I move to a lingualized scheme, keeping the load vertical over the ridge and off the slopes. The ridge decides the occlusion, not the software&apos;s preset.
                </p>
              </div>

              <div style={styles.principle}>
                <h3 style={styles.principleTitle}>The anterior teeth answer to the face.</h3>
                <p style={styles.principleText}>
                  Incisal edge position comes from the upper lip and the smile line, not from centering the teeth on the ridge — the ridge has usually resorbed backward and upward and no longer marks where the teeth stood. I set the front teeth to the face first, then let the arch follow. Get this wrong and the denture works but never looks like it belongs to the person wearing it.
                </p>
              </div>
            </div>
          </FadeIn>

          <div style={styles.hairline} />

          <FadeIn delay={400}>
            <div style={styles.caseLinks}>
              <Link href="/cases/full-denture-occlusal-midline-correction" style={styles.caseLink}>
                Case: Full Denture — Occlusal Plane & Midline Correction &rarr;
              </Link>
              <Link href="/cases/immediate-denture" style={styles.caseLink}>
                Case: Immediate Denture &rarr;
              </Link>
              <Link href="/cases/custom-tray" style={styles.caseLink}>
                Case: Custom Tray &rarr;
              </Link>
              <Link href="/cases/partial-denture" style={styles.caseLink}>
                Case: Partial Denture &rarr;
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  eyebrow: {
    fontFamily: "var(--font-body)",
    fontSize: 12,
    fontWeight: 500,
    letterSpacing: "0.28em",
    textTransform: "uppercase",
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
    fontWeight: 600,
    fontSize: "clamp(36px, 6vw, 64px)",
    lineHeight: 1.08,
    letterSpacing: "-0.02em",
    color: "var(--mo-ivory)",
    marginBottom: 24,
  },
  goldItalic: {
    color: "var(--mo-gold)",
    fontStyle: "italic",
    fontWeight: 500,
  },
  intro: {
    fontFamily: "var(--font-body)",
    fontSize: 17,
    lineHeight: 1.7,
    color: "var(--mo-text-muted)",
    maxWidth: 640,
    fontStyle: "italic",
  },
  hairline: {
    height: 1,
    background: "var(--mo-hairline)",
    margin: "48px 0",
  },
  servicesBlock: {
    maxWidth: 640,
  },
  subheading: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontWeight: 400,
    fontSize: "clamp(24px, 3.5vw, 36px)",
    color: "var(--mo-ivory)",
    marginBottom: 24,
  },
  servicesList: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },
  serviceItem: {
    display: "flex",
    gap: 12,
    alignItems: "baseline",
  },
  arrow: {
    color: "var(--mo-gold)",
    fontSize: 16,
    flexShrink: 0,
  },
  serviceName: {
    fontFamily: "var(--font-body)",
    fontSize: 16,
    color: "var(--mo-ivory)",
  },
  philosophyBlock: {
    maxWidth: 640,
  },
  bodyText: {
    fontFamily: "var(--font-body)",
    fontSize: 16,
    lineHeight: 1.7,
    color: "var(--mo-ivory)",
    maxWidth: 640,
    marginTop: 20,
  },
  principle: {
    marginBottom: 32,
  },
  principleTitle: {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: 18,
    color: "var(--mo-ivory)",
    marginBottom: 8,
    lineHeight: 1.3,
  },
  principleText: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--mo-text-muted)",
    lineHeight: 1.7,
    maxWidth: 640,
  },
  caseLinks: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  caseLink: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--mo-ivory)",
    textDecoration: "none",
    display: "inline-block",
    paddingBottom: 4,
    borderBottom: "1px solid var(--mo-gold)",
    width: "fit-content",
  },
};
