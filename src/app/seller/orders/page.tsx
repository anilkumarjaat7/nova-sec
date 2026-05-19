import type { Metadata } from "next";
import { DataTable } from "@/components/dashboard/data-table";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { orders } from "@/constants/site";

export const metadata: Metadata = {
  title: "Seller Orders",
};

export default function SellerOrdersPage() {
  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <DataTable title="Seller Orders" rows={orders} />
      </CardContent>
    </>
  );
}
