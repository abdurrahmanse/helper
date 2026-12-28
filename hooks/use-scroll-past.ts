"use client";

import * as React from "react";

/**
 * Tracks whether the window has scrolled past a vertical pixel threshold.
 * Coalesces scroll reads inside requestAnimationFrame to stay 60/120fps smooth.
 */
export function useScrollPast(threshold = 360): boolean {
  const [past, setPast] = React.useState(false);

  React.useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const isPast = window.scrollY > threshold;
      setPast((prev) => (prev === isPast ? prev : isPast));
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [threshold]);

  return past;
}
