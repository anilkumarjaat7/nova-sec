import type { Metadata } from "next";
import { DataTable } from "@/components/dashboard/data-table";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Customers",
};

const customers = [
  { name: "Aurelian Mobility", contact: "Priya Raman", tier: "Enterprise", status: "Active" },
  { name: "Maison Veyron", contact: "Sophia Bennett", tier: "Luxury", status: "Active" },
  { name: "Caldera Labs", contact: "Rohan Mehta", tier: "Growth", status: "Active" },
];

export default function EmployeeCustomersPage() {
  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Customers</CardTitle>
      </CardHeader>
      <CardContent>
        <DataTable title="Customers" rows={customers} />
      </CardContent>
    </>
  );
}
