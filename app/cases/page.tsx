"use client";

import { useState } from "react";
import Link from "next/link";
import { FadeIn } from "../components/FadeIn";

const allCases = [
  {
    slug: "full-arch-case-2",
    type: "Full-Arch",
    title: "Full-Arch Implant Restoration — Case 2",
    description: "Scan, design and finished prosthesis, shown side by side.",
    image: "/images/cases/implant/fullarch_c2_1.webp",
  },
  {
    slug: "full-arch-case-3",
    type: "Full-Arch",
    title: "Full-Arch Implant Restoration — Case 3",
    description: "Scan, design and finished prosthesis, shown side by side.",
    image: "/images/cases/implant/fullarch_c3_1.webp",
  },
  {
    slug: "full-arch-case-4",
    type: "Full-Arch",
    title: "Full-Arch Implant Restoration — Case 4",
    description: "Scan, design and finished prosthesis, shown side by side.",
    image: "/images/cases/implant/fullarch_c4_2.webp",
  },
  {
    slug: "full-denture-occlusal-midline-correction",
    type: "Digital Denture",
    title: "Full Denture — Occlusal Plane & Midline Correction",
    description: "A denture design where the midline, canine position, occlusal plane, and occlusion all needed correction before try-in — corrected against facial reference landmarks rather than the arch alone.",
    image: "/images/cases/full-denture-occlusal-midline-correction/01-clinical-photo-midline-canine.webp",
  },
  {
    slug: "three-unit-posterior-bridge",
    type: "Crown & Bridge",
    title: "3-Unit Posterior Bridge — Embrasure & Occlusal System Design",
    description: "A three-unit span checked at every embrasure and contact, and verified against the arch's own curve of Spee and curve of Wilson before the design was finalized.",
    image: "/images/cases/three-unit-posterior-bridge/01-bridge-design-cad-vs-final.webp",
  },
  {
    slug: "posterior-palatal-seal",
    type: "Digital Denture",
    title: "The Posterior Palatal Seal",
    description: "Retention in a full upper denture comes from a border seal graded to the tissue — 2–3mm at the midline, 4–6mm through the paramedian zone, tapering to 0.5–1mm near the hamular notch.",
    image: "/images/cases/posterior-palatal-seal/02-post-dam-seal-depths.webp",
  },
  {
    slug: "maxillary-limiting-structures",
    type: "Digital Denture",
    title: "The Six Limiting Structures — Maxillary Arch",
    description: "Six anatomical borders — labial frenum, labial vestibule, buccal frenum, buccal vestibule, hamular notch, and posterior palatal seal — read as one continuous boundary a denture has to respect.",
    image: "/images/cases/maxillary-limiting-structures/06-posterior-palatal-seal.webp",
  },
  {
    slug: "mandibular-limiting-structures",
    type: "Digital Denture",
    title: "The Six Limiting Structures — Mandibular Arch",
    description: "No palate to hold it down — retromolar pad, buccal vestibule, buccal frenum, retromylohyoid fossa, lingual frenum, and labial vestibule read as the borders that decide whether a lower denture holds.",
    image: "/images/cases/mandibular-limiting-structures/01-retromolar-pad.webp",
  },
  {
    slug: "optical-illusions-anterior-design",
    type: "Smile Design",
    title: "Optical Illusions in Anterior Design",
    description: "Line angles, facial contour, surface texture direction, incisal embrasures, and light reflection — the visual cues that decide whether a smile reads youthful or aged, wide or narrow.",
    image: "/images/cases/optical-illusions-anterior-design/01-intro-same-width-same-length.webp",
  },
  {
    slug: "single-unit-restoration",
    type: "Crown & Bridge",
    title: "Single Unit Crown",
    description: "One tooth, done properly — where the contact and the occlusion have nowhere to hide.",
    image: "/images/cases/single-unit-restoration/01-crown-design-cad-vs-final.webp",
  },
  {
    slug: "immediate-denture",
    type: "Digital Denture",
    title: "Immediate Denture",
    description: "Pre-extraction digital denture with planned alveoloplasty contour.",
    image: "/images/cases/immediate/immediate_1.webp",
  },
  {
    slug: "custom-tray",
    type: "Digital Denture",
    title: "Custom Tray & Try-in",
    description: "Get this stage wrong and everything after it inherits the error. It’s the quiet foundation of the whole denture.",
    image: "/images/cases/denture/tray_1.webp",
  },
  {
    slug: "smile-design-case",
    type: "Smile Design",
    title: "Anterior Smile Redesign — Case 1",
    description: "The upper lip decides where the incisal edges go. I designed the teeth to that, then let the shape follow.",
    image: "/images/cases/smile/smile_1_4.webp",
  },
  {
    slug: "smile-design-2",
    type: "Smile Design",
    title: "Anterior Smile Redesign — Case 2",
    description: "Worn, uneven, and aging the whole face. Rebuilt to look like teeth this patient could have grown.",
    image: "/images/cases/smile/smile_2_4.webp",
  },
  {
    slug: "full-arch-lower",
    type: "Full-Arch",
    title: "Full-Arch Lower — Implant-Supported",
    description: "The lower arch is always the harder one. Less bone to work with, more movement, and an occlusion you can’t afford to approximate.",
    image: "/images/cases/implant/allonx_lower_3.webp",
  },
  {
    slug: "full-mouth-rehab",
    type: "Full-Arch",
    title: "Full Mouth Rehabilitation",
    description: "You can’t correct a bite by treating half of it. Both arches were planned together, as one problem.",
    image: "/images/cases/implant/fullmouth_3.webp",
  },
  {
    slug: "crown-bridge",
    type: "Crown & Bridge",
    title: "Crown & Bridge",
    description: "Most remakes I see come from the margin and the contact. I’d rather spend the time there than send something back for adjustment.",
    image: "/images/cases/crown/crown_1.webp",
  },
  {
    slug: "full-mouth-crown",
    type: "Crown & Bridge",
    title: "Full Mouth Crown Reconstruction",
    description: "The bite had collapsed and lost its height. We brought it back tooth by tooth, and gave the joint room to sit properly again.",
    image: "/images/cases/crown/fullmouth_crown_1.webp",
  },
  {
    slug: "partial-denture",
    type: "Partial Denture",
    title: "Partial Denture Framework",
    description: "Clasp and connector placement comes from what the remaining teeth can actually carry. The abutments write the design, not the software.",
    image: "/images/cases/partial/partial_1.webp",
  },
  {
    slug: "single-unit",
    type: "Single Denture",
    title: "Single Denture",
    description: "One tooth sounds simple until the contact and the occlusion have to be exact. There’s nowhere for a shortcut to hide on a single unit.",
    image: "/images/cases/single/single_1.webp",
  },
  {
    slug: "bite-splint",
    type: "Bite Splint",
    title: "Bite Splint (Night Guard)",
    description: "A splint that doesn’t fit precisely just becomes another thing for the bite to fight. Every contact is built to guide the jaw, not resist it.",
    image: "/images/cases/splint/splint_2.webp",
  },
];

const categories = ["All", "Digital Denture", "Smile Design", "Full-Arch", "Crown & Bridge", "Partial Denture", "Single Denture", "Bite Splint"];

export default function CasesPage() {
  const [active, setActive] = useState("All");

  const filtered = active === "All"
    ? allCases
    : allCases.filter((c) => c.type === active);

  return (
    <div style={{ paddingTop: 72 }}>
      <section className="section">
        <div className="container">
          <FadeIn>
            <div style={styles.eyebrow}>
              <span style={styles.dot} />
              Case Studies
            </div>
            <h1 style={styles.heading}>
              Clinical reasoning, <em style={styles.goldItalic}>documented.</em>
            </h1>
            <p style={styles.intro}>
              Each case exposes the diagnostic thinking behind the design — not just the before and after.
            </p>
          </FadeIn>

          <FadeIn delay={150}>
            <div style={styles.filters}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className="filter-btn"
                  style={{
                    color: active === cat ? "var(--mo-ivory)" : "var(--mo-text-muted)",
                    borderWidth: 1,
                    borderStyle: "solid",
                    borderColor: active === cat ? "var(--mo-gold)" : "var(--mo-hairline-soft)",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={250}>
            <p style={styles.countLabel}>
              {filtered.length} {filtered.length === 1 ? "case" : "cases"}
            </p>
            <div className="cases-grid">
              {filtered.map((c) => (
                <Link key={c.slug} href={`/cases/${c.slug}`} className="case-card">
                  {c.image ? (
                    <div style={styles.imageWrap}>
                      <img src={c.image} alt={c.title} style={styles.image} loading="lazy" />
                    </div>
                  ) : (
                    <div style={styles.pendingWrap}>
                      <span style={styles.pendingText}>Images pending</span>
                    </div>
                  )}
                  <div style={styles.cardBody}>
                    <span style={styles.tag}>{c.type}</span>
                    <h3 style={styles.cardTitle}>{c.title}</h3>
                    <p style={styles.cardDesc}>{c.description}</p>
                    <span style={styles.readMore}>Read case &rarr;</span>
                  </div>
                </Link>
              ))}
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
    fontWeight: 500,
    fontSize: "clamp(32px, 5vw, 57px)",
    lineHeight: 1.15,
    letterSpacing: "-0.01em",
    color: "var(--mo-ivory)",
    marginBottom: 16,
  },
  goldItalic: {
    color: "var(--mo-gold)",
    fontStyle: "italic",
    fontWeight: 400,
  },
  intro: {
    fontFamily: "var(--font-body)",
    fontSize: 17,
    color: "var(--mo-text-muted)",
    maxWidth: 560,
    lineHeight: 1.6,
    marginBottom: 40,
  },
  filters: {
    display: "flex",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 48,
  },
  imageWrap: {
    width: "100%",
    overflow: "hidden",
    lineHeight: 0,
  },
  image: {
    width: "100%",
    height: "auto",
    display: "block",
    transition: "transform 0.5s cubic-bezier(0.22,0.61,0.36,1)",
  },
  pendingWrap: {
    width: "100%",
    aspectRatio: "4 / 3",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "var(--mo-raised)",
  },
  pendingText: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    fontStyle: "italic",
    color: "var(--mo-text-muted)",
    letterSpacing: "0.04em",
  },
  cardBody: {
    padding: "24px 22px",
  },
  tag: {
    fontFamily: "var(--font-body)",
    fontSize: 11,
    letterSpacing: "0.16em",
    textTransform: "uppercase",
    color: "var(--mo-gold)",
    display: "block",
    marginBottom: 10,
  },
  cardTitle: {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: 20,
    color: "var(--mo-ivory)",
    marginBottom: 8,
    letterSpacing: "-0.01em",
  },
  cardDesc: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--mo-text-muted)",
    lineHeight: 1.6,
    marginBottom: 16,
  },
  readMore: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    color: "var(--mo-ivory)",
    letterSpacing: "0.04em",
  },
  countLabel: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    color: "var(--mo-text-muted)",
    marginBottom: 20,
    letterSpacing: "0.04em",
  },
};
