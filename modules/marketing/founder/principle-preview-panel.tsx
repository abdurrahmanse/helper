"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export function PrinciplePreviewPanel({
  activeKey,
  image,
  num,
  title,
  text,
}: {
  activeKey: number;
  image: string;
  num: string;
  title: string;
  text: string;
}) {
  return (
    <div className="relative min-h-80 overflow-hidden rounded-3xl bg-[#0D1117] lg:col-span-7">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeKey}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0"
        >
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />

          <div className="absolute inset-x-6 bottom-6 space-y-2 text-white">
            <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 font-mono text-xs font-bold text-accent-foreground">
              {num}
            </span>
            <h3 className="type-section text-white">{title}</h3>
            <p className="max-w-lg text-sm text-white/85">{text}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
