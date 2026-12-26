import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, userEvent } from "storybook/test";

import { StatusTag, type StatusTagStatus, Tag, type TagColor } from ".";

const meta = {
  title: "Components/Tag",
  component: Tag,
  subcomponents: { StatusTag },
  args: { children: "This is a regular tag" },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AsLink: Story = {
  args: { children: "This is a href tag", href: "#tag" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link")).toHaveAttribute("href", "#tag");
  },
};

export const Removable: Story = {
  render: function Removable() {
    const [tags, setTags] = useState(["Figma", "Tailwind", "React"]);
    return (
      <div className="flex gap-2">
        {tags.map((tag) => (
          <Tag key={tag} onRemove={() => setTags(tags.filter((other) => other !== tag))}>
            {tag}
          </Tag>
        ))}
        <Tag href="#tag" onRemove={() => {}}>
          I am a removable tag
        </Tag>
      </div>
    );
  },
  play: async ({ canvas }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Remove Figma" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.queryByText("Figma")).toBeNull();
  },
};

const colors: [TagColor, string][] = [
  ["gray", "Light Gray Tag"],
  ["orange", "Orange Tag"],
  ["purple", "Purple Tag"],
  ["pink", "Pink Tag"],
  ["yellow", "Yellow Tag"],
  ["brand", "Brand Blue Tag"],
  ["blue", "Blue Tag"],
  ["green", "Green Tag"],
  ["red", "Red Tag"],
];

/** Pink and green have dark text, and blue and red are darker than in Figma, so labels stay readable. */
export const Colors: Story = {
  render: () => (
    <div className="flex max-w-xl flex-wrap gap-4">
      {colors.map(([color, label]) => (
        <Tag key={color} color={color}>
          {label}
        </Tag>
      ))}
    </div>
  ),
};

const statuses: [StatusTagStatus, string][] = [
  ["success", "Success"],
  ["processing", "Processing"],
  ["error", "Error"],
  ["warning", "Warning"],
  ["waiting", "Waiting"],
];

/** The text is a darker shade than in Figma. The border and background keep the original colors. */
export const Status: Story = {
  render: () => (
    <div className="flex gap-4">
      {statuses.map(([status, label]) => (
        <StatusTag key={status} status={status}>
          {label}
        </StatusTag>
      ))}
    </div>
  ),
};

/** The sizes below are taken from the Figma file. */
export const FigmaSizes: Story = {
  tags: ["!autodocs", "!dev"],
  render: () => (
    <div className="flex flex-col items-start gap-2">
      <Tag>This is a regular tag</Tag>
      <Tag onRemove={() => {}}>I am a removable tag</Tag>
      {colors.map(([color, label]) => (
        <Tag key={color} color={color}>
          {label}
        </Tag>
      ))}
      {statuses.map(([status, label]) => (
        <StatusTag key={status} status={status}>
          {label}
        </StatusTag>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const widths = [147, 183, 114, 93, 87, 73, 86, 117, 73, 84, 70, 94, 114, 74, 97, 92];
    const tags = canvasElement.querySelectorAll("[data-slot=tag], [data-slot=status-tag]");
    await expect(tags).toHaveLength(widths.length);
    for (const [index, width] of widths.entries()) {
      const box = tags[index]!.getBoundingClientRect();
      await expect(Math.abs(box.width - width)).toBeLessThanOrEqual(1.5);
      await expect(box.height).toBe(26);
    }
  },
};
