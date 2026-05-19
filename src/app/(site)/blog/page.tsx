import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { Pagination } from "@/components/ui/pagination";
import { blogPosts } from "@/constants/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Insights on premium exhibition design, reusable architecture, and business environments.",
};

export default function BlogPage() {
  return (
    <section className="py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Journal"
          title="Strategy, craft, and operations for premium business spaces."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <Card key={post.slug} className="overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image src={post.image} alt={post.title} fill className="object-cover" />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  {post.category} / {post.date}
                </p>
                <h2 className="mt-3 font-serif text-2xl font-semibold">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{post.excerpt}</p>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-10">
          <Pagination next="/blog" previous="/blog" />
        </div>
      </div>
    </section>
  );
}
