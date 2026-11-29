import React, { useState, useRef, useEffect, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { treatments } from "@/lib/site-data";

export function TreatmentNavigator() {
  // Start with Clear Aligners (index 2) in center focus, matching user reference
  const [activeIndex, setActiveIndex] = useState(2);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragDistance = useRef(0);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const total = treatments.length;

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToSlide = (idx: number) => {
    setActiveIndex(idx);
  };

  // Keep active pill scrolled into center on mobile devices
  useEffect(() => {
    const pill = pillRefs.current[activeIndex];
    if (pill) {
      pill.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeIndex]);

  // Drag / Swipe handlers for tactile mobile and desktop gesture support
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    dragStartX.current = e.clientX;
    dragDistance.current = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    dragDistance.current = e.clientX - dragStartX.current;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
    if (dragDistance.current > 35) {
      prevSlide();
    } else if (dragDistance.current < -35) {
      nextSlide();
    }
  };

  // Keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [prevSlide, nextSlide]);

  return (
    <div className="treatment-coverflow-wrapper">
      {/* Top Filter Pills Bar - Attractive Curved Capsule Bar */}
      <div className="treatment-coverflow-pills-bar" role="tablist" aria-label="Treatment Areas">
        {treatments.map((t, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={t.slug}
              ref={(el) => {
                pillRefs.current[idx] = el;
              }}
              role="tab"
              aria-selected={isActive}
              onClick={() => goToSlide(idx)}
              className={`treatment-coverflow-pill ${isActive ? "is-active" : ""}`}
            >
              <span className="pill-status-dot" />
              <span>{t.name}</span>
            </button>
          );
        })}
      </div>

      {/* 3D Coverflow Stage */}
      <div
        className="treatment-coverflow-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className="treatment-cards-track">
          {treatments.map((treatment, idx) => {
            // Calculate shortest distance in circular carousel
            let offset = idx - activeIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const isCenter = offset === 0;
            const isLeft = offset === -1;
            const isRight = offset === 1;
            const isFarLeft = offset === -2 || offset < -2;
            const isFarRight = offset === 2 || offset > 2;

            let transform = "";
            let zIndex = 1;
            let pointerEvents: "auto" | "none" = "none";

            if (isCenter) {
              transform = "translateX(0%) translateZ(30px) rotateY(0deg) scale(1)";
              zIndex = 30;
              pointerEvents = "auto";
            } else if (isLeft) {
              transform = "translateX(-82%) translateZ(0px) rotateY(18deg) scale(0.9)";
              zIndex = 20;
              pointerEvents = "auto";
            } else if (isRight) {
              transform = "translateX(82%) translateZ(0px) rotateY(-18deg) scale(0.9)";
              zIndex = 20;
              pointerEvents = "auto";
            } else if (isFarLeft) {
              transform = "translateX(-150%) translateZ(-60px) rotateY(26deg) scale(0.78)";
              zIndex = 10;
            } else if (isFarRight) {
              transform = "translateX(150%) translateZ(-60px) rotateY(-26deg) scale(0.78)";
              zIndex = 10;
            }

            return (
              <div
                key={treatment.slug}
                className={`treatment-3d-card ${isCenter ? "active-card" : ""}`}
                style={{
                  transform,
                  zIndex,
                  pointerEvents,
                }}
                onClick={() => !isCenter && goToSlide(idx)}
              >
                {/* 4K Ultra-Clean Media Frame - Minimal, Luminous & Uncluttered */}
                <div className="treatment-card-media-wrapper">
                  <div className="treatment-card-media">
                    <img
                      src={treatment.imageFull || treatment.image}
                      alt={`${treatment.name} at Dr. Ameen's Smile Studio`}
                      className="treatment-card-img"
                      loading="lazy"
                    />

                    {/* Single Minimal Refined Floating Duration Pill (No Blur, No Muddy Scrim) */}
                    <div className="treatment-badge-clean">
                      <Clock size={11} className="inline mr-1 text-accent-champagne" />
                      <span>{treatment.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Content Lower Half */}
                <div className="treatment-card-body">
                  <div className="treatment-card-header">
                    <h3 className="treatment-card-title">{treatment.name}</h3>
                    <span className="treatment-card-index">#{idx + 1}</span>
                  </div>

                  <p className="treatment-card-desc">{treatment.short}</p>

                  {/* Micro-Aspect Highlights (2 punchy pills for ideal spacing) */}
                  <div className="treatment-card-aspects">
                    {treatment.keyAspects.slice(0, 2).map((aspect) => (
                      <span key={aspect} className="treatment-micro-pill">
                        <CheckCircle2 size={12} className="text-accent-champagne shrink-0" />
                        <span>{aspect}</span>
                      </span>
                    ))}
                  </div>

                  {/* Bottom Action Bar - Fully Visible and Clickable */}
                  <div className="treatment-card-footer">
                    <Link
                      to="/treatments/$slug"
                      params={{ slug: treatment.slug }}
                      className="treatment-guide-link"
                    >
                      <span>Clinical Guide &gt;</span>
                    </Link>

                    <Link
                      to="/contact"
                      search={{ interest: treatment.name }}
                      className="treatment-enquire-btn"
                    >
                      <span>Enquire Now</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel Arrow Controls */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            prevSlide();
          }}
          className="coverflow-arrow-btn prev-btn"
          aria-label="Previous Treatment"
        >
          <ArrowLeft size={18} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            nextSlide();
          }}
          className="coverflow-arrow-btn next-btn"
          aria-label="Next Treatment"
        >
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Pagination Counter & Indicators */}
      <div className="coverflow-pagination">
        <div className="coverflow-dots">
          {treatments.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`coverflow-dot ${idx === activeIndex ? "is-active" : ""}`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
        <span className="coverflow-counter">
          0{activeIndex + 1} <span className="counter-sep">/</span> 0{total}
        </span>
      </div>
    </div>
  );
}
