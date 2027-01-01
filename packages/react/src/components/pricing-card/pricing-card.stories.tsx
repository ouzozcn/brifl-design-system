import { CheckIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PricingCard } from ".";
import { Button } from "../button";
import { Tag } from "../tag";

const meta = {
  title: "Blocks/Pricing Card",
  component: PricingCard,
  args: {
    name: "Basic",
    description: "For mid-size teams",
    price: "$20",
    period: "per month",
    action: <Button variant="secondary">Upgrade to Basic</Button>,
    featuresTitle: (
      <>
        Everything in <strong>Free</strong>, plus:
      </>
    ),
    features: ["Up to 10 editors", "20 integrations", "1,000 responses a month"],
    className: "max-w-85",
  },
} satisfies Meta<typeof PricingCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("group", { name: "Basic" })).toBeVisible();
    await expect(canvas.getByRole("heading", { level: 3, name: "Basic" })).toBeVisible();
    await expect(canvas.getByRole("list", { name: "Everything in Free, plus:" })).toBeVisible();
  },
};

/** The prices and buttons line up, also when a plan has no period. */
export const Plans: Story = {
  render: (args) => (
    <div className="grid w-250 grid-cols-3 gap-6">
      <PricingCard
        name="Free"
        description="For freelancers"
        price="Free"
        action={
          <span className="flex items-center gap-2">
            <CheckIcon aria-hidden className="size-5" />
            Current plan
          </span>
        }
        features={["Up to 3 editors", "3 integrations"]}
      />
      <PricingCard {...args} className="" />
      <PricingCard
        {...args}
        className=""
        name="Pro"
        badge={<Tag color="brand">Most popular</Tag>}
        price="$50"
        action={<Button>Upgrade to Pro</Button>}
      />
    </div>
  ),
  play: async ({ canvas }) => {
    const [basic, pro] = ["Upgrade to Basic", "Upgrade to Pro"].map((name) => canvas.getByRole("button", { name }));
    await expect(basic!.getBoundingClientRect().top).toBe(pro!.getBoundingClientRect().top);
    const prices = ["Free", "Basic", "Pro"].map((name) =>
      canvas.getByRole("group", { name }).querySelector("[data-slot=pricing-card-price]")!.getBoundingClientRect(),
    );
    await expect(new Set(prices.map(({ top, height }) => `${top} ${height}`)).size).toBe(1);
  },
};
