import type { Meta, StoryObj } from "@storybook/react-vite";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from ".";

const meta = {
  title: "Components/Table",
  component: Table,
  subcomponents: { TableHeader, TableBody, TableRow, TableHead, TableCell },
  decorators: [
    (Story) => (
      <div className="w-200 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Table>
      <TableHeader>
        <tr>
          <TableHead>Full Name</TableHead>
          <TableHead>Title</TableHead>
        </tr>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Clara Schmidt</TableCell>
          <TableCell>Product Designer</TableCell>
        </TableRow>
        <TableRow selected>
          <TableCell>Helmut Kohl</TableCell>
          <TableCell>Developer Lead</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};
