"use client";

import * as React from "react";

/**
 * Tracks whether the window has scrolled past a vertical pixel threshold.
 */
export function useScrollPast(threshold = 360): boolean {
  const [past, setPast] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setPast(window.scrollY > threshold);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return past;
}
