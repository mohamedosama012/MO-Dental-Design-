"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface ImageGalleryProps {
  images: { src: string; alt: string }[];
}

export function ImageGallery({ images }: ImageGalleryProps) {
  const [selected, setSelected] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const touchStart = useRef(0);

  const prev = useCallback(() => {
    setSelected((s) => (s - 1 + images.length) % images.length);
  }, [images.length]);

  const next = useCallback(() => {
    setSelected((s) => (s + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!lightbox) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightbox, prev, next]);

  if (images.length === 0) return null;

  return (
    <>
      <div style={styles.gallery}>
        <div
          style={styles.mainWrap}
          onClick={() => setLightbox(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && setLightbox(true)}
          onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const diff = touchStart.current - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) {
              if (diff > 0) next();
              else prev();
            }
          }}
        >
          <img
            src={images[selected].src}
            alt={images[selected].alt}
            style={styles.mainImg}
            draggable={false}
          />
        </div>

        {images.length > 1 && (
          <div style={styles.thumbStrip}>
            {images.map((img, i) => (
              <button
                key={img.src}
                style={{
                  ...styles.thumb,
                  borderColor:
                    i === selected
                      ? "var(--mo-gold)"
                      : "var(--mo-hairline-soft)",
                }}
                onClick={() => setSelected(i)}
                aria-label={`View image ${i + 1}`}
              >
                <img src={img.src} alt={img.alt} style={styles.thumbImg} />
              </button>
            ))}
          </div>
        )}
      </div>

      {lightbox && (
        <div
          style={styles.lightbox}
          onClick={() => setLightbox(false)}
          role="dialog"
          aria-label="Image lightbox"
          aria-modal="true"
          onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const diff = touchStart.current - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) {
              e.stopPropagation();
              if (diff > 0) next();
              else prev();
            }
          }}
        >
          <button
            style={styles.closeBtn}
            onClick={() => setLightbox(false)}
            aria-label="Close lightbox"
          >
            &times;
          </button>

          {images.length > 1 && (
            <button
              style={{ ...styles.navBtn, left: 16 }}
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous image"
            >
              &#8249;
            </button>
          )}

          <img
            src={images[selected].src}
            alt={images[selected].alt}
            style={styles.lightboxImg}
            onClick={(e) => e.stopPropagation()}
          />

          {images.length > 1 && (
            <button
              style={{ ...styles.navBtn, right: 16 }}
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next image"
            >
              &#8250;
            </button>
          )}

          <span style={styles.counter}>
            {selected + 1} / {images.length}
          </span>
        </div>
      )}
    </>
  );
}

const styles: Record<string, React.CSSProperties> = {
  gallery: {
    maxWidth: 800,
    marginBottom: 40,
  },
  mainWrap: {
    width: "100%",
    overflow: "hidden",
    border: "1px solid var(--mo-hairline-soft)",
    cursor: "zoom-in",
    marginBottom: 12,
    lineHeight: 0,
  },
  mainImg: {
    width: "100%",
    height: "auto",
    display: "block",
  },
  thumbStrip: {
    display: "flex",
    gap: 8,
    overflowX: "auto",
    paddingBottom: 4,
  },
  thumb: {
    width: 72,
    height: 54,
    flexShrink: 0,
    overflow: "hidden",
    border: "1px solid var(--mo-hairline-soft)",
    padding: 0,
    background: "none",
    cursor: "pointer",
    transition: "border-color 0.25s cubic-bezier(0.22,0.61,0.36,1)",
  },
  thumbImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  lightbox: {
    position: "fixed",
    inset: 0,
    zIndex: 200,
    background: "rgba(10,10,10,0.95)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "zoom-out",
  },
  lightboxImg: {
    maxWidth: "90vw",
    maxHeight: "85vh",
    objectFit: "contain",
    cursor: "default",
  },
  closeBtn: {
    position: "absolute",
    top: 20,
    right: 24,
    fontSize: 32,
    color: "var(--mo-ivory)",
    background: "none",
    border: "none",
    cursor: "pointer",
    lineHeight: 1,
    padding: 8,
    zIndex: 201,
  },
  navBtn: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    fontSize: 48,
    color: "var(--mo-ivory)",
    background: "rgba(10,10,10,0.6)",
    border: "1px solid var(--mo-hairline-soft)",
    cursor: "pointer",
    width: 48,
    height: 64,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    lineHeight: 1,
    zIndex: 201,
  },
  counter: {
    position: "absolute",
    bottom: 24,
    left: "50%",
    transform: "translateX(-50%)",
    fontFamily: "var(--font-body)",
    fontSize: 13,
    color: "var(--mo-text-muted)",
    letterSpacing: "0.06em",
  },
};
