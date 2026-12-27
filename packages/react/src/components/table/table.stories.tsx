import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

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

/** A table that is too wide can be reached and scrolled with the keyboard. */
export const Narrow: Story = {
  render: () => (
    <div className="w-60">
      <Table aria-label="People">
        <TableHeader>
          <tr>
            <TableHead>Full Name</TableHead>
            <TableHead>Email Address</TableHead>
          </tr>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="whitespace-nowrap">Clara Schmidt</TableCell>
            <TableCell>clara.schmidt@domain.com</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
  play: async ({ canvas }) => {
    const area = await canvas.findByRole("group", { name: "People" });
    await userEvent.tab();
    await expect(area).toHaveFocus();
  },
};
