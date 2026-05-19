import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Nova Worldwide privacy policy.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-20">
      <div className="container max-w-3xl">
        <SectionHeading eyebrow="Legal" title="Privacy Policy" />
        <div className="mt-10 space-y-6 text-sm leading-8 text-muted-foreground">
          <p>
            Nova Worldwide collects contact, account, order, analytics, and media data needed to operate
            premium business services, dashboards, authentication, support, and communications.
          </p>
          <p>
            We use secure cookies for sessions, role checks for protected workflows, and trusted providers
            for database, email, analytics, and Cloudinary media processing.
          </p>
          <p>
            Customers may request access, correction, or deletion of personal data by contacting the Nova
            operations team.
          </p>
        </div>
      </div>
    </section>
  );
}
