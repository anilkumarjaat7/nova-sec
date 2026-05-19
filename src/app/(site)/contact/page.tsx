import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send Nova Worldwide a brief for your next premium business environment.",
};

export default function ContactPage() {
  return (
    <section className="py-20">
      <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Tell us where the brand needs to go next."
            copy="Share your timeline, market, size, and ambition. Our team will respond with the right next step."
          />
          <Card className="mt-8 p-6 text-sm leading-7 text-muted-foreground">
            <p>{siteConfig.email}</p>
            <p>{siteConfig.phone}</p>
            <p>{siteConfig.address}</p>
          </Card>
        </div>
        <Card className="p-6">
          <ContactForm />
        </Card>
      </div>
    </section>
  );
}
