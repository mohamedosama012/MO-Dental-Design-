"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FLAGS } from "../../config/flags";

const desktopNavItems = [
  { href: "/", label: "Home" },
  { href: "/cases", label: "Cases" },
  { href: "/about", label: "About" },
  { href: "/digital-dentures", label: "Digital Dentures" },
  { href: "/send-a-case", label: "Send a Case" },
];

const mobileNavItems = [
  { href: "/cases", label: "Cases" },
  { href: "/about", label: "About" },
  { href: "/digital-dentures", label: "Dentures" },
  { href: "/send-a-case", label: "Send a Case" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();

  const langHref = pathname.startsWith("/es") ? pathname.replace(/^\/es/, "") || "/" : `/es${pathname}`;
  const langLabel = pathname.startsWith("/es") ? "EN" : "ES";

  return (
    <header className="site-header">
      <nav aria-label="Main">
        <div className="container header-row">
          <Link href="/" className="header-logo" aria-label="MO Dental Design Home">
            <span className="header-mo">MO</span>
            <span className="header-divider" />
            <span className="header-subline">Dental Design</span>
          </Link>

          <ul className="nav-desktop">
            {desktopNavItems.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={`nav-link${isActive(pathname, href) ? " active" : ""}`}>
                  {label}
                </Link>
              </li>
            ))}
            {FLAGS.SHOW_SPANISH && (
              <li>
                <Link href={langHref} className="nav-link">{langLabel}</Link>
              </li>
            )}
          </ul>
        </div>

        <div className="header-mobile-row">
          <ul className="nav-mobile">
            {mobileNavItems.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`nav-link${isActive(pathname, href) ? " active" : ""}${href === "/send-a-case" ? " nav-link-cta" : ""}`}
                >
                  {label}
                </Link>
              </li>
            ))}
            {FLAGS.SHOW_SPANISH && (
              <li>
                <Link href={langHref} className="nav-link">{langLabel}</Link>
              </li>
            )}
          </ul>
        </div>
      </nav>
    </header>
  );
}
