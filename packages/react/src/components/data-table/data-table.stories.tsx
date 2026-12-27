import { DotsThreeIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";

import {
  ColumnList,
  type ColumnOption,
  createDataTableColumns,
  DataTable,
  DataTablePagination,
  DataTableSearch,
  useDataTable,
} from ".";
import { Avatar } from "../avatar";
import { IconButton } from "../button";
import { Tag, type TagColor } from "../tag";

const meta = {
  title: "Components/Data Table",
  component: DataTable,
  subcomponents: { DataTableSearch, DataTablePagination, ColumnList },
  decorators: [
    (Story) => (
      <div className="w-250 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj;

interface Person {
  id: string;
  name: string;
  email: string;
  title: string;
  permission: "Owner" | "Contributor" | "Viewer";
}

const people: Person[] = [
  { id: "1", name: "Clara Schmidt", email: "clara.schmidt@domain.com", title: "Product Designer", permission: "Owner" },
  { id: "2", name: "Franz Ulke", email: "franz.u@domain.com", title: "Content Writer", permission: "Viewer" },
  { id: "3", name: "Wade Warren", email: "wade@domain.com", title: "UI Designer", permission: "Viewer" },
  { id: "4", name: "Helmut Kohl", email: "kohl.h@domain.com", title: "Developer Lead", permission: "Contributor" },
  { id: "5", name: "Anne Becker", email: "annebek@domain.com", title: "UX Writer", permission: "Viewer" },
  { id: "6", name: "Elif Demir", email: "elif@domain.com", title: "Researcher", permission: "Contributor" },
  { id: "7", name: "Mert Kaya", email: "mert@domain.com", title: "UX Designer", permission: "Viewer" },
];

const colors: Record<Person["permission"], TagColor> = { Owner: "orange", Contributor: "brand", Viewer: "gray" };

const helper = createDataTableColumns<Person>();
const columns = helper.columns([
  helper.accessor("name", {
    header: "Full Name",
    enableHiding: false,
    cell: ({ getValue }) => (
      <span className="flex items-center gap-2 whitespace-nowrap">
        <Avatar aria-hidden name={getValue()} />
        {getValue()}
      </span>
    ),
  }),
  helper.accessor("email", { header: "Email Address" }),
  helper.accessor("title", { header: "Title" }),
  helper.accessor("permission", {
    header: "Permission",
    filterFn: "oneOf",
    cell: ({ getValue }) => <Tag color={colors[getValue()]}>{getValue()}</Tag>,
  }),
]);

const rowActions = (person: Person) => (
  <IconButton size="sm" variant="text" aria-label={`Actions for ${person.name}`} className="text-foreground">
    <DotsThreeIcon weight="bold" className="size-5!" />
  </IconButton>
);

export const Default: Story = {
  render: function Default() {
    const table = useDataTable({
      columns,
      data: people,
      getRowId: (person) => person.id,
      initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
    });
    return (
      <div className="flex flex-col gap-6">
        <DataTableSearch table={table} placeholder="Search User" />
        <DataTable
          table={table}
          aria-label="Project users"
          selectable
          columnSettings
          getRowLabel={(person) => person.name}
          rowActions={rowActions}
        />
        <DataTablePagination table={table} pageSizes={[5, 10]} />
      </div>
    );
  },
  play: async ({ canvas }) => {
    const names = () => canvas.getAllByRole("row").slice(1).map((row) => within(row).getAllByRole("cell")[1]!.textContent);
    await expect(names()).toHaveLength(5);

    await userEvent.click(canvas.getByRole("button", { name: "Full Name" }));
    await expect(names()[0]).toContain("Anne Becker");
    await expect(canvas.getByRole("columnheader", { name: "Full Name" })).toHaveAttribute("aria-sort", "ascending");
    await userEvent.click(canvas.getByRole("button", { name: "Full Name" }));
    await expect(names()[0]).toContain("Wade Warren");

    const wade = canvas.getByRole("checkbox", { name: "Select Wade Warren" });
    await userEvent.click(wade);
    await expect(wade.closest("tr")).toHaveAttribute("data-selected");
    const all = canvas.getByRole("checkbox", { name: "Select all rows" });
    await expect(all).toHaveAttribute("aria-checked", "mixed");
    await userEvent.click(all);
    await expect(all).toBeChecked();

    await userEvent.click(canvas.getByRole("button", { name: "Page 2" }));
    await expect(names()).toHaveLength(2);
    await userEvent.type(canvas.getByRole("searchbox", { name: "Search User" }), "designer");
    await waitFor(() => expect(names()).toHaveLength(3));
    await waitFor(() => expect(document.querySelector("[data-slot=announcer]")).toHaveTextContent("3 results"));

    await userEvent.click(canvas.getByRole("button", { name: "Columns" }));
    await userEvent.click(await screen.findByRole("switch", { name: "Title" }));
    await expect(canvas.queryByRole("columnheader", { name: "Title" })).not.toBeInTheDocument();
    await expect(screen.getByRole("switch", { name: "Full Name" })).toHaveAttribute("aria-disabled", "true");
    screen.getByRole("button", { name: "Move Permission" }).focus();
    await userEvent.keyboard("{ArrowUp}{ArrowUp}");
    await expect(canvas.getAllByRole("columnheader").map((head) => head.textContent)).toEqual([
      "",
      "Full Name",
      "Permission",
      "Email Address",
      "",
    ]);
    await expect(screen.getByRole("button", { name: "Move Permission" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    // The accessibility check runs next, so let the closing animation end first.
    await waitFor(() => expect(screen.queryByRole("button", { name: "Move Permission" })).not.toBeInTheDocument());
  },
};

export const Filtered: Story = {
  render: function Filtered() {
    const table = useDataTable({
      columns,
      data: people,
      initialState: { columnFilters: [{ id: "permission", value: ["Owner", "Contributor"] }] },
    });
    return <DataTable table={table} aria-label="Project users" />;
  },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("row")).toHaveLength(4);
  },
};

export const NoRows: Story = {
  render: function NoRows() {
    const table = useDataTable<Person>({ columns, data: people, initialState: { globalFilter: "nobody" } });
    return <DataTable table={table} aria-label="Project users" emptyMessage="Nobody has this name" />;
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Nobody has this name")).toBeVisible();
  },
};

const options: ColumnOption[] = [
  { id: "name", label: "Full Name", visible: true },
  { id: "email", label: "Email Address", visible: true, locked: true },
  { id: "title", label: "Title", visible: true },
  { id: "department", label: "Department", visible: false },
];

export const Columns: Story = {
  render: function Columns() {
    const [list, setList] = useState(options);
    return (
      <div className="w-70">
        <ColumnList columns={list} onColumnsChange={setList} lockable />
      </div>
    );
  },
  play: async ({ canvas }) => {
    const labels = () => canvas.getAllByRole("listitem").map((item) => item.textContent);
    const handle = canvas.getByRole("button", { name: "Move Full Name" });
    const target = canvas.getAllByRole("listitem")[3]!.getBoundingClientRect();
    await userEvent.pointer([
      { keys: "[MouseLeft>]", target: handle },
      { target: document.body, coords: { clientX: target.x, clientY: target.y + 20 } },
      { keys: "[/MouseLeft]" },
    ]);
    await expect(labels()).toEqual(["Title", "Email Address", "Department", "Full Name"]);
    // Without dragging.
    await userEvent.click(canvas.getByRole("button", { name: "Move Title down" }));
    await expect(labels()).toEqual(["Department", "Email Address", "Title", "Full Name"]);
    await userEvent.click(canvas.getByRole("button", { name: "Move Title up" }));
    await expect(labels()).toEqual(["Title", "Email Address", "Department", "Full Name"]);
    await expect(canvas.getByRole("button", { name: "Move Title up" })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Select all" }));
    await expect(canvas.getByText("4 selected")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Lock Email Address" }));
    await expect(canvas.getByRole("switch", { name: "Email Address" })).not.toHaveAttribute("aria-disabled");
  },
};
