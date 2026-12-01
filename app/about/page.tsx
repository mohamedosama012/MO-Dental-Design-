import type { Metadata } from "next";
import { FadeIn } from "../components/FadeIn";
import { SITE } from "../../config/site";

// TODO(Dr. Mohamed): supply license registration number. Hidden until set.
const LICENSE_NUMBER = "";

export const metadata: Metadata = {
  title: "About | MO Dental Design",
  description:
    "Dr. Mohamed Osama — licensed dentist and exocad digital design specialist since 2021, working with labs and clinics in the US, Canada, Mexico, Europe, and the Gulf.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | MO Dental Design",
    description:
      "Dr. Mohamed Osama — licensed dentist and exocad digital design specialist since 2021.",
    url: "/about",
    images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: "About MO Dental Design" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About | MO Dental Design",
    description:
      "Dr. Mohamed Osama — licensed dentist and exocad digital design specialist since 2021.",
    images: ["/brand/og-image.png"],
  },
};

const services = [
  "Full Denture",
  "Flexible Partial Denture",
  "Immediate Denture",
  "Copy Denture",
  "Digital Baseplate",
  "Monoblock Dentures",
  "Custom Trays",
  "Crown & Bridge",
  "Veneer",
  "Implant Crown / Custom Abutment",
  "Bite Splint (Stent, Night Guard)",
  "Model Creator",
  "All-on-X",
  "Full Arch / Full Mouth Cases",
  "Smile Design",
  "Mock-Up",
];

const countries = [
  "United States",
  "Canada",
  "Mexico",
  "Saudi Arabia",
  "United Kingdom",
  "Germany",
  "Spain",
  "United Arab Emirates",
  "Egypt",
];

export default function AboutPage() {
  return (
    <div style={{ paddingTop: 120, paddingBottom: 96 }}>
      <div className="container">
        <FadeIn>
          <div style={styles.headerRow}>
            <img
              src="/images/profile.webp"
              alt="Dr. Mohamed Osama, digital dental designer"
              width={259}
              height={480}
              style={styles.photo}
              loading="eager"
              decoding="async"
            />
            <div>
              <span style={styles.eyebrow}>About</span>
              <h1 style={styles.title}>Dr. Mohamed Osama</h1>
              <span style={styles.credentialLine}>
                BDS, CAIRO UNIVERSITY &middot; LICENSED DENTIST, EGYPT &middot; EXOCAD DESIGNER SINCE 2021
              </span>
              {LICENSE_NUMBER && (
                <span style={styles.credentialLine}>LICENSE NO. {LICENSE_NUMBER}</span>
              )}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={150}>
          <div style={styles.section}>
            <h2 style={styles.heading}>Background</h2>
            <p style={styles.body}>
              Dr. Mohamed Osama holds a BDS from the Faculty of Dentistry, Cairo University
              (graduated 2025, Very Good with Honors) and is a licensed dentist in Egypt. Since
              August 2021 he has worked as a freelance digital dental CAD/CAM designer, using
              exocad and Meshmixer for dentists and dental laboratories worldwide.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={250}>
          <div style={styles.section}>
            <h2 style={styles.heading}>Exocad Specialization</h2>
            <p style={styles.body}>
              Every case is designed in exocad, from single-unit restorations to full-arch
              implant cases, with the clinical reasoning behind each decision documented in the
              case studies on this site.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={350}>
          <div style={styles.section}>
            <h2 style={styles.heading}>Services</h2>
            <ul style={styles.serviceList}>
              {services.map((s) => (
                <li key={s} style={styles.serviceItem}>{s}</li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <FadeIn delay={450}>
          <div style={styles.section}>
            <h2 style={styles.heading}>How I Work</h2>
            <p style={styles.body}>
              Upload your scans and prescription, the case is designed in exocad, you review an
              interactive HTML file before anything is milled, and the final files are delivered
              within 24 hours for most cases. Complete dentures are delivered in two stages: a
              try-in design for your review, then the final split files.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={550}>
          <div style={styles.section}>
            <h2 style={styles.heading}>Countries Served</h2>
            <p style={styles.body}>{countries.join(", ")}.</p>
          </div>
        </FadeIn>

        <FadeIn delay={650}>
          <div style={styles.section}>
            <h2 style={styles.heading}>Languages</h2>
            <p style={styles.body}>
              Arabic (native), English (professional working proficiency). Written client
              communication is also handled in Spanish, German, and Italian.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={750}>
          <div style={styles.section}>
            <h2 style={styles.heading}>Working Hours</h2>
            <p style={styles.body}>Working hours cover US time zones.</p>
          </div>
        </FadeIn>

        <FadeIn delay={850}>
          <a
            href={SITE.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Send a case &rarr;
          </a>
        </FadeIn>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  headerRow: {
    display: "flex",
    gap: 40,
    alignItems: "flex-start",
    flexWrap: "wrap" as const,
    marginBottom: 56,
  },
  photo: {
    border: "1px solid var(--mo-hairline)",
    height: 240,
    width: "auto",
    display: "block",
  },
  eyebrow: {
    fontFamily: "var(--font-body)",
    fontSize: 12,
    fontWeight: 500,
    letterSpacing: "0.28em",
    textTransform: "uppercase" as const,
    color: "var(--mo-gold)",
    display: "block",
    marginBottom: 12,
  },
  title: {
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: "clamp(32px, 5vw, 48px)",
    color: "var(--mo-ivory)",
    marginBottom: 12,
  },
  credentialLine: {
    display: "block",
    fontFamily: "var(--font-body)",
    fontSize: 11,
    letterSpacing: "0.14em",
    textTransform: "uppercase" as const,
    color: "var(--mo-ash)",
  },
  section: {
    marginBottom: 40,
    maxWidth: 640,
  },
  heading: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontWeight: 400,
    fontSize: 24,
    color: "var(--mo-ivory)",
    marginBottom: 14,
  },
  body: {
    fontFamily: "var(--font-body)",
    fontSize: 16,
    lineHeight: 1.7,
    color: "var(--mo-text-muted)",
  },
  serviceList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "8px 24px",
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  serviceItem: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--mo-ivory)",
    paddingLeft: 16,
    position: "relative" as const,
    borderLeft: "1px solid var(--mo-hairline)",
  },
};
