import Link from "next/link";
import { SITE } from "../../config/site";
import { FLAGS } from "../../config/flags";

const icons = {
  whatsapp: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="0" />
      <path d="M2 6l10 8 10-8" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.25h4.5V23H.24V8.25zm7.5 0h4.31v2.02h.06c.6-1.14 2.07-2.34 4.26-2.34 4.55 0 5.39 3 5.39 6.9V23h-4.5v-6.53c0-1.56-.03-3.56-2.17-3.56-2.18 0-2.51 1.7-2.51 3.45V23h-4.5V8.25z" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z" />
    </svg>
  ),
};

export function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.hairline} />
      <div className="container footer-inner" style={styles.inner}>
        <div>
          <Link href="/" style={styles.moMark} aria-label="MO Dental Design Home">MO</Link>
          <span style={styles.credentialLine}>
            BDS, CAIRO UNIVERSITY &middot; LICENSED DENTIST, EGYPT &middot; EXOCAD DESIGNER SINCE 2021
          </span>
        </div>

        <div className="footer-center" style={styles.center}>
          <span style={styles.services}>
            Digital Dentures &middot; Smile Design &middot; All-on-X
          </span>
          <nav className="footer-links" style={styles.links} aria-label="Footer navigation">
            <Link href="/cases" style={styles.link}>Cases</Link>
            <Link href="/digital-dentures" style={styles.link}>Digital Dentures</Link>
            <Link href="/send-a-case" style={styles.link}>Send a Case</Link>
            <Link href="/privacy" style={styles.link}>Privacy</Link>
            {FLAGS.SHOW_TERMS && (
              <Link href="/terms" style={styles.link}>Terms</Link>
            )}
          </nav>
          <div className="footer-links" style={styles.links}>
            <a href={SITE.whatsapp.url} target="_blank" rel="noopener noreferrer" style={styles.iconLink}>
              {icons.whatsapp}
              WhatsApp
            </a>
            <a href={`mailto:${SITE.email}`} style={styles.iconLink}>
              {icons.email}
              Email
            </a>
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" style={styles.iconLink}>
              {icons.instagram}
              Instagram
            </a>
            <a href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer" style={styles.iconLink}>
              {icons.linkedin}
              LinkedIn
            </a>
            <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" style={styles.iconLink}>
              {icons.facebook}
              Facebook
            </a>
          </div>
        </div>

        <div className="footer-right" style={styles.right}>
          <span style={styles.copy}>&copy; 2026 MO Dental Design</span>
          <span style={styles.motto}>Design with consequence.</span>
          {FLAGS.SHOW_CONSENT_LINE && (
            <span style={styles.consent}>Patient photos shared with consent.</span>
          )}
        </div>
      </div>
    </footer>
  );
}

const styles: Record<string, React.CSSProperties> = {
  footer: {
    paddingBottom: 48,
    marginTop: 96,
  },
  hairline: {
    height: 1,
    background: "var(--mo-hairline)",
    marginBottom: 40,
  },
  inner: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 32,
    flexWrap: "wrap" as const,
  },
  moMark: {
    fontFamily: "var(--font-wordmark)",
    fontWeight: 600,
    fontSize: 32,
    letterSpacing: "0.04em",
    color: "var(--mo-ivory)",
    lineHeight: 1,
    textDecoration: "none",
    display: "block",
  },
  credentialLine: {
    display: "block",
    marginTop: 10,
    fontFamily: "var(--font-body)",
    fontSize: 10,
    letterSpacing: "0.14em",
    textTransform: "uppercase" as const,
    color: "var(--mo-ash)",
  },
  center: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 12,
    alignItems: "center",
    flex: 1,
    textAlign: "center" as const,
  },
  services: {
    fontFamily: "var(--font-body)",
    fontSize: 12,
    letterSpacing: "0.14em",
    textTransform: "uppercase" as const,
    color: "var(--mo-text-muted)",
  },
  links: {
    display: "flex",
    gap: 20,
    flexWrap: "wrap" as const,
    justifyContent: "center",
  },
  link: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    color: "var(--mo-ash)",
    textDecoration: "none",
    transition: "color 0.25s",
  },
  iconLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    fontFamily: "var(--font-body)",
    fontSize: 13,
    color: "var(--mo-ash)",
    textDecoration: "none",
    transition: "color 0.25s",
  },
  right: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "flex-end",
    gap: 4,
    flexShrink: 0,
  },
  copy: {
    fontFamily: "var(--font-body)",
    fontSize: 12,
    color: "var(--mo-text-muted)",
    letterSpacing: "0.06em",
  },
  motto: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontSize: 13,
    color: "var(--mo-gold)",
  },
  consent: {
    fontFamily: "var(--font-body)",
    fontSize: 11,
    color: "var(--mo-text-muted)",
    marginTop: 4,
  },
};
