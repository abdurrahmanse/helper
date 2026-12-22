"use client";

import dynamic from "next/dynamic";
import { ChartSkeleton } from "@/components/skeletons";

export const LazyCorridorSalaryChart = dynamic(
  () =>
    import(
      "@/modules/destinations/corridor-salary-chart"
    ).then((mod) => mod.CorridorSalaryChart),
  {
    ssr: false,
    loading: () => <ChartSkeleton />,
  }
);
