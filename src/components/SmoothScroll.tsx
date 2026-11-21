"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 2,
      infinite: false,
      anchors: { offset: 80 },
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const unsubscribe = lenis.on("scroll", (instance) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${instance.progress})`;
      }
    });

    return () => {
      cancelAnimationFrame(rafId);
      unsubscribe();
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <div ref={progressBarRef} className="scroll-progress" aria-hidden="true" />
      {children}
    </>
  );
}
