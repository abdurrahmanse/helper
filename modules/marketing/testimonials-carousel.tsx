"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { BadgeCheck, ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { getCopy } from "@/data/i18n";
import { useTestimonialsQuery } from "@/modules/marketing/hooks";
import { useLocale } from "@/providers/locale-provider";
import { QueryBoundary, Section, SectionHeader } from "@/components/shared";
import { TestimonialsSkeleton } from "@/components/skeletons";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function TestimonialsCarousel() {
  const { locale } = useLocale();
  const t = getCopy(locale).testimonials;
  const { data: stories = [], isPending, isError, refetch } = useTestimonialsQuery();
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  );

  return (
    <Section containerClassName="space-y-10">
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

        <QueryBoundary
          isLoading={isPending}
          isError={isError}
          onRetry={() => refetch()}
          fallback={<TestimonialsSkeleton />}
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-5">
              {stories.map((item) => (
              <div
                key={item.id}
                className="min-w-0 shrink-0 grow-0 basis-full pl-5 md:basis-1/2 lg:basis-1/3"
              >
                <div className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-border bg-muted/40 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-card hover:shadow-md">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Quote className="h-6 w-6 text-accent/50" />
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 fill-current"
                          />
                        ))}
                      </div>
                    </div>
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
                      <p className="inline-flex items-center gap-1.5 text-sm font-bold text-foreground">
                        {locale === "bn" ? item.nameBn : item.name}
                        <BadgeCheck className="h-3.5 w-3.5 text-accent" />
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
      </QueryBoundary>
    </Section>
  );
}
