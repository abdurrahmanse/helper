"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { ServiceItem } from "@/modules/services/types";
import { serviceItems } from "@/modules/services/data";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { VisualFrame } from "@/components/shared/visual-frame";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function ServiceDetailView({ service }: { service: ServiceItem }) {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const related = serviceItems.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div className="py-12 sm:py-16">
      <Container className="max-w-5xl space-y-12">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {isBn ? "সব সার্ভিসে ফিরে যান" : "Back to All Services"}
        </Link>

        {/* Clean Header */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="capitalize">
                {service.category}
              </Badge>
              <Badge variant="outline" className="gap-1 font-normal">
                <Clock className="h-3 w-3 text-primary" />
                {service.turnaround}
              </Badge>
            </div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {service.title}
            </h1>
            <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
              {service.summary}
            </p>
          </div>

          <div className="lg:col-span-5">
            <VisualFrame
              src={service.image}
              alt={service.title}
              aspect="video"
              priority
            />
          </div>
        </div>

        <Separator />

        {/* Clean 2-Column Details */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-foreground">
                {isBn ? "এই সার্ভিসে যা থাকছে" : "What's Included"}
              </h2>
              <ul className="space-y-3">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 text-sm text-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-foreground">
                {isBn ? "কীভাবে কাজ করে" : "How It Works"}
              </h2>
              <div className="space-y-3">
                {service.steps.map((step, idx) => (
                  <div
                    key={step}
                    className="flex items-start gap-3.5 rounded-2xl border border-border bg-muted/40 p-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary font-mono text-xs font-bold text-primary-foreground">
                      0{idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-foreground/90">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-border bg-card p-6 shadow-sm space-y-5">
              <h3 className="font-display text-lg font-bold text-foreground">
                {isBn ? "সংক্ষিপ্ত তথ্য" : "Quick Overview"}
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-3 rounded-xl bg-muted/50 p-3.5">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-semibold text-foreground">
                      {isBn ? "কাদের জন্য প্রযোজ্য" : "Best For"}
                    </p>
                    <p className="mt-0.5 text-muted-foreground">
                      {service.audience}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-muted/50 p-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-semibold text-foreground">
                      {isBn ? "আনুমানিক সময়" : "Typical Timeline"}
                    </p>
                    <p className="mt-0.5 text-muted-foreground">
                      {service.turnaround}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-secondary/60 p-3.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <p className="leading-relaxed text-muted-foreground">
                    {isBn
                      ? "এটি সম্পূর্ণ স্বাধীন ক্যারিয়ার গাইডেন্স—HELPER কোনো রিক্রুটিং এজেন্সি নয় এবং চাকরি বা ভিসার গ্যারান্টি দেয় না।"
                      : "Independent career guidance only — HELPER is not a recruitment agency and never guarantees jobs or visas."}
                  </p>
                </div>
              </div>

              <Button asChild size="lg" className="w-full rounded-full">
                <Link href="/contact">
                  {isBn ? "এই সার্ভিস সম্পর্কে জানতে চান" : "Ask About This Service"}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </aside>
        </div>

        <Separator />

        {/* Other Services */}
        <div className="space-y-5">
          <h2 className="font-display text-lg font-bold text-foreground">
            {isBn ? "অন্যান্য সার্ভিসসমূহ" : "Explore Other Services"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/services/${item.id}`}
                className="group rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
              >
                <Badge variant="secondary" className="capitalize text-[10px]">
                  {item.category}
                </Badge>
                <h3 className="mt-2 text-sm font-bold text-foreground group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.turnaround}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
