import { FileCheck2, Languages, Timer } from "lucide-react";
import { destinationCorridors } from "@/src/modules/destinations/data/destinations-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { formatCurrencyUSD } from "@/src/lib/formatters";

export function DestinationsGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {destinationCorridors.map((item) => (
        <Card
          key={item.id}
          className="flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
        >
          <CardHeader className="space-y-2">
            <div className="flex items-center justify-between">
              <Badge variant="secondary">{item.region}</Badge>
              <span className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs font-semibold">
                {item.flagCode}
              </span>
            </div>
            <CardTitle className="text-xl">{item.country}</CardTitle>
            <CardDescription>{item.visaProgram}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-center justify-between rounded-xl bg-secondary/50 px-3.5 py-2.5">
              <span className="text-xs text-muted-foreground">Avg. Monthly</span>
              <span className="font-mono font-semibold text-primary">
                {formatCurrencyUSD(item.avgMonthlySalaryUSD)}
              </span>
            </div>

            <div className="space-y-2 text-xs text-muted-foreground">
              <p className="flex items-start gap-2">
                <Timer className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <span>Est. Processing: ~{item.processingWeeks} weeks</span>
              </p>
              <p className="flex items-start gap-2">
                <Languages className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <span>{item.languageRequirement}</span>
              </p>
              <p className="flex items-start gap-2">
                <FileCheck2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                <span>{item.attestationNote}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {item.topRoles.map((role) => (
                <Badge key={role} variant="outline" className="font-normal">
                  {role}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
