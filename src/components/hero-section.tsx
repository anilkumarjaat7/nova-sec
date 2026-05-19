import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MotionReveal } from "@/components/motion-reveal";
import { heroSlides, stats } from "@/constants/site";

export function HeroSection() {
  const hero = heroSlides[0];

  return (
    <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-onyx text-white">
      <Image
        src={hero.image}
        alt="Premium business lounge and exhibition environment"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-58"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,12,18,.94),rgba(9,12,18,.68)_48%,rgba(9,12,18,.26))]" />
      <div className="container relative z-10 grid min-h-[calc(100svh-5rem)] content-center py-16">
        <MotionReveal className="max-w-4xl">
          <Badge>{hero.eyebrow}</Badge>
          <h1 className="mt-6 max-w-4xl font-serif text-5xl font-semibold leading-[0.95] text-balance sm:text-7xl lg:text-8xl">
            {hero.title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/74 sm:text-xl">
            {hero.copy}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/contact">
                Start a Brief
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/projects">
                <Play className="h-4 w-4" />
                View Portfolio
              </Link>
            </Button>
          </div>
        </MotionReveal>
        <div className="mt-16 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => (
            <MotionReveal key={item.label} delay={index * 0.08}>
              <div className="rounded-lg border border-white/12 bg-white/10 p-5 backdrop-blur-xl">
                <p className="font-serif text-3xl font-semibold text-gold">{item.value}</p>
                <p className="mt-1 text-sm uppercase tracking-[0.18em] text-white/60">{item.label}</p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
