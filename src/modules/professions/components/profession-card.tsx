import Link from "next/link";
import { ArrowUpRight, CalendarClock, Globe2, Award } from "lucide-react";
import type { ProfessionPathway } from "@/src/modules/professions/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { VisualFrame } from "@/src/components/shared/visual-frame";
import { formatCurrencyUSD } from "@/src/lib/formatters";

const sectorImages: Record<ProfessionPathway["sector"], string> = {
  healthcare: "/images/visual-healthcare.svg",
  engineering: "/images/engineering-tech.jpg",
  technology: "/images/visual-engineering-tech.svg",
  hospitality: "/images/country-gulf-canada.jpg",
  trades: "/images/visual-cv-passport.svg",
};

export function ProfessionCard({ item }: { item: ProfessionPathway }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
      <VisualFrame
        src={sectorImages[item.sector]}
        alt={item.title}
        badge={`${item.demandLevel} Demand`}
        aspect="video"
        className="rounded-none border-0 shadow-none"
      />
      <CardHeader className="space-y-2 pt-4">
        <Badge variant="secondary" className="w-fit capitalize">
          {item.sector}
        </Badge>
        <CardTitle className="text-base">{item.title}</CardTitle>
        <CardDescription className="text-xs">{item.summary}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-3 text-sm">
        <div className="grid grid-cols-2 gap-3 rounded-xl bg-muted/60 p-3">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Avg. Monthly
            </p>
            <p className="font-mono text-sm font-semibold text-foreground">
              {formatCurrencyUSD(item.avgMonthlySalaryUSD)}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Est. Timeline
            </p>
            <p className="flex items-center gap-1 font-mono text-sm font-semibold text-foreground">
              <CalendarClock className="h-3.5 w-3.5 text-primary" />
              {item.typicalTimelineMonths} mos
            </p>
          </div>
        </div>

        <div className="space-y-1">
          <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Globe2 className="h-3.5 w-3.5 text-primary" />
            Top Corridors
          </p>
          <div className="flex flex-wrap gap-1.5">
            {item.topDestinations.map((country) => (
              <Badge key={country} variant="outline" className="font-normal text-[11px]">
                {country}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Award className="h-3.5 w-3.5 text-accent" />
            Key Requirements
          </p>
          <div className="flex flex-wrap gap-1.5">
            {item.keyExamsOrLicenses.map((req) => (
              <span
                key={req}
                className="rounded-md bg-secondary/70 px-2 py-0.5 text-[11px] text-secondary-foreground"
              >
                {req}
              </span>
            ))}
          </div>
        </div>
      </CardContent>

      <CardFooter className="mt-auto">
        <Button asChild variant="outline" className="w-full" size="sm">
          <Link href="/contact">
            Ask About This Track
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
