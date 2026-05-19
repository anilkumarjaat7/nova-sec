import type { Metadata } from "next";
import { DataTable } from "@/components/dashboard/data-table";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contact Messages",
};

const messages = [
  { name: "Priya Raman", company: "Aurelian Mobility", subject: "Munich pavilion", status: "Unread" },
  { name: "Jon Bell", company: "Northstar Capital", subject: "Investor suite", status: "Read" },
];

export default function AdminMessagesPage() {
  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Contact Messages</CardTitle>
      </CardHeader>
      <CardContent>
        <DataTable title="Messages" rows={messages} />
      </CardContent>
    </>
  );
}
