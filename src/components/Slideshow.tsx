"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type SlideshowProps = {
  images: string[];
  alt?: string;
  colors?: [string, string];
};

export default function Slideshow({
  images,
  alt = "Project preview",
  colors = ["#0f172a", "#1e293b"],
}: SlideshowProps) {
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Auto-advance every 3 seconds when lightbox is closed
  useEffect(() => {
    if (images.length <= 1 || isOpen) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length, isOpen]);

  // Smooth zoom-in trigger on open
  const openZoom = () => {
    setIsOpen(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setIsVisible(true));
    });
  };

  // Smooth zoom-out trigger before unmount
  const closeZoom = () => {
    setIsVisible(false);
    setTimeout(() => setIsOpen(false), 320);
  };

  // Keyboard support: Escape to close, Left/Right arrows to switch images
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeZoom();
      if (e.key === "ArrowRight") {
        setIndex((prev) => (prev + 1) % images.length);
      }
      if (e.key === "ArrowLeft") {
        setIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, images.length]);

  const modal =
    isOpen && mounted
      ? createPortal(
          <div
            onClick={closeZoom}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(6, 8, 15, 0.88)",
              backdropFilter: "blur(10px)",
              opacity: isVisible ? 1 : 0,
              transition: "opacity 320ms cubic-bezier(0.22, 1, 0.36, 1)",
              willChange: "opacity",
              cursor: "zoom-out",
              padding: "24px",
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "relative",
                maxWidth: "92vw",
                maxHeight: "88vh",
                transform: isVisible
                  ? "scale(1) translate3d(0, 0, 0)"
                  : "scale(0.84) translate3d(0, 12px, 0)",
                opacity: isVisible ? 1 : 0,
                transition:
                  "transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms cubic-bezier(0.22, 1, 0.36, 1)",
                willChange: "transform, opacity",
              }}
            >
              <img
                src={images[index]}
                alt={`${alt} slide ${index + 1}`}
                onClick={closeZoom}
                style={{
                  maxWidth: "92vw",
                  maxHeight: "84vh",
                  width: "auto",
                  height: "auto",
                  borderRadius: "14px",
                  boxShadow: "0 24px 80px rgba(0, 0, 0, 0.65)",
                  display: "block",
                  cursor: "zoom-out",
                }}
              />

              {/* Close button */}
              <button
                onClick={closeZoom}
                aria-label="Close zoomed image"
                style={{
                  position: "absolute",
                  top: "-16px",
                  right: "-16px",
                  width: "36px",
                  height: "36px",
                  borderRadius: "9999px",
                  border: "1px solid rgba(255,255,255,0.2)",
                  backgroundColor: "rgba(17, 24, 39, 0.9)",
                  color: "#fff",
                  fontSize: "18px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ×
              </button>

              {/* Prev / Next arrows inside zoomed view */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setIndex((prev) => (prev - 1 + images.length) % images.length)
                    }
                    aria-label="Previous image"
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "12px",
                      transform: "translateY(-50%)",
                      width: "40px",
                      height: "40px",
                      borderRadius: "9999px",
                      border: "1px solid rgba(255,255,255,0.2)",
                      backgroundColor: "rgba(17, 24, 39, 0.75)",
                      color: "#fff",
                      fontSize: "20px",
                      cursor: "pointer",
                    }}
                  >
                    ‹
                  </button>
                  <button
                    onClick={() => setIndex((prev) => (prev + 1) % images.length)}
                    aria-label="Next image"
                    style={{
                      position: "absolute",
                      top: "50%",
                      right: "12px",
                      transform: "translateY(-50%)",
                      width: "40px",
                      height: "40px",
                      borderRadius: "9999px",
                      border: "1px solid rgba(255,255,255,0.2)",
                      backgroundColor: "rgba(17, 24, 39, 0.75)",
                      color: "#fff",
                      fontSize: "20px",
                      cursor: "pointer",
                    }}
                  >
                    ›
                  </button>
                </>
              )}
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <div
        onClick={openZoom}
        title="Click to zoom"
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          cursor: "zoom-in",
          background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`,
        }}
      >
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${alt} ${i + 1}`}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: i === index ? 1 : 0,
              transform: i === index ? "scale(1)" : "scale(1.04)",
              transition:
                "opacity 500ms cubic-bezier(0.22, 1, 0.36, 1), transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
              willChange: "transform, opacity",
            }}
          />
        ))}

        {/* Slide indicator dots */}
        {images.length > 1 && (
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "absolute",
              bottom: "10px",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: "6px",
              zIndex: 2,
            }}
          >
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                style={{
                  width: i === index ? "20px" : "7px",
                  height: "7px",
                  borderRadius: "9999px",
                  border: "none",
                  backgroundColor:
                    i === index ? "#ffffff" : "rgba(255, 255, 255, 0.45)",
                  transition: "width 280ms cubic-bezier(0.22, 1, 0.36, 1)",
                  cursor: "pointer",
                  padding: 0,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {modal}
    </>
  );
}
