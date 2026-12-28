"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useScrollPast } from "@/hooks";

export function BackToTop() {
  const visible = useScrollPast(420);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll back to top"
          className="no-print fixed bottom-26 right-4 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-card/95 text-foreground ring-1 ring-border backdrop-blur-md transition-colors hover:text-accent sm:bottom-28 sm:right-5 cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
