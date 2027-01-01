import { AsteriskIcon, HeartIcon, PackageIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { TemplateCard } from ".";
import { Button } from "../button";

const meta = {
  title: "Blocks/Template Card",
  component: TemplateCard,
  args: {
    name: "Package design brief",
    description: "For pouches, boxes and everything else that holds a product.",
    icon: <PackageIcon />,
    iconClassName: "bg-brifl-secondary-10 text-brifl-ink",
    detail: (
      <>
        <HeartIcon aria-hidden /> 242 likes
      </>
    ),
    actions: (
      <>
        <Button size="sm">Use template</Button>
        <Button size="sm" variant="secondary">
          Preview
        </Button>
      </>
    ),
    className: "max-w-70",
  },
} satisfies Meta<typeof TemplateCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { headingLevel: 2 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2, name: "Package design brief" })).toBeVisible();
  },
};

export const OnlyName: Story = {
  args: { icon: undefined, description: undefined, detail: undefined, actions: undefined },
};

/** The buttons line up, also when one card has less text. */
export const Grid: Story = {
  render: (args) => (
    <div className="grid w-150 grid-cols-2 gap-4">
      <TemplateCard {...args} className="" />
      <TemplateCard
        name="UX audit brief"
        icon={<AsteriskIcon />}
        iconClassName="bg-brifl-secondary-5 text-brifl-ink"
        actions={<Button size="sm">Use this one</Button>}
      />
    </div>
  ),
  play: async ({ canvas }) => {
    const [first, second] = ["Use template", "Use this one"].map((name) => canvas.getByRole("button", { name }));
    await expect(first!.getBoundingClientRect().top).toBe(second!.getBoundingClientRect().top);
  },
};
