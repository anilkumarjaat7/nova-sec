import type { Metadata } from "next";
import { FAQList } from "@/components/faq-list";
import { SectionHeading } from "@/components/section-heading";
import { faqs } from "@/constants/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about Nova services, dashboards, media management, and CMS workflows.",
};

export default function FAQPage() {
  return (
    <section className="py-20">
      <div className="container max-w-4xl">
        <SectionHeading
          align="center"
          eyebrow="FAQ"
          title="Clear answers before the first brief."
        />
        <div className="mt-12">
          <FAQList items={faqs} />
        </div>
      </div>
    </section>
  );
}
