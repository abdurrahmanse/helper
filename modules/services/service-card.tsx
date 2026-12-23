"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import type { ServiceItem } from "@/modules/services/types";
import { usePrefetchServiceDetail } from "@/modules/services/hooks";
import { useLocale } from "@/providers/locale-provider";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function ServiceCard({ service }: { service: ServiceItem }) {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const prefetchDetail = usePrefetchServiceDetail();

  return (
    <Link
      href={`/services/${service.id}`}
      onMouseEnter={() => prefetchDetail(service.id)}
      className="group block h-full"
    >
      <Card className="flex h-full flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
        <CardHeader className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <Badge variant="secondary" className="capitalize">
              {service.category}
            </Badge>
            {service.highlight && (
              <Badge variant="accent">{service.highlight}</Badge>
            )}
          </div>
          <CardTitle className="group-hover:text-accent transition-colors">
            {isBn && service.titleBn ? service.titleBn : service.title}
          </CardTitle>
          <CardDescription>
            {isBn && service.summaryBn ? service.summaryBn : service.summary}
          </CardDescription>
        </CardHeader>

        <CardContent className="mt-auto space-y-4">
          <ul className="space-y-2 text-sm text-foreground/90">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>

        <CardFooter className="flex items-center justify-between border-t border-border pt-4 text-xs">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="h-3.5 w-3.5 text-primary" />
            {service.turnaround}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-primary">
            {isBn ? "বিস্তারিত দেখুন" : "View Details"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}
