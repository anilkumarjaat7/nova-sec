import type { Metadata } from "next";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import { MetricCard } from "@/components/dashboard/metric-card";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Seller Analytics",
};

const metrics = [
  { label: "Own Revenue", value: "$184K", delta: "+14.8%" },
  { label: "Units Sold", value: "312", delta: "+9.1%" },
  { label: "Conversion", value: "6.4%", delta: "+1.7%" },
];

export default function SellerAnalyticsPage() {
  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Analytics</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid gap-4 md:grid-cols-3">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </div>
        <AnalyticsChart />
      </CardContent>
    </>
  );
}
