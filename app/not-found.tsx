import Link from "next/link";

export default function NotFound() {
  return (
    <div style={styles.wrapper}>
      <div className="container" style={styles.inner}>
        <span style={styles.code}>404</span>
        <div style={styles.hairline} />
        <h1 style={styles.heading}>Page not found</h1>
        <p style={styles.body}>
          The page you are looking for does not exist or has been moved.
        </p>
        <div style={styles.links}>
          <Link href="/cases" className="btn-primary">
            View cases &rarr;
          </Link>
          <Link href="/send-a-case" style={styles.secondaryLink}>
            Send a case &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 72,
  },
  inner: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    gap: 24,
  },
  code: {
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: "clamp(64px, 12vw, 120px)",
    letterSpacing: "-0.02em",
    color: "var(--mo-hairline-soft)",
    lineHeight: 1,
  },
  hairline: {
    width: 80,
    height: 1,
    background: "var(--mo-gold)",
    opacity: 0.5,
  },
  heading: {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: "clamp(24px, 4vw, 36px)",
    color: "var(--mo-ivory)",
  },
  body: {
    fontFamily: "var(--font-body)",
    fontSize: 16,
    color: "var(--mo-text-muted)",
    maxWidth: 400,
    lineHeight: 1.6,
    marginBottom: 8,
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: 24,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  secondaryLink: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--mo-gold)",
    textDecoration: "none",
  },
};
