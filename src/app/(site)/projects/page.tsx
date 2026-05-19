import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/constants/site";

export const metadata: Metadata = {
  title: "Projects Portfolio",
  description: "A portfolio of premium exhibition, product, retail, and investor environments.",
};

export default function ProjectsPage() {
  return (
    <section className="py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Portfolio"
          title="A portfolio built across markets, categories, and high-pressure launches."
          copy="Explore representative work spanning pavilions, showrooms, investor spaces, and interactive product galleries."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
