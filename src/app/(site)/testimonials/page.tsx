import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { TestimonialCard } from "@/components/testimonial-card";
import { testimonials } from "@/constants/site";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Client feedback for Nova Worldwide premium business environments.",
};

export default function TestimonialsPage() {
  return (
    <section className="py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Testimonials"
          title="What global teams say after the lights come on."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
