"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

// useInView only fires when the element crosses the viewport edge. A jump
// (anchor link, fast scroll, scroll restore) can carry it from below the
// screen to above with no crossing, leaving it at opacity 0 for good. This
// adds a scroll check that also counts anything already on or above the screen.
function useSeen(ref: RefObject<HTMLElement | null>, once: boolean, margin: `${number}px`) {
  const inView = useInView(ref, { once, margin });
  const [passed, setPassed] = useState(false);
  useEffect(() => {
    if (passed) return;
    const check = () => {
      const el = ref.current;
      if (el && el.getBoundingClientRect().top < window.innerHeight) setPassed(true);
    };
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("hashchange", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("hashchange", check);
    };
  }, [ref, passed]);
  return inView || passed;
}

type FadeInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
  once?: boolean;
};

const directionOffset = {
  up: { y: 40, x: 0 },
  down: { y: -40, x: 0 },
  left: { x: 40, y: 0 },
  right: { x: -40, y: 0 },
  none: { x: 0, y: 0 },
};

export function FadeIn({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 0.7,
  once = true,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useSeen(ref, once, "-80px");
  // Sideways offsets park the element off-screen before it animates in, which
  // makes the whole page pannable left/right on phones. Use a vertical offset there.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const base = directionOffset[direction];
  const offset = narrow && base.x !== 0 ? { x: 0, y: 24 } : base;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...offset }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...offset }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
};

export function Stagger({ children, className = "", stagger = 0.1 }: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useSeen(ref, true, "-60px");

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 32 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
