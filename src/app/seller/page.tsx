import type { Metadata } from "next";
import { DataTable } from "@/components/dashboard/data-table";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { products } from "@/constants/site";

export const metadata: Metadata = {
  title: "My Products",
};

export default function SellerProductsPage() {
  const rows = products.map((product) => ({
    product: product.name,
    category: product.category,
    price: `$${product.price}`,
    status: "Active",
  }));

  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">My Products</CardTitle>
      </CardHeader>
      <CardContent>
        <DataTable title="My Products" rows={rows} />
      </CardContent>
    </>
  );
}
