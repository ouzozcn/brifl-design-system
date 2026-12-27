import {
  CopyIcon,
  DotsThreeIcon,
  EyeIcon,
  PencilSimpleIcon,
  ShareNetworkIcon,
  TrashIcon,
  UserIcon,
} from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn, screen, userEvent, waitFor } from "storybook/test";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuGroupLabel,
  DropdownMenuItem,
  DropdownMenuLinkItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from ".";
import { IconButton } from "../button";

const meta = {
  title: "Components/Dropdown Menu",
  component: DropdownMenu,
  subcomponents: {
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLinkItem,
    DropdownMenuCheckboxItem,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuGroup,
    DropdownMenuGroupLabel,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
  },
  parameters: { docs: { story: { inline: false, height: "380px" } } },
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

const fields = ["User Experience Design", "User Interface Design", "Product Design", "Industrial Design"];
const onSelect = fn();

const items = fields.map((field) => (
  <DropdownMenuItem key={field} onClick={() => onSelect(field)}>
    {field}
  </DropdownMenuItem>
));

export const Primary: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger className="w-60">Select an option</DropdownMenuTrigger>
      <DropdownMenuContent>{items}</DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas }) => {
    onSelect.mockClear();
    const trigger = canvas.getByRole("button", { name: "Select an option" });
    await expect(trigger.offsetHeight).toBe(40);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    const menu = await screen.findByRole("menu");
    await waitFor(() => expect(menu).toBeVisible());
    await waitFor(() => expect(screen.getAllByRole("menuitem")[0]).toHaveFocus());
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(onSelect).toHaveBeenCalledExactlyOnceWith("User Interface Design");
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const Secondary: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger variant="secondary" className="w-60">
        Select an option
      </DropdownMenuTrigger>
      <DropdownMenuContent>{items}</DropdownMenuContent>
    </DropdownMenu>
  ),
};

/** Keeps one option chosen. The trigger shows it, cut short when it does not fit. */
export const WithSelection: Story = {
  render: function WithSelection() {
    const [field, setField] = useState("");
    return (
      <DropdownMenu>
        <DropdownMenuTrigger className="w-57.5" placeholder="Select an option">
          {field}
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuRadioGroup value={field} onValueChange={setField} aria-label="Field of design">
            {fields.map((name) => (
              <DropdownMenuRadioItem key={name} value={name}>
                {name}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Select an option" }));
    await userEvent.click(await screen.findByRole("menuitemradio", { name: "User Experience Design" }));
    const trigger = await canvas.findByRole("button", { name: "User Experience Design" });
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
    await userEvent.click(trigger);
    await expect(await screen.findByRole("menuitemradio", { name: "User Experience Design" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
  },
};

const people = [
  "Alexis Hessel",
  "Erik Beahan",
  "Antonia Keeling",
  "Joan Bergnaum",
  "Terrence Boehm",
  "Kari Kuvalis",
  "Elif Demir",
  "Mert Kaya",
];

/** A height such as `max-h-63` keeps a long list short, with a scroll bar. */
export const WithRadioButtons: Story = {
  render: function WithRadioButtons() {
    const [person, setPerson] = useState("Erik Beahan");
    return (
      <DropdownMenu>
        <DropdownMenuTrigger className="w-57.5" startIcon={<UserIcon />} placeholder="Select user">
          {person}
        </DropdownMenuTrigger>
        <DropdownMenuContent className="max-h-63">
          <DropdownMenuRadioGroup
            indicator="radio"
            value={person}
            onValueChange={setPerson}
            aria-label="User"
          >
            {people.map((name) => (
              <DropdownMenuRadioItem key={name} value={name}>
                {name}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Erik Beahan" }));
    const menu = await screen.findByRole("menu");
    await expect(menu.offsetHeight).toBe(252);
    await expect(menu.scrollHeight).toBeGreaterThan(menu.clientHeight);
  },
};

/** The dashboard's brief menu. Pass any button through `render`. */
export const Actions: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <IconButton variant="text" aria-label="More actions">
            <DotsThreeIcon />
          </IconButton>
        }
      />
      <DropdownMenuContent>
        <DropdownMenuLinkItem href="#view">
          <EyeIcon />
          View
        </DropdownMenuLinkItem>
        <DropdownMenuItem>
          <PencilSimpleIcon />
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <CopyIcon />
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <ShareNetworkIcon />
            Share
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Copy link</DropdownMenuItem>
            <DropdownMenuItem>Send by e-mail</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={() => onSelect("delete")}>
          <TrashIcon />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas }) => {
    onSelect.mockClear();
    await userEvent.click(canvas.getByRole("button", { name: "More actions" }));
    await expect(await screen.findByRole("menuitem", { name: "View" })).toHaveAttribute("href", "#view");
    // The submenu opens and closes with the arrow keys.
    const share = screen.getByRole("menuitem", { name: "Share" });
    share.focus();
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(screen.getByRole("menuitem", { name: "Copy link" })).toHaveFocus());
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => expect(share).toHaveFocus());
    await userEvent.click(screen.getByRole("menuitem", { name: "Delete" }));
    await expect(onSelect).toHaveBeenCalledExactlyOnceWith("delete");
    // The accessibility check runs next, so let the closing animation end first.
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  },
};

export const Checkboxes: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger>Columns</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuGroupLabel>Visible columns</DropdownMenuGroupLabel>
          <DropdownMenuCheckboxItem defaultChecked>Responses</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Owner</DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Columns" }));
    const owner = await screen.findByRole("menuitemcheckbox", { name: "Owner" });
    await userEvent.click(owner);
    await expect(owner).toHaveAttribute("aria-checked", "true");
    await waitFor(() => expect(screen.getByRole("group", { name: "Visible columns" })).toBeVisible());
  },
};
