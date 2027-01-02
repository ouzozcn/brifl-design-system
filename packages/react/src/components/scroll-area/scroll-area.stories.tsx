import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor } from "storybook/test";

import { ScrollArea } from ".";

const meta = {
  title: "Components/Scroll Area",
  component: ScrollArea,
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

const terms = Array.from({ length: 20 }, (_, index) => (
  <p key={index}>{index + 1}. Briefs belong to the people who write them, and to everyone they share them with.</p>
));
const getScrollbars = (root: Element) => [...root.querySelectorAll<HTMLElement>("[data-slot=scroll-area-scrollbar]")];

/** New in code: Figma has no Scroll Area page. */
export const Default: Story = {
  args: {
    "aria-label": "Terms",
    className: "h-60 w-80 rounded-lg border border-border text-sm",
    children: <div className="flex flex-col gap-3 p-4">{terms}</div>,
  },
  play: async ({ canvas, canvasElement }) => {
    const area = canvas.getByRole("region", { name: "Terms" });
    await expect(area.scrollHeight).toBeGreaterThan(area.clientHeight);
    // Text wraps instead of scrolling sideways.
    await expect(area.scrollWidth).toBe(area.clientWidth);
    await waitFor(() => expect(getScrollbars(canvasElement)).toHaveLength(1));
    await userEvent.tab();
    await expect(area).toHaveFocus();
    area.scrollTop = 100;
    await waitFor(() =>
      expect(canvasElement.querySelector("[data-slot=scroll-area-thumb]")!.getBoundingClientRect().top).toBeGreaterThan(
        getScrollbars(canvasElement)[0]!.getBoundingClientRect().top + 4,
      ),
    );
  },
};

/** With `max-h-60`, a short text takes only the room it needs and has no scrollbar. */
export const ShortText: Story = {
  args: { "aria-label": "Terms", className: "max-h-60 w-80 text-sm", children: <p>Only one line.</p> },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole("region").getBoundingClientRect().height).toBeLessThan(40);
    await expect(getScrollbars(canvasElement)).toHaveLength(0);
  },
};

export const MaximumHeight: Story = {
  args: { "aria-label": "Terms", className: "max-h-60 w-80 text-sm", children: terms },
  play: async ({ canvas }) => {
    const area = canvas.getByRole("region");
    await expect(area.clientHeight).toBe(240);
    await expect(area.scrollHeight).toBeGreaterThan(240);
  },
};

export const Both: Story = {
  args: {
    "aria-label": "Plan",
    orientation: "both",
    className: "h-60 w-80 text-sm",
    children: <div className="w-200 p-4">{terms}</div>,
  },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(getScrollbars(canvasElement)).toHaveLength(2));
  },
};
