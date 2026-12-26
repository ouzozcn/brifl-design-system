import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { Avatar, type AvatarColor, AvatarGroup, type AvatarSize } from ".";

const photo =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><rect width="56" height="56" fill="#303952"/><circle cx="28" cy="22" r="10" fill="#f8c291"/><circle cx="28" cy="56" r="20" fill="#ef5777"/></svg>',
  );

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  subcomponents: { AvatarGroup },
  args: { name: "Clara Schmidt", color: "amber" },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

const sizes: [AvatarSize, AvatarColor, string][] = [
  ["sm", "aqua", "Franz Abbott"],
  ["md", "amber", "Clara Schmidt"],
  ["lg", "violet", "Ulrich"],
];

export const Initials: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "Clara Schmidt" })).toHaveTextContent("CS");
  },
};

export const WithoutName: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      {sizes.map(([size, color]) => (
        <Avatar key={size} size={size} color={color} />
      ))}
    </div>
  ),
};

export const WithImage: Story = {
  args: { src: photo },
  play: async ({ canvas, canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector("img")).toBeVisible());
    await expect(canvas.getByRole("img", { name: "Clara Schmidt" })).toBeVisible();
  },
};

/** The initials show when the image does not load. */
export const BrokenImage: Story = {
  args: { src: "data:image/png;base64,broken" },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("CS")).toBeVisible();
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      {sizes.map(([size, color, name]) => (
        <Avatar key={size} size={size} color={color} name={name} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const widths = canvas.getAllByRole("img").map((avatar) => avatar.getBoundingClientRect().width);
    await expect(widths).toEqual([24, 40, 56]);
  },
};

/** Beside a visible name the avatar is decoration, so hide it from screen readers. */
export const NextToName: Story = {
  render: () => (
    <div className="flex flex-col gap-6 font-brifl">
      {sizes.map(([size, color, name]) => (
        <div key={size} className="flex items-center gap-2">
          <Avatar size={size} color={color} name={name} aria-hidden />
          <span className={{ sm: "text-xs", md: "text-base", lg: "text-heading-4" }[size]}>{name}</span>
        </div>
      ))}
    </div>
  ),
};

export const Status: Story = {
  render: () => (
    <div className="flex gap-6">
      <Avatar size="lg" color="violet" name="Ulrich" status="notification" />
      <Avatar size="lg" color="rose" name="Clara Schmidt" status="online" />
      <Avatar color="amber" name="Clara Schmidt" status="online" />
      <Avatar size="sm" color="aqua" name="Franz Abbott" status="notification" />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "Ulrich, new notification" })).toBeVisible();
  },
};

const people = ["Yasmin Quinn", "Ali", "Bo Nilsson", "Petra Olsen", "Clara Schmidt", "Erik", "Franz Abbott"];

export const Group: Story = {
  render: () => (
    <AvatarGroup aria-label="Editors" max={4}>
      {people.map((name) => (
        <Avatar key={name} name={name} />
      ))}
    </AvatarGroup>
  ),
  play: async ({ canvas }) => {
    // Five 40 px circles that overlap by 12 px, as in Figma.
    await expect(canvas.getByText("+3")).toBeVisible();
    const group = canvas.getByRole("group", { name: "Editors" });
    await expect(group.getBoundingClientRect().width).toBe(152);
  },
};

/** Without a `color`, each name gets its own color, and it is always the same one. */
export const Colors: Story = {
  render: () => (
    <div className="flex max-w-md flex-wrap gap-4">
      {(
        ["teal", "indigo", "peach", "lime", "rose", "aqua", "navy", "violet", "coral", "amber", "ice", "lemon"] as const
      ).map((color) => (
        <Avatar key={color} color={color} name="Clara Schmidt" />
      ))}
    </div>
  ),
};
