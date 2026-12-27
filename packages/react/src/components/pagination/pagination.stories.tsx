import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, userEvent, waitFor } from "storybook/test";

import { Pagination, PaginationJumper, PaginationPageSize } from ".";

const meta = {
  title: "Components/Pagination",
  component: Pagination,
  subcomponents: { PaginationPageSize, PaginationJumper },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj;

const onPageChange = fn();

export const Default: Story = {
  render: () => <Pagination count={5} onPageChange={onPageChange} />,
  play: async ({ canvas }) => {
    onPageChange.mockClear();
    const next = canvas.getByRole("button", { name: "Next page" });
    await expect(canvas.getByRole("button", { name: "Page 1" }).getBoundingClientRect().height).toBe(32);
    await userEvent.click(canvas.getByRole("button", { name: "Previous page" }));
    await expect(onPageChange).not.toHaveBeenCalled();
    await userEvent.click(next);
    await expect(onPageChange).toHaveBeenLastCalledWith(2);
    await expect(canvas.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
    await userEvent.click(canvas.getByRole("button", { name: "Page 5" }));
    await expect(next).toHaveAttribute("aria-disabled", "true");
  },
};

export const ManyPages: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Pagination aria-label="Start" count={10} />
      <Pagination aria-label="Middle" count={10} defaultPage={5} />
      <Pagination aria-label="End" count={10} defaultPage={10} />
    </div>
  ),
  play: async ({ canvas }) => {
    const [start, middle, end] = canvas.getAllByRole("list");
    await expect(start).toHaveTextContent("1234510");
    await expect(middle).toHaveTextContent("145610");
    await expect(end).toHaveTextContent("1678910");
  },
};

const onSizeChange = fn();

export const WithPageSize: Story = {
  render: () => (
    <Pagination count={5}>
      <PaginationPageSize defaultValue={20} onValueChange={onSizeChange} />
    </Pagination>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Rows per page" }));
    await userEvent.click(await screen.findByRole("option", { name: "50 / page" }));
    await expect(onSizeChange).toHaveBeenLastCalledWith(50);
    // The accessibility check runs next, so let the closing animation end first.
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
  },
};

export const WithJumper: Story = {
  render: () => (
    <Pagination count={5}>
      <PaginationJumper />
    </Pagination>
  ),
  play: async ({ canvas }) => {
    const field = canvas.getByRole("textbox", { name: "Go to page" });
    await userEvent.type(field, "4{Enter}");
    await expect(canvas.getByRole("button", { name: "Page 4" })).toHaveAttribute("aria-current", "page");
    await userEvent.type(field, "9");
    await userEvent.click(canvas.getByRole("button", { name: "Go" }));
    await expect(canvas.getByRole("button", { name: "Page 5" })).toHaveAttribute("aria-current", "page");
  },
};

export const Links: Story = {
  render: () => <Pagination count={5} defaultPage={2} getHref={(page) => `#page-${page}`} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Next page" })).toHaveAttribute("href", "#page-3");
  },
};

export const Disabled: Story = { render: () => <Pagination count={5} disabled /> };
