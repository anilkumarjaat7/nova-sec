import Link from "next/link";
import { Bell, LogOut, Search } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { dashboardMenus } from "@/constants/site";
import type { AppRole } from "@/types";

const labels: Record<AppRole, string> = {
  ADMIN: "Admin Command Center",
  EMPLOYEE: "Employee Workspace",
  SELLER: "Seller Studio",
};

export function DashboardShell({
  role,
  children,
}: {
  role: AppRole;
  children: React.ReactNode;
}) {
  const menu = dashboardMenus[role];

  return (
    <div className="min-h-screen bg-dashboard text-foreground">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-foreground/10 bg-background/80 p-5 backdrop-blur-xl xl:block">
        <Logo href={role === "ADMIN" ? "/admin" : role === "EMPLOYEE" ? "/employee" : "/seller"} />
        <div className="mt-8 rounded-lg border border-gold/20 bg-gold/10 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{role}</p>
          <p className="mt-2 text-sm text-muted-foreground">{labels[role]}</p>
        </div>
        <nav className="mt-8 grid gap-1">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-4 py-3 text-sm font-medium text-muted-foreground transition hover:bg-foreground/8 hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="xl:pl-72">
        <header className="sticky top-0 z-20 border-b border-foreground/10 bg-background/78 backdrop-blur-xl">
          <div className="flex min-h-18 items-center gap-4 px-4 sm:px-6 lg:px-8">
            <div className="xl:hidden">
              <Logo href="/" />
            </div>
            <div className="relative ml-auto hidden w-full max-w-md md:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input className="pl-9" placeholder="Search orders, users, products..." />
            </div>
            <Button aria-label="Notifications" size="icon" variant="outline">
              <Bell className="h-4 w-4" />
            </Button>
            <Button asChild variant="outline">
              <Link href="/login">
                <LogOut className="h-4 w-4" />
                Sign out
              </Link>
            </Button>
          </div>
          <nav className="flex gap-2 overflow-x-auto px-4 py-3 xl:hidden">
            {menu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-full border border-foreground/10 px-4 py-2 text-sm"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="px-4 py-8 sm:px-6 lg:px-8">
          <Card className="mx-auto max-w-7xl border-white/10 bg-background/66">
            {children}
          </Card>
        </main>
      </div>
    </div>
  );
}
