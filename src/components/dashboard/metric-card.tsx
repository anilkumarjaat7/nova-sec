import { TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { DashboardMetric } from "@/types";

export function MetricCard({ metric }: { metric: DashboardMetric }) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">{metric.label}</p>
        <TrendingUp className="h-4 w-4 text-gold" aria-hidden />
      </div>
      <p className="mt-4 font-serif text-3xl font-semibold">{metric.value}</p>
      <p className="mt-2 text-sm font-medium text-emerald-400">{metric.delta}</p>
    </Card>
  );
}
