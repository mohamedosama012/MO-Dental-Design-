"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/cases", label: "Cases" },
  { href: "/digital-dentures", label: "Digital Dentures" },
  { href: "/send-a-case", label: "Send a Case" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header style={styles.header}>
      <nav className="container" style={styles.nav}>
        <Link href="/" style={styles.logoLink} aria-label="MO Dental Design Home">
          {/* TODO: replace with uploaded monogram SVG/PNG file */}
          <span style={styles.moMark}>MO</span>
          <span style={styles.divider} />
          <span style={styles.subline}>Dental Design</span>
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span
            className="mobile-menu-line"
            style={{
              transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "none",
            }}
          />
          <span
            className="mobile-menu-line"
            style={{ opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="mobile-menu-line"
            style={{
              transform: menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none",
            }}
          />
        </button>

        <ul className={`nav-links${menuOpen ? " open" : ""}`}>
          {navItems.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                style={{
                  color: pathname === href || (href !== "/" && pathname.startsWith(href))
                    ? "var(--mo-ivory)"
                    : "var(--mo-text-muted)",
                }}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    background: "rgba(10,10,10,0.92)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    borderBottom: "1px solid var(--mo-hairline-soft)",
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    height: 72,
    position: "relative",
  },
  logoLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: 16,
    textDecoration: "none",
  },
  moMark: {
    fontFamily: "var(--font-wordmark)",
    fontWeight: 600,
    fontSize: 28,
    letterSpacing: "0.04em",
    color: "var(--mo-ivory)",
    lineHeight: 1,
  },
  divider: {
    width: 1,
    height: 24,
    background: "var(--mo-gold)",
    opacity: 0.8,
  },
  subline: {
    fontFamily: "var(--font-body)",
    fontWeight: 500,
    fontSize: 11,
    letterSpacing: "0.42em",
    textTransform: "uppercase" as const,
    color: "var(--mo-ash)",
  },
};
