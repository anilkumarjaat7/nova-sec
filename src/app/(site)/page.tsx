import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import { HeroSection } from "@/components/hero-section";
import { MotionReveal } from "@/components/motion-reveal";
import { ProductCard } from "@/components/product-card";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { TestimonialCard } from "@/components/testimonial-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { blogPosts, products, projects, services, siteConfig, testimonials } from "@/constants/site";

export const metadata: Metadata = {
  title: "Luxury Business Experiences",
  description:
    "Premium exhibition design, product showcases, business environments, and enterprise dashboards for modern luxury brands.",
};

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: siteConfig.address,
  };

  return (
    <>
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HeroSection />
      <section className="luxury-band py-24">
        <div className="container">
          <SectionHeading
            eyebrow="End-to-end services"
            title="A single studio for strategy, design, build, media, and analytics."
            copy="Inspired by premium worldwide exhibition studios, Nova combines tactile luxury with enterprise-grade operating systems."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <MotionReveal key={service.slug} delay={index * 0.08}>
                <ServiceCard service={service} />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-onyx py-24 text-white">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <SectionHeading
              eyebrow="Portfolio"
              title="Built for brands that need rooms to become revenue."
              copy="Flagship pavilions, executive suites, launch galleries, and product showcases delivered with calm precision."
            />
            <div className="rounded-lg border border-white/10 bg-white/8 p-4 backdrop-blur">
              <AnalyticsChart />
            </div>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.slice(0, 4).map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Product showcase"
              title="Reusable luxury systems for premium business moments."
              copy="Curated fixtures and modular assets for sellers, product launches, and hospitality spaces."
            />
            <Button asChild variant="outline">
              <Link href="/products">
                View Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>
      <section className="surface-grid py-24">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="Client spotlight"
            title="Trusted by global teams that care about finish, flow, and follow-through."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Insights"
              title="Field notes for premium commercial environments."
            />
            <Button asChild className="mt-8" variant="outline">
              <Link href="/blog">Read the Journal</Link>
            </Button>
          </div>
          <div className="grid gap-4">
            {blogPosts.map((post) => (
              <Card key={post.slug} className="grid gap-4 p-5 sm:grid-cols-[1fr_auto]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                    {post.category}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold">{post.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{post.excerpt}</p>
                </div>
                <Button asChild size="sm" variant="outline">
                  <Link href={`/blog/${post.slug}`}>Read</Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-onyx py-20 text-white">
        <div className="container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gold">
              Get a free quote for your next experience
            </p>
            <h2 className="mt-3 max-w-2xl font-serif text-4xl font-semibold">
              Bring us the ambition. We will build the environment around it.
            </h2>
          </div>
          <Button asChild size="lg">
            <Link href="/contact">Enquire Now</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
