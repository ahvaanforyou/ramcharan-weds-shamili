"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { weddingConfig } from "@/data/wedding-data";
import { FloralDivider } from "../traditional/OrnamentalBorders";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export const PhotoGallery: React.FC = () => {
  const { gallery } = weddingConfig;
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const suppressClickRef = useRef(false);

  const navigate = useCallback((direction: number) => {
    if (gallery.length < 2) return;
    setSlideDirection(direction);
    setActiveIndex((current) => (current + direction + gallery.length) % gallery.length);
  }, [gallery.length]);

  const showPhoto = (index: number) => {
    if (index === activeIndex || gallery.length === 0) return;
    setSlideDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (isHovered || hasFocus || isInteracting || prefersReducedMotion || lightboxOpen || gallery.length < 2) return;
    const interval = window.setInterval(() => navigate(1), 5000);
    return () => window.clearInterval(interval);
  }, [gallery.length, hasFocus, isHovered, isInteracting, lightboxOpen, navigate, prefersReducedMotion]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowRight") navigate(1);
      if (event.key === "ArrowLeft") navigate(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, navigate]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    suppressClickRef.current = false;
    pointerStartRef.current = { x: event.clientX, y: event.clientY };
    setIsInteracting(true);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    setIsInteracting(false);
    if (!start) return;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY)) return;
    suppressClickRef.current = true;
    navigate(deltaX < 0 ? 1 : -1);
  };

  const previousIndex = (activeIndex - 1 + gallery.length) % gallery.length;
  const nextIndex = (activeIndex + 1) % gallery.length;
  const activePhoto = gallery[activeIndex];

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#F5EBD8] px-4 pt-24 pb-12 text-[#4A0B1A] sm:px-6 sm:py-24"
    >
      <div className={`mx-auto max-w-4xl text-center ${gallery.length > 0 ? "mb-8 sm:mb-12" : ""}`}>
        <span className="font-telugu mb-1 block text-lg font-bold text-[#8B1E2D]">
          మధురమైన జ్ఞాపకాలు
        </span>
        <h2 className="font-serif-royal text-3xl font-bold tracking-wide text-[#6D1429] sm:text-4xl md:text-5xl">
          A Glimpse of Togetherness
        </h2>
        <p className="font-serif-elegant mx-auto mt-2 max-w-xl text-lg italic text-[#8B1E2D] sm:text-xl">
          A collection of beautiful moments celebrating the beginning of forever.
        </p>
        <FloralDivider theme="maroon" />
      </div>

      {activePhoto && <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartRef.current = null;
          setIsInteracting(false);
        }}
        onFocusCapture={() => setHasFocus(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHasFocus(false);
        }}
        className="mx-auto max-w-6xl"
      >
        <div
          role="region"
          aria-label="Wedding photo carousel"
          aria-roledescription="carousel"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              navigate(-1);
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              navigate(1);
            }
          }}
          className="relative mx-auto h-[min(132vw,680px)] w-full max-w-6xl touch-pan-y overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E2D] focus-visible:ring-offset-4 sm:h-[min(90vw,680px)] lg:h-[680px]"
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={`previous-${gallery[previousIndex].id}`}
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.38 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute left-[-40%] top-1/2 z-10 aspect-[2/3] w-[min(72vw,440px)] -translate-y-1/2 overflow-hidden rounded-2xl border-2 border-[#C9A45C]/55 shadow-lg sm:left-[-25%] sm:w-[min(55vw,440px)] lg:left-[-20%] lg:w-[min(40vw,440px)]"
            >
              <Image
                src={gallery[previousIndex].src}
                alt=""
                fill
                sizes="(max-width: 640px) 72vw, (max-width: 1024px) 55vw, 40vw"
                className={`object-cover ${previousIndex === 1 ? "object-[center_70%]" : "object-center"}`}
                unoptimized
              />
            </motion.div>
            <motion.div
              key={`next-${gallery[nextIndex].id}`}
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.38 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute right-[-40%] top-1/2 z-10 aspect-[2/3] w-[min(72vw,440px)] -translate-y-1/2 overflow-hidden rounded-2xl border-2 border-[#C9A45C]/55 shadow-lg sm:right-[-25%] sm:w-[min(55vw,440px)] lg:right-[-20%] lg:w-[min(40vw,440px)]"
            >
              <Image
                src={gallery[nextIndex].src}
                alt=""
                fill
                sizes="(max-width: 640px) 72vw, (max-width: 1024px) 55vw, 40vw"
                className={`object-cover ${nextIndex === 1 ? "object-[center_70%]" : "object-center"}`}
                unoptimized
              />
            </motion.div>

            <AnimatePresence initial={false} mode="popLayout" custom={slideDirection}>
              <motion.button
                key={activePhoto.id}
                type="button"
                onClick={() => {
                  if (suppressClickRef.current) {
                    suppressClickRef.current = false;
                    return;
                  }
                  setLightboxOpen(true);
                }}
                aria-label={`Open photo ${activeIndex + 1}: ${activePhoto.caption}`}
                aria-live="polite"
                className="absolute left-1/2 top-1/2 z-20 aspect-[2/3] w-[min(72vw,440px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border-2 border-[#C9A45C] bg-[#E8D3B9] text-left shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D1429] sm:w-[min(55vw,440px)] lg:w-[min(40vw,440px)]"
                initial={{ opacity: 0, x: slideDirection * 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: slideDirection * -30 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                custom={slideDirection}
              >
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  fill
                  sizes="(max-width: 640px) 72vw, (max-width: 1024px) 55vw, 440px"
                  className={`object-cover ${activeIndex === 1 ? "object-[center_70%]" : "object-center"}`}
                  priority
                  unoptimized
                />
              </motion.button>
            </AnimatePresence>

          </AnimatePresence>

          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Show previous wedding photograph"
            className="absolute left-1 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A45C] bg-[#FFF8E9]/90 text-[#6D1429] shadow-md transition-colors hover:bg-[#6D1429] hover:text-[#FFF8E9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D1429] sm:left-2 sm:h-11 sm:w-11 lg:left-4"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => navigate(1)}
            aria-label="Show next wedding photograph"
            className="absolute right-1 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A45C] bg-[#FFF8E9]/90 text-[#6D1429] shadow-md transition-colors hover:bg-[#6D1429] hover:text-[#FFF8E9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D1429] sm:right-2 sm:h-11 sm:w-11 lg:right-4"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-2 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#C9A45C]/70 bg-[#FFF8E9]/90 px-3 py-1.5 shadow-sm" role="group" aria-label="Choose a gallery photo">
            {gallery.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => showPhoto(index)}
                aria-label={`Show photo ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
                className="flex h-7 w-7 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D1429]"
              >
                <span className={`block h-2 w-2 rounded-full transition-colors duration-300 ${activeIndex === index ? "bg-[#6D1429]" : "bg-[#C9A45C]/70"}`} />
              </button>
            ))}
          </div>
        </div>

        <p className="mt-1 text-center font-serif-royal text-xs tracking-[0.2em] text-[#9A7730]" aria-live="polite">
          {String(activeIndex + 1).padStart(2, "0")} <span aria-hidden="true">/</span> {String(gallery.length).padStart(2, "0")}
        </p>
      </div>}

      <AnimatePresence>
        {activePhoto && lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex select-none items-center justify-center bg-[#1F030A]/95 p-4 backdrop-blur-md"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-6 top-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A45C] bg-[#6D1429] text-[#FFF8E9] shadow-lg transition-colors hover:bg-[#8B1E2D]"
              aria-label="Close photo viewer"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                navigate(-1);
              }}
              className="absolute left-4 top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A45C] bg-[#6D1429]/80 text-[#FFF8E9] shadow-xl transition-colors hover:bg-[#6D1429] sm:left-8"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                navigate(1);
              }}
              className="absolute right-4 top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A45C] bg-[#6D1429]/80 text-[#FFF8E9] shadow-xl transition-colors hover:bg-[#6D1429] sm:right-8"
              aria-label="Next photo"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePhoto.id}
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="relative flex max-h-[85vh] w-full max-w-4xl flex-col items-center"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="relative h-[70vh] w-full overflow-hidden rounded-2xl border-2 border-[#C9A45C] bg-black shadow-2xl">
                  <Image
                    src={activePhoto.src}
                    alt={activePhoto.caption}
                    fill
                    sizes="100vw"
                    className={`object-contain ${activeIndex === 1 ? "object-[center_70%]" : "object-center"}`}
                    priority
                    unoptimized
                  />
                </div>
                <div className="mt-4 max-w-xl rounded-full border border-[#C9A45C] bg-[#6D1429]/90 px-6 py-3 text-center shadow-lg">
                  <p className="font-serif-royal text-sm font-medium text-[#FFF8E9] sm:text-base">
                    {activePhoto.caption}
                  </p>
                  <p className="mt-0.5 text-xs text-[#E3C98A]">
                    Photo {activeIndex + 1} of {gallery.length}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
