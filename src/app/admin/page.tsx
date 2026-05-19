import type { Metadata } from "next";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import { DataTable } from "@/components/dashboard/data-table";
import { MetricCard } from "@/components/dashboard/metric-card";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { adminMetrics, orders } from "@/constants/site";

export const metadata: Metadata = {
  title: "Admin Overview",
};

export default function AdminOverviewPage() {
  return (
    <>
      <CardHeader>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Admin</p>
        <CardTitle className="font-serif text-3xl">Overview</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {adminMetrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </div>
        <div className="rounded-lg border border-foreground/10 p-5">
          <AnalyticsChart />
        </div>
        <DataTable title="Recent Orders" rows={orders} />
      </CardContent>
    </>
  );
}
