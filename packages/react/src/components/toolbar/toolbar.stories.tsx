import { ArrowClockwiseIcon, ArrowCounterClockwiseIcon, TextBIcon, TextItalicIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor } from "storybook/test";

import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
  ToolbarToggle,
} from ".";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../dropdown-menu";
import { ToggleGroup } from "../toggle-group";

const meta = {
  title: "Components/Toolbar",
  component: Toolbar,
  subcomponents: { ToolbarButton, ToolbarToggle, ToolbarGroup, ToolbarLink, ToolbarInput, ToolbarSeparator },
} satisfies Meta<typeof Toolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** New in code: Figma has no Toolbar page. */
export const Default: Story = {
  render: () => (
    <Toolbar aria-label="Editor">
      <ToolbarGroup aria-label="Steps">
        <ToolbarButton aria-label="Undo">
          <ArrowCounterClockwiseIcon />
        </ToolbarButton>
        <ToolbarButton aria-label="Redo" disabled>
          <ArrowClockwiseIcon />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup aria-label="Text style">
        <ToolbarToggle aria-label="Bold" defaultPressed>
          <TextBIcon />
        </ToolbarToggle>
        <ToolbarToggle aria-label="Italic">
          <TextItalicIcon />
        </ToolbarToggle>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarLink href="#help">Help</ToolbarLink>
    </Toolbar>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("toolbar", { name: "Editor" }).getBoundingClientRect().height).toBe(40);
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Undo" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    const bold = canvas.getByRole("button", { name: "Bold" });
    await expect(bold).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(bold).toHaveAttribute("aria-pressed", "false");
    // The bar is one stop for the Tab key.
    await userEvent.tab();
    await expect(canvas.getByRole("toolbar")).not.toContainElement(document.activeElement as HTMLElement);
  },
};

export const WithOtherControls: Story = {
  render: () => (
    <Toolbar aria-label="Editor">
      <DropdownMenu>
        <DropdownMenuTrigger render={<ToolbarButton>Insert</ToolbarButton>} />
        <DropdownMenuContent>
          <DropdownMenuItem>Picture</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ToolbarSeparator />
      <ToggleGroup aria-label="Alignment" defaultValue={["left"]}>
        <ToolbarToggle value="left">Left</ToolbarToggle>
        <ToolbarToggle value="center">Center</ToolbarToggle>
      </ToggleGroup>
      <ToolbarSeparator />
      <ToolbarInput aria-label="Search" placeholder="Search" />
    </Toolbar>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Center" }));
    await expect(canvas.getByRole("button", { name: "Left" })).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("textbox", { name: "Search" })).toHaveFocus();
    await userEvent.click(canvas.getByRole("button", { name: "Insert" }));
    const item = await screen.findByRole("menuitem", { name: "Picture" });
    await waitFor(() => expect(item).toBeVisible());
  },
};

export const Vertical: Story = {
  render: () => (
    <Toolbar orientation="vertical" aria-label="Editor">
      <ToolbarGroup aria-label="Steps">
        <ToolbarButton aria-label="Undo">
          <ArrowCounterClockwiseIcon />
        </ToolbarButton>
        <ToolbarButton aria-label="Redo" disabled>
          <ArrowClockwiseIcon />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup aria-label="Text style">
        <ToolbarToggle aria-label="Bold" defaultPressed>
          <TextBIcon />
        </ToolbarToggle>
        <ToolbarToggle aria-label="Italic">
          <TextItalicIcon />
        </ToolbarToggle>
      </ToolbarGroup>
    </Toolbar>
  ),
};
