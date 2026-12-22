"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Check, Info } from "lucide-react";
import { serviceItems, servicePackages } from "@/src/modules/services/data/services-data";
import { ServiceCard } from "@/src/modules/services/components/service-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { Switch } from "@/src/components/ui/switch";
import { Label } from "@/src/components/ui/label";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/src/components/ui/tooltip";
import { formatCurrencyBDT, formatCurrencyUSD } from "@/src/lib/formatters";
import { cn } from "@/src/lib/utils";

const categories = [
  { value: "all", label: "All Services" },
  { value: "cv", label: "CV & Profile" },
  { value: "documents", label: "Passport & Attestation" },
  { value: "credentialing", label: "Licensing" },
  { value: "applications", label: "Applications & Visa" },
] as const;

export function ServicesCatalog() {
  const [showUSD, setShowUSD] = React.useState(false);

  return (
    <div className="space-y-16">
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-6">
          {categories.map((cat) => (
            <TabsTrigger key={cat.value} value={cat.value}>
              {cat.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((cat) => {
          const filtered =
            cat.value === "all"
              ? serviceItems
              : serviceItems.filter((item) => item.category === cat.value);
          return (
            <TabsContent key={cat.value} value={cat.value}>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            </TabsContent>
          );
        })}
      </Tabs>

      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <Badge variant="secondary">Transparent Facilitation Fees</Badge>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Choose Your Level of Guidance
            </h2>
            <p className="max-w-xl text-sm text-muted-foreground">
              Zero hidden commissions. Government, embassy, and exam fees are paid
              directly to official portals with receipts.
            </p>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-2.5">
            <Label htmlFor="currency-toggle" className="text-xs font-medium">
              BDT (৳)
            </Label>
            <Switch
              id="currency-toggle"
              checked={showUSD}
              onCheckedChange={setShowUSD}
            />
            <Label htmlFor="currency-toggle" className="text-xs font-medium">
              USD ($)
            </Label>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="h-3.5 w-3.5 text-muted-foreground cursor-help" />
              </TooltipTrigger>
              <TooltipContent>
                Toggle between Bangladeshi Taka and approximate USD equivalent.
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {servicePackages.map((pkg) => (
            <Card
              key={pkg.id}
              className={cn(
                "flex flex-col",
                pkg.popular && "border-primary ring-1 ring-primary/30 shadow-md"
              )}
            >
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant={pkg.popular ? "default" : "secondary"}>
                    {pkg.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{pkg.name}</CardTitle>
                <CardDescription>{pkg.description}</CardDescription>
                <div className="pt-2">
                  <span className="font-display text-3xl font-bold text-foreground">
                    {showUSD
                      ? formatCurrencyUSD(pkg.priceUSD)
                      : formatCurrencyBDT(pkg.priceBDT)}
                  </span>
                  <span className="ml-1.5 text-xs text-muted-foreground">
                    / one-time facilitation fee
                  </span>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2.5 text-sm">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  asChild
                  variant={pkg.popular ? "default" : "outline"}
                  className="w-full"
                >
                  <Link href="/assessment">
                    Request {pkg.name}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
