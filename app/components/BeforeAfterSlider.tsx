"use client";

import { useRef, useState, useCallback, useEffect } from "react";

interface BeforeAfterSliderProps {
  image: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeAlt?: string;
  afterAlt?: string;
}

export function BeforeAfterSlider({
  image,
  beforeLabel = "Before",
  afterLabel = "After",
  beforeAlt = "Before",
  afterAlt = "After",
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!isDragging.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(pct);
  }, []);

  const handleMouseDown = () => { isDragging.current = true; };
  const handleMouseUp = () => { isDragging.current = false; };
  const handleMouseMove = (e: React.MouseEvent) => handleMove(e.clientX);
  const handleTouchMove = (e: React.TouchEvent) => handleMove(e.touches[0].clientX);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 2));
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 2));
    }
  };

  useEffect(() => {
    const handleGlobalUp = () => { isDragging.current = false; };
    window.addEventListener("mouseup", handleGlobalUp);
    window.addEventListener("touchend", handleGlobalUp);
    return () => {
      window.removeEventListener("mouseup", handleGlobalUp);
      window.removeEventListener("touchend", handleGlobalUp);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={styles.slider}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseUp}
      onTouchMove={handleTouchMove}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="slider"
      aria-label={`${beforeAlt} / ${afterAlt} comparison`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
    >
      <div style={styles.beforeWrap} role="img" aria-label={beforeAlt}>
        <div style={{ ...styles.img, backgroundImage: `url(${image})`, backgroundPosition: "top" }} />
        <span style={styles.beforeLabel}>{beforeLabel}</span>
      </div>

      <div
        style={{
          ...styles.afterWrap,
          clipPath: `inset(0 ${100 - position}% 0 0)`,
        }}
        role="img"
        aria-label={afterAlt}
      >
        <div style={{ ...styles.img, backgroundImage: `url(${image})`, backgroundPosition: "bottom" }} />
        <span style={styles.afterLabel}>{afterLabel}</span>
      </div>

      <div
        style={{ ...styles.divider, left: `${position}%` }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        <div style={styles.handle}>
          <span style={styles.handleArrows}>&lsaquo; &rsaquo;</span>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  slider: {
    position: "relative" as const,
    width: "100%",
    maxWidth: 800,
    aspectRatio: "16 / 10",
    overflow: "hidden",
    cursor: "ew-resize",
    border: "1px solid var(--mo-hairline-soft)",
    userSelect: "none" as const,
  },
  beforeWrap: {
    position: "absolute" as const,
    inset: 0,
  },
  afterWrap: {
    position: "absolute" as const,
    inset: 0,
  },
  img: {
    width: "100%",
    height: "100%",
    backgroundSize: "100% 200%",
    backgroundRepeat: "no-repeat" as const,
  },
  beforeLabel: {
    position: "absolute" as const,
    bottom: 16,
    left: 16,
    fontFamily: "var(--font-body)",
    fontSize: 11,
    letterSpacing: "0.14em",
    textTransform: "uppercase" as const,
    color: "var(--mo-ivory)",
    background: "rgba(20,20,20,0.72)",
    border: "1px solid var(--mo-gold)",
    padding: "6px 12px",
  },
  afterLabel: {
    position: "absolute" as const,
    bottom: 16,
    right: 16,
    fontFamily: "var(--font-body)",
    fontSize: 11,
    letterSpacing: "0.14em",
    textTransform: "uppercase" as const,
    color: "var(--mo-ivory)",
    background: "rgba(20,20,20,0.72)",
    border: "1px solid var(--mo-gold)",
    padding: "6px 12px",
  },
  divider: {
    position: "absolute" as const,
    top: 0,
    bottom: 0,
    width: 3,
    background: "var(--mo-gold)",
    transform: "translateX(-50%)",
    cursor: "ew-resize",
    zIndex: 2,
  },
  handle: {
    position: "absolute" as const,
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 40,
    height: 40,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid var(--mo-gold)",
    background: "rgba(10,10,10,0.85)",
  },
  handleArrows: {
    fontFamily: "var(--font-body)",
    fontSize: 16,
    color: "var(--mo-gold)",
    letterSpacing: 4,
  },
};
