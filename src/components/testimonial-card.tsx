import Image from "next/image";
import { Quote } from "lucide-react";
import { Card } from "@/components/ui/card";

export function TestimonialCard({
  testimonial,
}: {
  testimonial: {
    name: string;
    role: string;
    company: string;
    quote: string;
    image: string;
  };
}) {
  return (
    <Card className="h-full p-6">
      <Quote className="h-7 w-7 text-gold" aria-hidden />
      <p className="mt-5 text-lg leading-8">&ldquo;{testimonial.quote}&rdquo;</p>
      <div className="mt-8 flex items-center gap-4">
        <Image
          src={testimonial.image}
          alt={testimonial.name}
          width={56}
          height={56}
          className="h-14 w-14 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
      </div>
    </Card>
  );
}
