"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useRef, useState, useSyncExternalStore, type FocusEvent, type PointerEvent } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { HeroSlide } from "@/types/content";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const SWIPE_THRESHOLD = 50;

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Homepage banner carousel, following the WAI-ARIA APG carousel pattern:
 * rotation control first, previous/next and slide picker buttons, inactive
 * slides removed from the accessibility tree and tab order (`inert`).
 * Rotation pauses on hover and keyboard focus, never starts for visitors who
 * prefer reduced motion, and the slide timer is the CSS progress animation
 * on the active dot, so pausing the animation pauses the timer.
 */
export function HeroCarousel({ slides, title }: { slides: HeroSlide[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const [hold, setHold] = useState(false);
  const swipeStart = useRef<number | null>(null);
  // Server snapshot is "reduced", so rotation only ever starts after hydration.
  const reduced = useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED_MOTION).matches, () => true);
  const autoplay = choice ? choice === "play" : !reduced;
  const count = slides.length;

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  const onBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHold(false);
  };
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    swipeStart.current = e.pointerType === "mouse" ? null : e.clientX;
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > SWIPE_THRESHOLD) go(dx < 0 ? index + 1 : index - 1);
  };

  return (
    <section className="hero" aria-labelledby="home-title">
      <h1 id="home-title" className="visually-hidden">
        {title}
      </h1>
      <div
        className="hero-carousel"
        role="group"
        aria-roledescription="carousel"
        aria-label="Featured loan topics"
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={onBlur}
      >
        <div className="hero-carousel__controls">
          <div className="container hero-carousel__bar">
            <button
              type="button"
              className="hero-carousel__btn"
              onClick={() => setChoice(autoplay ? "pause" : "play")}
              aria-label={autoplay ? "Stop automatic slide show" : "Start automatic slide show"}
            >
              {autoplay ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
            </button>
            <button type="button" className="hero-carousel__btn" onClick={() => go(index - 1)} aria-label="Previous slide">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <ul className="hero-carousel__dots">
              {slides.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    className="hero-carousel__dot"
                    onClick={() => go(i)}
                    aria-label={`Slide ${i + 1}: ${s.eyebrow}`}
                    aria-current={i === index ? "true" : undefined}
                  >
                    {i === index && autoplay ? (
                      <span
                        key={index}
                        className="hero-carousel__progress"
                        style={{ animationPlayState: hold ? "paused" : "running" }}
                        onAnimationEnd={() => go(index + 1)}
                      />
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" className="hero-carousel__btn" onClick={() => go(index + 1)} aria-label="Next slide">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="hero-carousel__track"
          aria-live={autoplay ? "off" : "polite"}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          {slides.map((s, i) => {
            const active = i === index;
            return (
              <div
                key={s.id}
                className={`hero-slide hero-slide--${s.theme}${active ? " is-active" : ""}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={active ? undefined : true}
                inert={!active}
              >
                <span className="hero-slide__orb hero-slide__orb--a" aria-hidden="true" />
                <span className="hero-slide__orb hero-slide__orb--b" aria-hidden="true" />
                <div className="container hero-slide__grid">
                  <div className="hero-slide__copy">
                    <p className="hero-slide__eyebrow">{s.eyebrow}</p>
                    <h2 className="hero-slide__title">{s.heading}</h2>
                    <p className="hero-slide__lead">{s.description}</p>
                    <div className="btn-row hero-slide__actions">
                      <ButtonLink href={s.primaryCta.href} size="lg" variant="on-dark" withArrow>
                        {s.primaryCta.label}
                      </ButtonLink>
                      <ButtonLink href={s.secondaryCta.href} size="lg" variant="outline-on-dark">
                        {s.secondaryCta.label}
                      </ButtonLink>
                    </div>
                    <ul className="hero-slide__highlights">
                      {s.highlights.map((h) => (
                        <li key={h.label}>
                          <Icon name={h.icon} size={18} />
                          {h.label}
                        </li>
                      ))}
                    </ul>
                    <p className="hero-slide__assurance">We are a loan marketplace, not a lender. Lenders decide approval and terms.</p>
                  </div>
                  <div className="hero-slide__visual">
                    <Image
                      src={s.image.src}
                      alt={s.image.alt}
                      width={s.image.width}
                      height={s.image.height}
                      priority={i === 0}
                      loading={i === 0 ? undefined : "eager"}
                      fetchPriority={i === 0 ? undefined : "low"}
                      sizes="(min-width: 64rem) 520px, 90vw"
                      className="hero-slide__image"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
