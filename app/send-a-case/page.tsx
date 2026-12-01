"use client";

import Link from "next/link";
import { FadeIn } from "../components/FadeIn";
import { Testimonials } from "../components/sections/Testimonials";
import { ContactForm } from "../components/ContactForm";
import { SITE } from "../../config/site";
import { FLAGS } from "../../config/flags";
import { track } from "../lib/track";

const generalChecklist = [
  "Upper and lower scans (STL / PLY / OBJ / DCM, or exocad project files)",
  "Bite registration or bite scan",
  "Prescription (tooth numbers, restoration type, material, shade)",
  "Clinical photos if available (smile, retracted, full face)",
  "Notes",
];

const implantChecklist = ["Scan body scans", "Implant system / platform"];

const dentureChecklist = [
  "Edentulous arch scans (or scanned border-molded impressions)",
  "Vertical dimension / jaw relation record",
];

const faqs: { q: string; a: string }[] = [
  {
    q: "What turnaround should I expect?",
    a: "24 hours for most cases. Complete dentures are delivered in two stages: a try-in design for your review, then the final split files.",
  },
  {
    q: "What file formats do you accept?",
    a: "STL, PLY, OBJ, and DCM, or exocad project files. Scans from 3Shape TRIOS, Medit, iTero, Primescan, and other scanners that export open formats all work.",
  },
  {
    q: "What software do you design in?",
    a: "exocad, with Meshmixer for additional mesh work where needed.",
  },
  {
    q: "Do you work with dentists directly, or only through labs?",
    a: "Both — cases come from dentists and dental laboratories worldwide.",
  },
  {
    q: "What time zone do you work in?",
    a: "Working hours cover US time zones.",
  },
  {
    q: "What languages can I use to communicate?",
    a: "Arabic and English for conversation; written case communication is also handled in Spanish, German, and Italian.",
  },
];

export default function SendACasePage() {
  return (
    <div style={{ paddingTop: 72 }}>
      <section className="section">
        <div className="container" style={styles.inner}>
          <FadeIn>
            <div style={styles.eyebrow}>
              <span style={styles.dot} />
              Start a Case
            </div>

            <h1 style={styles.heading}>
              Send a <em style={styles.goldItalic}>Case</em>
            </h1>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="send-details">
              <div className="send-detail-row">
                <span style={styles.detailLabel}>Turnaround</span>
                <span style={styles.detailValue}>
                  24 hours — dentures in two stages (try-in, then final)
                </span>
              </div>
              <div style={styles.hairlineThin} />
              <div className="send-detail-row">
                <span style={styles.detailLabel}>Delivery</span>
                <span style={styles.detailValue}>
                  Interactive HTML review file, sent for your approval before milling
                </span>
              </div>
              <div style={styles.hairlineThin} />
              <div className="send-detail-row">
                <span style={styles.detailLabel}>Pricing</span>
                <span style={styles.detailValue}>
                  Message me for the current rate card — no published price list
                </span>
              </div>
              <div style={styles.hairlineThin} />
              <div className="send-detail-row">
                <span style={styles.detailLabel}>Time Zone</span>
                <span style={styles.detailValue}>Working hours cover US time zones</span>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <a
              href={SITE.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              onClick={() => track("whatsapp_click", { source: "send_a_case_page" })}
            >
              Message me on WhatsApp &rarr;
            </a>
            <div>
              <a
                href={`mailto:${SITE.email}`}
                style={styles.emailLink}
                onClick={() => track("email_click", { source: "send_a_case_page" })}
              >
                or email {SITE.email}
              </a>
            </div>
          </FadeIn>

          <div style={styles.hairline} />

          <FadeIn delay={400}>
            <p style={styles.newClient}>
              First case at 50% off — for new collaborations.
            </p>
          </FadeIn>

          <div style={styles.hairline} />

          <FadeIn delay={450}>
            <h2 style={styles.subheading}>What to Send</h2>

            <h3 style={styles.checklistHeading}>General</h3>
            <ul style={styles.checklist}>
              {generalChecklist.map((item) => (
                <li key={item} style={styles.checklistItem}>
                  <span style={styles.checklistDot} />
                  {item}
                </li>
              ))}
            </ul>

            <h3 style={styles.checklistHeading}>Implant Cases</h3>
            <ul style={styles.checklist}>
              {implantChecklist.map((item) => (
                <li key={item} style={styles.checklistItem}>
                  <span style={styles.checklistDot} />
                  {item}
                </li>
              ))}
            </ul>

            <h3 style={styles.checklistHeading}>Denture Cases</h3>
            <ul style={styles.checklist}>
              {dentureChecklist.map((item) => (
                <li key={item} style={styles.checklistItem}>
                  <span style={styles.checklistDot} />
                  {item}
                </li>
              ))}
            </ul>

            <p style={styles.note}>
              Accepted scanners: 3Shape TRIOS, Medit, iTero, Primescan, and any scanner that
              exports open formats.
            </p>
            <p style={styles.note}>
              Large files: send a WeTransfer, Google Drive, or Dropbox link on WhatsApp, by
              email, or in the form below.
            </p>
            <p style={styles.note}>
              Confidentiality: your files and patient data are used only for your case and
              never shared.
            </p>
          </FadeIn>

          {FLAGS.SHOW_TERMS && (
            <>
              <div style={styles.hairline} />
              <FadeIn delay={500}>
                <h2 style={styles.subheading}>Payment &amp; Revisions</h2>
                <p style={styles.note}>Payment: bank transfer, PayPal or Payoneer.</p>
                <p style={styles.note}>Revisions: free of charge until the design meets your approval.</p>
                <Link href="/terms" style={styles.termsLink}>Full terms &rarr;</Link>
              </FadeIn>
            </>
          )}

          <div style={styles.hairline} />

          <FadeIn delay={550}>
            <h2 style={styles.subheading}>FAQ</h2>
            <div style={styles.faqList}>
              {faqs.map((item) => (
                <div key={item.q} style={styles.faqItem}>
                  <h3 style={styles.faqQ}>{item.q}</h3>
                  <p style={styles.faqA}>{item.a}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <ContactForm />
        </div>
      </section>
      <Testimonials />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  inner: {
    maxWidth: 640,
  },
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
    marginBottom: 40,
  },
  goldItalic: {
    color: "var(--mo-gold)",
    fontStyle: "italic",
    fontWeight: 500,
  },
  detailLabel: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: "var(--mo-gold)",
    flexShrink: 0,
  },
  detailValue: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--mo-ivory)",
    textAlign: "right",
  },
  hairlineThin: {
    height: 1,
    background: "var(--mo-hairline-soft)",
  },
  hairline: {
    height: 1,
    background: "var(--mo-hairline)",
    margin: "48px 0",
  },
  newClient: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontSize: 18,
    color: "var(--mo-text-muted)",
    lineHeight: 1.6,
    maxWidth: 480,
  },
  emailLink: {
    display: "inline-block",
    marginTop: 16,
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--mo-text-muted)",
    textDecoration: "underline",
  },
  subheading: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontWeight: 400,
    fontSize: "clamp(24px, 3.5vw, 32px)",
    color: "var(--mo-ivory)",
    marginBottom: 24,
  },
  checklistHeading: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    fontWeight: 500,
    letterSpacing: "0.1em",
    textTransform: "uppercase" as const,
    color: "var(--mo-gold)",
    marginTop: 24,
    marginBottom: 12,
  },
  checklist: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column" as const,
    gap: 10,
  },
  checklistItem: {
    display: "flex",
    alignItems: "baseline",
    gap: 10,
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--mo-ivory)",
    lineHeight: 1.5,
  },
  checklistDot: {
    width: 5,
    height: 5,
    borderRadius: "50%",
    background: "var(--mo-gold)",
    flexShrink: 0,
    transform: "translateY(-2px)",
  },
  note: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--mo-text-muted)",
    lineHeight: 1.6,
    marginTop: 16,
  },
  termsLink: {
    display: "inline-block",
    marginTop: 16,
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--mo-gold)",
    textDecoration: "none",
    borderBottom: "1px solid var(--mo-gold)",
    paddingBottom: 2,
  },
  faqList: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 24,
  },
  faqItem: {
    maxWidth: 560,
  },
  faqQ: {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: 17,
    color: "var(--mo-ivory)",
    marginBottom: 6,
  },
  faqA: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--mo-text-muted)",
    lineHeight: 1.6,
  },
};
