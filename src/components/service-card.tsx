import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";

export function ServiceCard({
  service,
}: {
  service: {
    title: string;
    slug: string;
    description: string;
    image: string;
  };
}) {
  return (
    <Card className="group overflow-hidden bg-background">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(min-width: 1024px) 25vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-2xl font-semibold">{service.title}</h3>
          <Link
            href={`/services#${service.slug}`}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-foreground/10 transition group-hover:border-gold group-hover:text-gold"
            aria-label={`View ${service.title}`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">{service.description}</p>
      </div>
    </Card>
  );
}
