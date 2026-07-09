"use client";

import { useState, useEffect } from "react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 800);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      style={{
        position: "fixed",
        bottom: 28,
        left: 28,
        zIndex: 90,
        width: 44,
        height: 44,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "1px solid var(--mo-hairline-soft)",
        background: "var(--mo-black)",
        cursor: "pointer",
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transition: "opacity 0.4s cubic-bezier(0.22,0.61,0.36,1), background 0.25s, transform 0.25s",
        fontFamily: "var(--font-body)",
        fontSize: 18,
        color: "var(--mo-ash)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--mo-raised)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "var(--mo-black)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      &uarr;
    </button>
  );
}
