import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { products } from "@/constants/site";
import { formatCurrency } from "@/lib/utils";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return {
    title: product?.name ?? "Product",
    description: product?.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <section className="py-20">
      <div className="container">
        <Breadcrumbs items={[{ label: "Products", href: "/products" }, { label: product.name }]} />
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image src={product.image} alt={product.name} fill className="object-cover" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              {product.category}
            </p>
            <h1 className="mt-3 font-serif text-5xl font-semibold">{product.name}</h1>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">{product.description}</p>
            <p className="mt-8 font-serif text-3xl font-semibold">{formatCurrency(product.price)}</p>
            <Button className="mt-8">Request Specification</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
