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
import { formatCurrencyUSD } from "@/src/lib/formatters";

export function ProfessionCard({ item }: { item: ProfessionPathway }) {
  return (
    <Card className="flex h-full flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
      <CardHeader className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="secondary" className="capitalize">
            {item.sector}
          </Badge>
          <Badge variant={item.demandLevel === "Very High" ? "accent" : "success"}>
            {item.demandLevel} Demand
          </Badge>
        </div>
        <CardTitle>{item.title}</CardTitle>
        <CardDescription>{item.summary}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 text-sm">
        <div className="grid grid-cols-2 gap-3 rounded-xl bg-muted/60 p-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Avg. Monthly
            </p>
            <p className="font-mono text-base font-semibold text-foreground">
              {formatCurrencyUSD(item.avgMonthlySalaryUSD)}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Est. Timeline
            </p>
            <p className="flex items-center gap-1 font-mono text-base font-semibold text-foreground">
              <CalendarClock className="h-3.5 w-3.5 text-primary" />
              {item.typicalTimelineMonths} mos
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Globe2 className="h-3.5 w-3.5 text-primary" />
            Top Corridors
          </p>
          <div className="flex flex-wrap gap-1.5">
            {item.topDestinations.map((country) => (
              <Badge key={country} variant="outline" className="font-normal">
                {country}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Award className="h-3.5 w-3.5 text-accent" />
            Key Requirements
          </p>
          <div className="flex flex-wrap gap-1.5">
            {item.keyExamsOrLicenses.map((req) => (
              <span
                key={req}
                className="rounded-md bg-secondary/70 px-2 py-0.5 text-xs text-secondary-foreground"
              >
                {req}
              </span>
            ))}
          </div>
        </div>
      </CardContent>

      <CardFooter className="mt-auto">
        <Button asChild variant="outline" className="w-full">
          <Link href="/assessment">
            Check Eligibility
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
