import {
  Avatar,
  Button,
  createDataTableColumns,
  DataTable,
  DataTablePagination,
  DataTableSearch,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  IconButton,
  Tag,
  useDataTable,
} from "@brifl/react";
import { DotsThreeIcon, FunnelIcon } from "@phosphor-icons/react";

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

const permissions = ["Owner", "Contributor", "Viewer"] as const;
const colors = { Owner: "orange", Contributor: "brand", Viewer: "gray" } as const;

const column = createDataTableColumns<Person>();
const columns = column.columns([
  column.accessor("name", {
    header: "Full Name",
    // This column always shows.
    enableHiding: false,
    cell: ({ getValue }) => (
      <span className="flex items-center gap-2 text-base whitespace-nowrap">
        <Avatar aria-hidden name={getValue()} />
        {getValue()}
      </span>
    ),
  }),
  column.accessor("email", { header: "Email Address" }),
  column.accessor("title", { header: "Title" }),
  column.accessor("permission", {
    header: "Permission",
    filterFn: "oneOf",
    cell: ({ getValue }) => <Tag color={colors[getValue()]}>{getValue()}</Tag>,
  }),
]);

function getActions(person: Person) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <IconButton size="sm" variant="text" aria-label={`Actions for ${person.name}`} className="text-foreground">
            <DotsThreeIcon weight="bold" className="size-5!" />
          </IconButton>
        }
      />
      <DropdownMenuContent align="end">
        <DropdownMenuItem>Edit</DropdownMenuItem>
        <DropdownMenuItem>Remove</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function UserTable() {
  const table = useDataTable({
    columns,
    data: people,
    initialState: {
      pagination: { pageIndex: 0, pageSize: 5 },
      columnFilters: [{ id: "permission", value: ["Contributor", "Viewer"] }],
    },
  });
  const permission = table.getColumn("permission")!;
  const chosen = (permission.getFilterValue() as string[] | undefined) ?? [];
  const toggle = (name: string) =>
    permission.setFilterValue(chosen.includes(name) ? chosen.filter((other) => other !== name) : [...chosen, name]);

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap gap-4">
        <DataTableSearch table={table} placeholder="Search users" className="min-w-50 flex-1" />
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="secondary" startIcon={<FunnelIcon />}>
                Filter
              </Button>
            }
          />
          <DropdownMenuContent>
            {permissions.map((name) => (
              <DropdownMenuCheckboxItem key={name} checked={chosen.includes(name)} onCheckedChange={() => toggle(name)}>
                {name}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      {chosen.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {chosen.map((name) => (
            <Tag key={name} onRemove={() => toggle(name)}>
              {name}
            </Tag>
          ))}
          <Button size="sm" variant="text" onClick={() => permission.setFilterValue([])}>
            Remove all
          </Button>
        </div>
      )}
      <DataTable
        table={table}
        aria-label="Users"
        selectable
        columnSettings
        getRowLabel={(person) => person.name}
        emptyMessage="Nobody matches"
        rowActions={getActions}
      />
      <DataTablePagination table={table} pageSizes={[5, 10, 20]} />
    </div>
  );
}
