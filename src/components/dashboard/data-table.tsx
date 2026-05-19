"use client";

import { Download, Filter, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, Td, Th } from "@/components/ui/table";

export function DataTable({
  title,
  rows,
}: {
  title: string;
  rows: Record<string, string>[];
}) {
  const [query, setQuery] = useState("");
  const columns = Object.keys(rows[0] ?? {});
  const filtered = useMemo(
    () =>
      rows.filter((row) =>
        Object.values(row).join(" ").toLowerCase().includes(query.toLowerCase()),
      ),
    [rows, query],
  );

  function exportCsv() {
    const csv = [
      columns.join(","),
      ...filtered.map((row) => columns.map((column) => `"${row[column] ?? ""}"`).join(",")),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.toLowerCase().replace(/\s+/g, "-")}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Card className="p-5">
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h3 className="font-serif text-2xl font-semibold">{title}</h3>
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search..." value={query} onChange={(event) => setQuery(event.target.value)} />
          </div>
          <Button type="button" variant="outline">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button type="button" variant="outline" onClick={exportCsv}>
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>
      <Table>
        <thead>
          <tr>
            {columns.map((column) => (
              <Th key={column}>{column}</Th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.map((row, index) => (
            <tr key={`${row[columns[0]]}-${index}`}>
              {columns.map((column) => (
                <Td key={column}>{row[column]}</Td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
    </Card>
  );
}
