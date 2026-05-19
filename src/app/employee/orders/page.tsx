import type { Metadata } from "next";
import { DataTable } from "@/components/dashboard/data-table";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { orders } from "@/constants/site";

export const metadata: Metadata = {
  title: "Assigned Orders",
};

export default function EmployeeOrdersPage() {
  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Assigned Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <DataTable title="Assigned Orders" rows={orders} />
      </CardContent>
    </>
  );
}
