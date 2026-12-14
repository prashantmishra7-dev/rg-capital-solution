"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const SHOW_AFTER = 640;
const RING = 2 * Math.PI * 22;

/** Adds a shadow to the sticky header once the page scrolls, and a back-to-top button with a reading-progress ring. */
export function ScrollChrome() {
  const [visible, setVisible] = useState(false);
  const ringRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const header = document.querySelector(".site-header");
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      header?.classList.toggle("is-scrolled", y > 8);
      setVisible(y > SHOW_AFTER);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, y / max) : 0;
      ringRef.current?.style.setProperty("stroke-dashoffset", String(RING * (1 - progress)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const toTop = () => {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
    document.getElementById("main-content")?.focus({ preventScroll: true });
  };

  return (
    <button type="button" className={`to-top${visible ? " is-visible" : ""}`} onClick={toTop} aria-label="Back to top">
      <svg className="to-top__ring" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <circle cx="24" cy="24" r="22" className="to-top__track" />
        <circle ref={ringRef} cx="24" cy="24" r="22" className="to-top__progress" strokeDasharray={RING} strokeDashoffset={RING} />
      </svg>
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  );
}
