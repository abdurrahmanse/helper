"use client";

import { Compass } from "lucide-react";
import { useLocale } from "@/providers/locale-provider";
import { ActionButton, Container, IconBox } from "@/components/shared";

export default function NotFound() {
  const { locale } = useLocale();
  const isBn = locale === "bn";

  return (
    <Container className="flex flex-col items-center py-28 text-center space-y-5">
      <IconBox variant="secondary" size="lg">
        <Compass className="h-6 w-6" />
      </IconBox>
      <p className="font-mono text-sm font-bold text-accent">404</p>
      <h1 className="font-display text-3xl font-bold sm:text-4xl">
        {isBn ? "পেজটি খুঁজে পাওয়া যায়নি" : "Page Not Found"}
      </h1>
      <p className="mx-auto max-w-md text-sm text-muted-foreground">
        {isBn
          ? "আপনি যে ক্যারিয়ার গাইড বা পেজটি খুঁজছেন তা পাওয়া যায়নি।"
          : "The career guide or page you are looking for does not exist."}
      </p>
      <ActionButton href="/" size="lg" showArrow>
        {isBn ? "হোমপেজে ফিরে যান" : "Return to HELPER Home"}
      </ActionButton>
    </Container>
  );
}
