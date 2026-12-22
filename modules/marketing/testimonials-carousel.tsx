"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonialsData } from "@/modules/marketing/data";
import { getCopy } from "@/config/translations";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function TestimonialsCarousel() {
  const { locale } = useLocale();
  const t = getCopy(locale).testimonials;
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  );

  return (
    <section className="bg-background py-20 sm:py-24">
      <Container className="space-y-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous story"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next story"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-5">
            {testimonialsData.map((item) => (
              <div
                key={item.id}
                className="min-w-0 shrink-0 grow-0 basis-full pl-5 md:basis-1/2 lg:basis-1/3"
              >
                <div className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-border bg-muted/40 p-7 transition-colors hover:border-primary/30 hover:bg-card">
                  <div className="space-y-4">
                    <Quote className="h-7 w-7 text-accent/50" />
                    <p className="text-sm leading-relaxed text-foreground/90">
                      &ldquo;{locale === "bn" ? item.quoteBn : item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center gap-3 border-t border-border pt-4">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {item.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {locale === "bn" ? item.nameBn : item.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {locale === "bn" ? item.roleBn : item.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
