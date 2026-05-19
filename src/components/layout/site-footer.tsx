import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { footerLinks, siteConfig } from "@/constants/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-foreground/10 bg-onyx text-white">
      <div className="container grid gap-12 py-16 lg:grid-cols-[1.4fr_2fr]">
        <div className="max-w-md space-y-6">
          <Logo />
          <p className="text-sm leading-7 text-white/62">{siteConfig.description}</p>
          <div className="grid gap-3 text-sm text-white/72">
            <span className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-gold" aria-hidden />
              {siteConfig.email}
            </span>
            <span className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-gold" aria-hidden />
              {siteConfig.phone}
            </span>
            <span className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-gold" aria-hidden />
              {siteConfig.address}
            </span>
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                {group.title}
              </h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/62 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 py-6">
        <div className="container flex flex-col gap-3 text-xs text-white/52 sm:flex-row sm:items-center sm:justify-between">
          <span>Copyright 2026 {siteConfig.name}. All rights reserved.</span>
          <span>Built for premium enterprise operations.</span>
        </div>
      </div>
    </footer>
  );
}
