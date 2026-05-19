import type { Metadata } from "next";
import { DataTable } from "@/components/dashboard/data-table";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { orders } from "@/constants/site";

export const metadata: Metadata = {
  title: "Orders Management",
};

export default function AdminOrdersPage() {
  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Orders Management</CardTitle>
      </CardHeader>
      <CardContent>
        <DataTable title="Orders" rows={orders} />
      </CardContent>
    </>
  );
}
