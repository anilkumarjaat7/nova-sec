import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/constants/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Premium exhibition design, build, installation, product showcases, and brand experience systems.",
};

export default function ServicesPage() {
  return (
    <section className="py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Services"
          title="Bespoke design and build services for serious commercial outcomes."
          copy="From concept to venue handover, Nova aligns creative, engineering, procurement, and analytics under one accountable workflow."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <div id={service.slug} key={service.slug} className="scroll-mt-28">
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
