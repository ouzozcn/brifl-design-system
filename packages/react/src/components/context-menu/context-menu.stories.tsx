import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fireEvent, fn, screen, userEvent, waitFor } from "storybook/test";

import { ContextMenu, ContextMenuContent, ContextMenuTrigger } from ".";
import { DropdownMenuItem, DropdownMenuSeparator } from "../dropdown-menu";

const meta = {
  title: "Components/Context Menu",
  component: ContextMenu,
  subcomponents: { ContextMenuTrigger, ContextMenuContent },
} satisfies Meta<typeof ContextMenu>;

export default meta;
type Story = StoryObj;

const onRename = fn();

export const Default: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-40 w-80 items-center justify-center rounded-xl border border-dashed border-input text-sm">
        Right click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <DropdownMenuItem onClick={onRename}>Rename</DropdownMenuItem>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvas }) => {
    onRename.mockClear();
    const area = canvas.getByText("Right click here");
    const box = area.getBoundingClientRect();
    fireEvent.contextMenu(area, { clientX: box.left + 40, clientY: box.top + 30, button: 2 });
    const menu = await screen.findByRole("menu");
    await waitFor(() => expect(menu).toBeVisible());
    // It opens at the pointer and not at the edge of the area.
    await waitFor(() => expect(Math.abs(menu.getBoundingClientRect().left - box.left - 40)).toBeLessThan(10));
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(onRename).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  },
};
