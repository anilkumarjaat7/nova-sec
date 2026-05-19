import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

export function ProductCard({
  product,
}: {
  product: {
    name: string;
    slug: string;
    category: string;
    price: number;
    image: string;
    description: string;
  };
}) {
  return (
    <Card className="overflow-hidden bg-background">
      <div className="relative aspect-[4/3]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
          {product.category}
        </p>
        <h3 className="mt-2 font-serif text-2xl font-semibold">{product.name}</h3>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">{product.description}</p>
        <div className="mt-6 flex items-center justify-between gap-4">
          <span className="font-semibold">{formatCurrency(product.price)}</span>
          <Button asChild size="sm" variant="outline">
            <Link href={`/products/${product.slug}`}>
              <ShoppingBag className="h-4 w-4" />
              View
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
