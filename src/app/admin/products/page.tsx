import type { Metadata } from "next";
import { DataTable } from "@/components/dashboard/data-table";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { products } from "@/constants/site";

export const metadata: Metadata = {
  title: "Products Management",
};

export default function AdminProductsPage() {
  const rows = products.map((product) => ({
    product: product.name,
    category: product.category,
    price: `$${product.price}`,
    status: "Active",
  }));

  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Products Management</CardTitle>
      </CardHeader>
      <CardContent>
        <DataTable title="Products" rows={rows} />
      </CardContent>
    </>
  );
}
