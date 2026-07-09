"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  label: string;
  sublabel?: string;
}

export function CountUp({
  end,
  suffix = "",
  prefix = "",
  duration = 2000,
  label,
  sublabel,
}: CountUpProps) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    const startTime = performance.now();

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }, [started, end, duration]);

  const display = `${prefix}${count.toLocaleString()}${suffix}`;

  return (
    <div ref={ref} style={styles.item}>
      <span style={styles.number}>{started ? display : `${prefix}0${suffix}`}</span>
      <span style={styles.label}>{label}</span>
      {sublabel && <span style={styles.sublabel}>{sublabel}</span>}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  item: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  number: {
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: "clamp(32px, 4vw, 48px)",
    letterSpacing: "-0.02em",
    color: "var(--mo-ivory)",
    lineHeight: 1,
  },
  label: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    fontWeight: 500,
    letterSpacing: "0.06em",
    color: "var(--mo-text-muted)",
  },
  sublabel: {
    fontFamily: "var(--font-body)",
    fontSize: 11,
    color: "var(--mo-text-muted)",
    opacity: 0.7,
  },
};
