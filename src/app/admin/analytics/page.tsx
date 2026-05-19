import type { Metadata } from "next";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import { MetricCard } from "@/components/dashboard/metric-card";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { adminMetrics } from "@/constants/site";

export const metadata: Metadata = {
  title: "Analytics",
};

export default function AdminAnalyticsPage() {
  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Analytics</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {adminMetrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </div>
        <AnalyticsChart />
      </CardContent>
    </>
  );
}
