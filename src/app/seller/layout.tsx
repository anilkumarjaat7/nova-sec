import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function SellerLayout({ children }: { children: React.ReactNode }) {
  await requireRole(["ADMIN", "SELLER"]);
  return <DashboardShell role="SELLER">{children}</DashboardShell>;
}
