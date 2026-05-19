import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function ProjectCard({
  project,
}: {
  project: {
    title: string;
    category: string;
    location: string;
    year: string;
    size: string;
    image: string;
  };
}) {
  return (
    <Card className="group overflow-hidden bg-background">
      <div className="relative aspect-[16/11] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4">
          <Badge className="bg-onyx/70 text-gold backdrop-blur">{project.size}</Badge>
        </div>
      </div>
      <div className="grid gap-5 p-6 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            {project.category}
          </p>
          <h3 className="mt-2 font-serif text-3xl font-semibold">{project.title}</h3>
        </div>
        <div className="text-sm text-muted-foreground sm:text-right">
          <p>{project.location}</p>
          <p>{project.year}</p>
        </div>
      </div>
    </Card>
  );
}
