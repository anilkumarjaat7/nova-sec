import type { Metadata } from "next";
import { Briefcase, Sparkles, Users } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join Nova Worldwide across design, fabrication, operations, seller success, and CMS roles.",
};

const roles = ["Senior Spatial Designer", "Production Manager", "Seller Success Lead"];

export default function CareersPage() {
  return (
    <section className="py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Careers"
          title="Join the team building premium business environments around the world."
          copy="We hire designers, producers, engineers, content strategists, and operators who can keep craft and calm in the same room."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[Briefcase, Sparkles, Users].map((Icon, index) => (
            <Card key={roles[index]} className="p-6">
              <Icon className="h-8 w-8 text-gold" />
              <h2 className="mt-5 font-serif text-2xl font-semibold">{roles[index]}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Hybrid role with global project exposure, strong systems, and high standards for finish.
              </p>
              <Button className="mt-6" variant="outline">Apply</Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
