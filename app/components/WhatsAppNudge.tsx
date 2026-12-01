"use client";

import { useState, useEffect, useRef } from "react";
import { SITE } from "../../config/site";
import { track } from "../lib/track";

const STORAGE_KEY = "mo-whatsapp-nudge-shown";

function sessionAlreadyShown(): boolean {
  try {
    return Boolean(sessionStorage.getItem(STORAGE_KEY));
  } catch {
    return false;
  }
}

function markSessionShown(): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // ignore (private browsing / storage disabled)
  }
}

export function WhatsAppNudge() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const shownRef = useRef(false);

  useEffect(() => {
    if (sessionAlreadyShown()) {
      shownRef.current = true;
      return;
    }

    const handleScroll = () => {
      if (shownRef.current) return;
      const scrollBottom = window.scrollY + window.innerHeight;
      const pageHeight = document.documentElement.scrollHeight;
      if (pageHeight > 0 && scrollBottom / pageHeight >= 0.9) {
        shownRef.current = true;
        setVisible(true);
        markSessionShown();
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (dismissed) return null;

  const active = visible;

  return (
    <div
      aria-hidden={!active}
      className="whatsapp-nudge"
      style={{
        ...styles.card,
        opacity: active ? 1 : 0,
        transform: active ? "translateY(0)" : "translateY(8px)",
        pointerEvents: active ? "auto" : "none",
      }}
    >
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss message"
        tabIndex={active ? 0 : -1}
        style={styles.closeBtn}
      >
        &times;
      </button>
      <p style={styles.text}>
        Questions on pricing, workflow, or a case? Ask me directly.
      </p>
      <a
        href={SITE.whatsapp.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={active ? 0 : -1}
        onClick={() => track("whatsapp_click", { source: "nudge_card" })}
        style={styles.button}
      >
        Chat on WhatsApp &rarr;
      </a>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    position: "fixed",
    bottom: 96,
    right: 28,
    zIndex: 89,
    maxWidth: 260,
    background: "#141414",
    border: "1px solid rgba(201,169,97,0.35)",
    borderRadius: 0,
    padding: "16px 28px 16px 16px",
    transition: "opacity 0.3s cubic-bezier(0.22,0.61,0.36,1), transform 0.3s cubic-bezier(0.22,0.61,0.36,1)",
  },
  text: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    lineHeight: 1.5,
    color: "#F5F1E8",
    margin: "0 0 12px",
  },
  button: {
    display: "inline-block",
    fontFamily: "var(--font-body)",
    fontSize: 13,
    fontWeight: 500,
    color: "var(--mo-gold)",
    textDecoration: "none",
    borderBottom: "1px solid var(--mo-gold)",
    paddingBottom: 2,
  },
  closeBtn: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 44,
    height: 44,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: 16,
    lineHeight: 1,
    color: "rgba(245,241,232,0.55)",
  },
};
