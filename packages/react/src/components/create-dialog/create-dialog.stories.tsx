import { AsteriskIcon, CodeIcon, HeartIcon, PackageIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, userEvent, waitFor, within } from "storybook/test";

import { CreateDialog, type CreateDialogTemplate } from ".";
import { Button } from "../button";

const templates: CreateDialogTemplate[] = [
  {
    id: "package",
    name: "Package design brief",
    description: "For pouches, boxes and everything else that holds a product.",
    icon: <PackageIcon />,
    iconClassName: "bg-brifl-secondary-10 text-brifl-ink",
    detail: (
      <>
        <HeartIcon aria-hidden /> 242 likes
      </>
    ),
    categories: ["Design"],
  },
  {
    id: "audit",
    name: "UX audit brief",
    description: "Find out where people get stuck in an app.",
    icon: <AsteriskIcon />,
    iconClassName: "bg-brifl-secondary-5 text-brifl-ink",
    categories: ["Design", "Development"],
  },
  {
    id: "front-end",
    name: "Front-end brief",
    description: "Agree on browsers, devices and deadlines.",
    icon: <CodeIcon />,
    iconClassName: "bg-brifl-secondary-11 text-brifl-ink",
    categories: ["Development"],
  },
];

const meta = {
  title: "Blocks/Create Dialog",
  component: CreateDialog,
  args: {
    title: "Create a new form",
    trigger: <Button>New form</Button>,
    templates,
    onSelect: fn(),
    onStartBlank: fn(),
    onPreview: fn(),
  },
  parameters: { docs: { story: { inline: false, height: "720px" } } },
} satisfies Meta<typeof CreateDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

async function open(name = "New form") {
  await userEvent.click(screen.getByRole("button", { name }));
  return within(await screen.findByRole("dialog", { name: "Create a new form" }));
}

export const Default: Story = {
  play: async ({ args }) => {
    const dialog = await open();
    await waitFor(() => expect(dialog.getByRole("button", { name: "Start from scratch" })).toHaveFocus());

    await userEvent.click(dialog.getByRole("button", { name: "Preview: UX audit brief" }));
    await expect(args.onPreview).toHaveBeenCalledWith(templates[1]);
    await expect(dialog.getAllByRole("heading", { level: 3 })).toHaveLength(3);
  },
};

export const SearchAndFilter: Story = {
  play: async ({ args }) => {
    let dialog = await open();
    await userEvent.click(dialog.getByRole("button", { name: "Development" }));
    await expect(dialog.getByRole("button", { name: "Development", pressed: true })).toBeInTheDocument();
    await expect(dialog.getAllByRole("heading", { level: 3 })).toHaveLength(2);

    const search = dialog.getByRole("searchbox", { name: "Search templates" });
    await userEvent.type(search, "package");
    await waitFor(() => expect(dialog.getByText("No templates found.")).toBeVisible());
    await userEvent.clear(search);
    await userEvent.type(search, "browsers");
    await waitFor(() => expect(document.querySelector("[data-slot=announcer]")).toHaveTextContent("1 template"));

    await userEvent.click(dialog.getByRole("button", { name: "Use template: Front-end brief" }));
    await expect(args.onSelect).toHaveBeenCalledWith(templates[2]);
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());

    // It starts over the next time.
    dialog = await open();
    await expect(dialog.getAllByRole("heading", { level: 3 })).toHaveLength(3);
  },
};

export const StartFromScratch: Story = {
  play: async ({ args }) => {
    const dialog = await open();
    await userEvent.click(dialog.getByRole("button", { name: "Start from scratch" }));
    await expect(args.onStartBlank).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  },
};
