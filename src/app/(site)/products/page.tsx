import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { products } from "@/constants/site";

export const metadata: Metadata = {
  title: "Product Showcase",
  description: "Premium modular product showcase systems and business environment assets.",
};

export default function ProductsPage() {
  return (
    <section className="py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Product Showcase"
          title="Luxury assets sellers can manage, market, and measure."
          copy="A curated product layer for reusable displays, hospitality modules, and premium launch infrastructure."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
