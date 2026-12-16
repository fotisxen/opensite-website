"use client";

import { useEffect, useRef } from "react";

// Small scroll reveal for the sections below the first screen. Plain CSS
// transition plus an IntersectionObserver, so the landing pages do not need
// the animation library. Content is visible in the server HTML and only
// hidden after hydration, and only if it is still below the fold.
export default function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    // With a [data-stagger] list inside, the cards come in one by one and the
    // wrapper itself stays put; otherwise the whole block slides in.
    const hidden = el.querySelector("[data-stagger]") ? "reveal-stagger-hidden" : "reveal-hidden";
    el.classList.add(hidden);
    // The observer only fires when the block crosses the viewport edge. A jump
    // (anchor link, fast scroll, scroll restore) can carry it from below the
    // screen to above it with no crossing, which left whole sections invisible.
    // So a scroll check also reveals anything whose top is already on or above
    // the screen.
    const show = () => {
      el.classList.remove(hidden);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
    const onScroll = () => {
      if (el.getBoundingClientRect().top < window.innerHeight - 80) show();
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) show();
      },
      { rootMargin: "0px 0px -80px 0px" },
    );
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
