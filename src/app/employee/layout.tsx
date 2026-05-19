import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function EmployeeLayout({ children }: { children: React.ReactNode }) {
  await requireRole(["ADMIN", "EMPLOYEE"]);
  return <DashboardShell role="EMPLOYEE">{children}</DashboardShell>;
}
