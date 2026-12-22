"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { destinationCorridors } from "@/src/modules/destinations/data/destinations-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";

export function CorridorSalaryChart() {
  const data = destinationCorridors.map((d) => ({
    country: d.country === "United Kingdom" ? "UK" : d.country === "United Arab Emirates" ? "UAE" : d.country,
    salary: d.avgMonthlySalaryUSD,
    weeks: d.processingWeeks,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Average Monthly Compensation by Corridor (USD)</CardTitle>
        <CardDescription>
          Indicative gross monthly benchmarks for qualified Bangladeshi professionals
          across our primary destination corridors.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis
                dataKey="country"
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <RechartsTooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  borderColor: "var(--border)",
                  borderRadius: "12px",
                  color: "var(--foreground)",
                  fontSize: "12px",
                }}
                formatter={(value) => [`$${value}/mo`, "Est. Avg. Salary"]}
              />
              <Bar
                dataKey="salary"
                fill="var(--primary)"
                radius={[8, 8, 0, 0]}
                maxBarSize={48}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
