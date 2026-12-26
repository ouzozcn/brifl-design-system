import { createDataTableColumns, DataTable, useDataTable } from "@brifl/react";

const people = [{ name: "Clara Schmidt", title: "Product Designer" }];

const column = createDataTableColumns<(typeof people)[number]>();
const columns = column.columns([
  column.accessor("name", { header: "Full Name" }),
  column.accessor("title", { header: "Title" }),
]);

export function Team() {
  const table = useDataTable({ columns, data: people });
  return <DataTable table={table} aria-label="Team" />;
}
