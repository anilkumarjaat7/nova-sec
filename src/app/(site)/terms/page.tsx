import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Terms",
  description: "Nova Worldwide terms and conditions.",
};

export default function TermsPage() {
  return (
    <section className="py-20">
      <div className="container max-w-3xl">
        <SectionHeading eyebrow="Legal" title="Terms and Conditions" />
        <div className="mt-10 space-y-6 text-sm leading-8 text-muted-foreground">
          <p>
            Nova proposals, products, and managed services are governed by signed statements of work,
            production timelines, payment milestones, and venue-specific obligations.
          </p>
          <p>
            Dashboard users are responsible for preserving account security and using media, CMS, seller,
            employee, and admin tools only within their assigned permissions.
          </p>
          <p>
            Cloud media, uploaded content, product listings, and blog materials must respect applicable
            intellectual property, privacy, and trade show rules.
          </p>
        </div>
      </div>
    </section>
  );
}
