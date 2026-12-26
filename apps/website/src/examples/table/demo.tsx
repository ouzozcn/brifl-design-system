import {
  Avatar,
  createDataTableColumns,
  DataTable,
  DataTablePagination,
  Tag,
  useDataTable,
} from "@brifl/react";

interface Person {
  name: string;
  email: string;
  title: string;
  permission: "Owner" | "Contributor" | "Viewer";
}

const people: Person[] = [
  { name: "Clara Schmidt", email: "clara@example.com", title: "Product Designer", permission: "Owner" },
  { name: "Franz Ulke", email: "franz@example.com", title: "Content Writer", permission: "Viewer" },
  { name: "Wade Warren", email: "wade@example.com", title: "UI Designer", permission: "Viewer" },
  { name: "Helmut Kohl", email: "helmut@example.com", title: "Developer Lead", permission: "Contributor" },
  { name: "Anne Becker", email: "anne@example.com", title: "UX Writer", permission: "Viewer" },
  { name: "Elif Demir", email: "elif@example.com", title: "Researcher", permission: "Contributor" },
  { name: "Mert Kaya", email: "mert@example.com", title: "UX Designer", permission: "Viewer" },
];

const colors = { Owner: "orange", Contributor: "brand", Viewer: "gray" } as const;

const column = createDataTableColumns<Person>();
const columns = column.columns([
  column.accessor("name", {
    header: "Full Name",
    cell: ({ getValue }) => (
      <span className="flex items-center gap-2 text-base whitespace-nowrap">
        <Avatar aria-hidden name={getValue()} />
        {getValue()}
      </span>
    ),
  }),
  column.accessor("title", { header: "Title" }),
  column.accessor("permission", {
    header: "Permission",
    cell: ({ getValue }) => <Tag color={colors[getValue()]}>{getValue()}</Tag>,
  }),
]);

export default function TableDemo() {
  const table = useDataTable({
    columns,
    data: people,
    initialState: { pagination: { pageIndex: 0, pageSize: 4 } },
  });
  return (
    <div className="flex w-full flex-col gap-4">
      <DataTable table={table} selectable getRowLabel={(person) => person.name} aria-label="Team" />
      <DataTablePagination table={table} />
    </div>
  );
}
