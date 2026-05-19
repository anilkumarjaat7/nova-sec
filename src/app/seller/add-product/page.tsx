import type { Metadata } from "next";
import { ProductForm } from "@/components/forms/product-form";
import { CloudinaryUploader } from "@/components/media/cloudinary-uploader";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Add Product",
};

export default function SellerAddProductPage() {
  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Add Product</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <ProductForm />
        <CloudinaryUploader folder="nova/seller/products" />
      </CardContent>
    </>
  );
}
