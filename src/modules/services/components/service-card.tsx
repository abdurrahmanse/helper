import { CheckCircle2, Clock } from "lucide-react";
import type { ServiceItem } from "@/src/modules/services/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";

export function ServiceCard({ service }: { service: ServiceItem }) {
  return (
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
        <CardTitle>{service.title}</CardTitle>
        <CardDescription>{service.summary}</CardDescription>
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
        <div className="flex items-center gap-1.5 border-t border-border pt-3 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5 text-primary" />
          <span>Typical timeline: {service.turnaround}</span>
        </div>
      </CardContent>
    </Card>
  );
}
