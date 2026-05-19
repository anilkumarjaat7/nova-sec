import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Pagination({
  previous,
  next,
}: {
  previous?: string;
  next?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <Button asChild variant="outline" className={!previous ? "pointer-events-none opacity-50" : ""}>
        <Link href={previous ?? "#"}>
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Link>
      </Button>
      <Button asChild variant="outline" className={!next ? "pointer-events-none opacity-50" : ""}>
        <Link href={next ?? "#"}>
          Next
          <ChevronRight className="h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}
