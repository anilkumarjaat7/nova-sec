import type { Metadata } from "next";
import { DataTable } from "@/components/dashboard/data-table";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { rolePermissions } from "@/lib/auth/permissions";

export const metadata: Metadata = {
  title: "Roles Management",
};

export default function AdminRolesPage() {
  const rows = Object.entries(rolePermissions).map(([role, permissions]) => ({
    role,
    permissions: String(permissions.length),
    scope: permissions.slice(0, 3).join(", "),
  }));

  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Roles Management</CardTitle>
      </CardHeader>
      <CardContent>
        <DataTable title="Role Matrix" rows={rows} />
      </CardContent>
    </>
  );
}
