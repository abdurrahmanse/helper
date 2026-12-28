"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import { useI18n } from "@/providers/locale-provider";
import { WhatsAppTriggerPill } from "@/components/layout/floating/whatsapp-trigger-pill";

const WhatsAppSupportCard = dynamic(
  () =>
    import("@/components/layout/floating/whatsapp-support-card").then(
      (mod) => mod.WhatsAppSupportCard
    ),
  { ssr: false }
);

export function WhatsAppFloat() {
  const { isBn } = useI18n();
  const [open, setOpen] = React.useState(false);

  return (
    <div className="no-print fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-5 sm:right-5">
      <AnimatePresence>
        {open && (
          <WhatsAppSupportCard isBn={isBn} onClose={() => setOpen(false)} />
        )}
      </AnimatePresence>

      <WhatsAppTriggerPill
        open={open}
        isBn={isBn}
        onToggle={() => setOpen((prev) => !prev)}
      />
    </div>
  );
}
