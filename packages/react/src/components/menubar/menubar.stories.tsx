import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor } from "storybook/test";

import { Menubar, MenubarTrigger } from ".";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "../dropdown-menu";

const meta = {
  title: "Components/Menubar",
  component: Menubar,
  subcomponents: { MenubarTrigger },
} satisfies Meta<typeof Menubar>;

export default meta;
type Story = StoryObj;

const menus = { File: ["New brief", "Export"], Edit: ["Undo", "Redo"], View: ["Zoom in", "Zoom out"] };

export const Default: Story = {
  render: () => (
    <Menubar aria-label="Brief">
      {Object.entries(menus).map(([name, actions]) => (
        <DropdownMenu key={name} disabled={name === "View"}>
          <MenubarTrigger>{name}</MenubarTrigger>
          <DropdownMenuContent>
            {actions.map((action) => (
              <DropdownMenuItem key={action}>{action}</DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </Menubar>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("menubar", { name: "Brief" }).getBoundingClientRect().height).toBe(40);
    await userEvent.click(canvas.getByRole("menuitem", { name: "File" }));
    const item = await screen.findByRole("menuitem", { name: "New brief" });
    await waitFor(() => expect(item).toBeVisible());
    // The arrow keys go on to the next menu of the bar.
    await userEvent.keyboard("{ArrowDown}{ArrowRight}");
    await expect(await screen.findByRole("menuitem", { name: "Undo" })).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByRole("menuitem", { name: "New brief" })).not.toBeInTheDocument());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  },
};
