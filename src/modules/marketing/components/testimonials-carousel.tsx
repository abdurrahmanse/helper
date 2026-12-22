"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonialsData } from "@/src/modules/marketing/data/landing-data";
import { Container } from "@/src/components/shared/container";
import { SectionHeader } from "@/src/components/shared/section-header";
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";

export function TestimonialsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  );

  return (
    <section className="border-y border-border bg-primary/[0.03] py-20 dark:bg-muted/30">
      <Container className="space-y-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Applicant Stories"
            title="Professionals Who Took Charge of Their Own Applications"
            description="Real examples of how structured CVs, clean documentation, and direct-apply tutorials build global career momentum."
          />
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous story"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next story"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-4">
            {testimonialsData.map((item) => (
              <div
                key={item.id}
                className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/3"
              >
                <Card className="flex h-full flex-col">
                  <CardContent className="flex flex-1 flex-col justify-between gap-6 p-6">
                    <div className="space-y-4">
                      <Quote className="h-6 w-6 text-accent/70" />
                      <p className="text-sm leading-relaxed text-foreground/90">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                    <div className="flex items-center gap-3 border-t border-border pt-4">
                      <Avatar>
                        <AvatarFallback>{item.initials}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {item.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.role}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
