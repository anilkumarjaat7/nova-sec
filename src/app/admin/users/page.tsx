import type { Metadata } from "next";
import { DataTable } from "@/components/dashboard/data-table";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Users Management",
};

const users = [
  { name: "Ava Sterling", email: "ava@nova.test", role: "ADMIN", status: "Active" },
  { name: "Milan Shah", email: "milan@nova.test", role: "EMPLOYEE", status: "Active" },
  { name: "Lina Hart", email: "lina@seller.test", role: "SELLER", status: "Active" },
];

export default function AdminUsersPage() {
  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Users Management</CardTitle>
      </CardHeader>
      <CardContent>
        <DataTable title="Users" rows={users} />
      </CardContent>
    </>
  );
}
