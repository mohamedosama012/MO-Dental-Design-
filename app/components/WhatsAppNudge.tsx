"use client";

import { useState, useEffect, useRef } from "react";

const STORAGE_KEY = "mo-whatsapp-nudge-shown";
const WHATSAPP_URL = "https://wa.me/qr/XUCW7NNQXMQ7A1";

export function WhatsAppNudge() {
  const [visible, setVisible] = useState(false);
  const shownRef = useRef(false);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) {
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
        sessionStorage.setItem(STORAGE_KEY, "1");
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setVisible(false);
  };

  const handleOpen = () => {
    window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      role="button"
      tabIndex={visible ? 0 : -1}
      onClick={handleOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleOpen();
      }}
      aria-hidden={!visible}
      className="whatsapp-nudge"
      style={{
        ...styles.bubble,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(8px)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <button
        onClick={handleDismiss}
        aria-label="Dismiss message"
        style={styles.closeBtn}
      >
        &times;
      </button>
      <p style={styles.text}>
        Questions on pricing, workflow, or a case? Ask me directly.
      </p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  bubble: {
    position: "fixed",
    bottom: 96,
    right: 28,
    zIndex: 89,
    maxWidth: 260,
    background: "#141414",
    border: "1px solid rgba(201,169,97,0.35)",
    borderRadius: 0,
    padding: "16px 28px 16px 16px",
    cursor: "pointer",
    transition: "opacity 0.3s cubic-bezier(0.22,0.61,0.36,1), transform 0.3s cubic-bezier(0.22,0.61,0.36,1)",
  },
  text: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    lineHeight: 1.5,
    color: "#F5F1E8",
    margin: 0,
  },
  closeBtn: {
    position: "absolute",
    top: 6,
    right: 8,
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: 16,
    lineHeight: 1,
    padding: 4,
    color: "rgba(245,241,232,0.55)",
  },
};
