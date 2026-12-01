"use client";

import { useState } from "react";
import { FLAGS } from "../../config/flags";
import { track } from "../lib/track";

const caseTypes = [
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
  "Full Arch / Full Mouth Case",
  "Smile Design",
  "Mock-Up",
  "Other",
];

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID || "";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  if (!FLAGS.SHOW_CONTACT_FORM || !FORMSPREE_ID) return null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (data.get("_gotcha")) return;

    setStatus("submitting");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.ok) {
        setStatus("success");
        track("form_submit", { form: "send_a_case" });
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input type="text" name="_gotcha" style={styles.honeypot} tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div style={styles.field}>
        <label htmlFor="name" style={styles.label}>Name</label>
        <input id="name" name="name" type="text" required className="field-input" style={styles.input} />
      </div>

      <div style={styles.field}>
        <label htmlFor="clinic" style={styles.label}>Lab / Clinic</label>
        <input id="clinic" name="clinic" type="text" className="field-input" style={styles.input} />
      </div>

      <div style={styles.field}>
        <label htmlFor="country" style={styles.label}>Country</label>
        <input id="country" name="country" type="text" required className="field-input" style={styles.input} />
      </div>

      <div style={styles.field}>
        <label htmlFor="caseType" style={styles.label}>Case Type</label>
        <select id="caseType" name="caseType" required className="field-input" style={styles.input} defaultValue="">
          <option value="" disabled>Select a case type</option>
          {caseTypes.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div style={styles.field}>
        <label htmlFor="fileLink" style={styles.label}>File Link</label>
        <input id="fileLink" name="fileLink" type="url" placeholder="WeTransfer, Google Drive, Dropbox…" className="field-input" style={styles.input} />
      </div>

      <div style={styles.field}>
        <label htmlFor="notes" style={styles.label}>Notes</label>
        <textarea id="notes" name="notes" rows={4} className="field-input" style={styles.textarea} />
      </div>

      <button type="submit" className="btn-primary" disabled={status === "submitting"} style={styles.submitBtn}>
        {status === "submitting" ? "Sending…" : "Send"}
      </button>

      {status === "success" && (
        <p style={styles.success}>Thank you — your case details have been sent. I&apos;ll be in touch shortly.</p>
      )}
      {status === "error" && (
        <p style={styles.errorMsg}>Something went wrong. Please try WhatsApp or email instead.</p>
      )}
    </form>
  );
}

const styles: Record<string, React.CSSProperties> = {
  form: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 24,
    maxWidth: 480,
    marginTop: 40,
  },
  honeypot: {
    position: "absolute" as const,
    left: "-9999px",
    width: 1,
    height: 1,
    opacity: 0,
  },
  field: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 8,
  },
  label: {
    fontFamily: "var(--font-body)",
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: "0.14em",
    textTransform: "uppercase" as const,
    color: "var(--mo-gold)",
  },
  input: {
    background: "transparent",
    border: "none",
    borderBottom: "1px solid var(--mo-hairline-soft)",
    borderRadius: 0,
    padding: "8px 0",
    fontFamily: "var(--font-body)",
    fontSize: 16,
    color: "var(--mo-ivory)",
    outline: "none",
  },
  textarea: {
    background: "transparent",
    border: "none",
    borderBottom: "1px solid var(--mo-hairline-soft)",
    borderRadius: 0,
    padding: "8px 0",
    fontFamily: "var(--font-body)",
    fontSize: 16,
    color: "var(--mo-ivory)",
    outline: "none",
    resize: "vertical" as const,
  },
  submitBtn: {
    alignSelf: "flex-start",
    marginTop: 8,
    cursor: "pointer",
    border: "none",
  },
  success: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--mo-gold)",
  },
  errorMsg: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "#E08080",
  },
};
