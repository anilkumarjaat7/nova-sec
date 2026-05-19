import Link from "next/link";
import { Gem } from "lucide-react";
import { siteConfig } from "@/constants/site";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-3" aria-label={`${siteConfig.name} home`}>
      <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
        <Gem className="h-5 w-5" aria-hidden />
      </span>
      <span className="leading-none">
        <span className="block font-serif text-xl font-semibold tracking-wide">
          Nova
        </span>
        <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
          Worldwide
        </span>
      </span>
    </Link>
  );
}
