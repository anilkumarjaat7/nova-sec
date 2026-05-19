import type { Metadata } from "next";
import { DataTable } from "@/components/dashboard/data-table";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { tasks } from "@/constants/site";

export const metadata: Metadata = {
  title: "Employee Tasks",
};

export default function EmployeeTasksPage() {
  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Assigned Tasks</CardTitle>
      </CardHeader>
      <CardContent>
        <DataTable title="Tasks" rows={tasks} />
      </CardContent>
    </>
  );
}
