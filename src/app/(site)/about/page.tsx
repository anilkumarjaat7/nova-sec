import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { stats } from "@/constants/site";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Nova Worldwide, a premium business experience studio.",
};

export default function AboutPage() {
  return (
    <section className="py-20">
      <div className="container grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="About Nova"
            title="A luxury business studio with the discipline of an operations partner."
            copy="Nova Worldwide designs and builds commercial environments for launches, exhibitions, showrooms, and executive programs. Our model pairs creative direction with delivery systems, so premium ideas survive real venue constraints."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {stats.map((item) => (
              <Card key={item.label} className="p-5">
                <p className="font-serif text-3xl font-semibold text-gold">{item.value}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.18em] text-muted-foreground">{item.label}</p>
              </Card>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
          <Image
            src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1300&q=85"
            alt="Nova design team reviewing a premium business environment"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
