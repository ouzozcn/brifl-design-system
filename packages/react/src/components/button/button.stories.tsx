import { ChatDotsIcon, PlusIcon, ShareNetworkIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, waitFor } from "storybook/test";

import { Button, type ButtonSize, IconButton } from ".";

const meta = {
  title: "Components/Button",
  component: Button,
  subcomponents: { IconButton },
  args: { children: "Create Brief", variant: "primary", size: "md", onClick: fn() },
  argTypes: {
    startIcon: { control: false },
    endIcon: { control: false },
    render: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const examples = [
  { variant: "primary", label: "Create Brief", icon: <PlusIcon /> },
  { variant: "secondary", label: "Share Results", icon: <ShareNetworkIcon /> },
  { variant: "text", label: "Comment", icon: <ChatDotsIcon /> },
] as const;

export const Primary: Story = {
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Create Brief" }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Secondary: Story = { args: { variant: "secondary", children: "Share Results" } };

export const Text: Story = { args: { variant: "text", children: "Comment" } };

/** For confirming a risky step. Warning is in Figma's Modal page, destructive is new in code. */
export const Risky: Story = {
  render: () => (
    <div className="flex flex-wrap gap-6">
      <Button variant="warning">Proceed</Button>
      <Button variant="destructive">Delete</Button>
    </div>
  ),
};

export const Small: Story = { args: { size: "sm" } };

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-6">
      {examples.map(({ variant, label, icon }) => (
        <div key={variant} className="flex flex-wrap gap-6">
          <Button variant={variant} startIcon={icon}>
            {label}
          </Button>
          <Button variant={variant} endIcon={icon}>
            {label}
          </Button>
          <Button variant={variant} size="sm" startIcon={icon}>
            {label}
          </Button>
        </div>
      ))}
    </div>
  ),
};

/** Use `IconButton` when there is no visible label. It requires an `aria-label`. */
export const IconOnly: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-6">
      {(["md", "sm"] satisfies ButtonSize[]).flatMap((size) =>
        examples.map(({ variant, label, icon }) => (
          <IconButton key={`${size}-${variant}`} variant={variant} size={size} aria-label={label}>
            {icon}
          </IconButton>
        )),
      )}
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: "Create Brief" });
    await expect(button).toBeDisabled();
    button.click();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

/** New in code: Figma has no loading state. The button keeps its width, name and focus. */
export const Loading: Story = {
  args: { loading: true, type: "submit" },
  render: (args) => (
    <form data-testid="form" onSubmit={(event) => event.preventDefault()}>
      <Button {...args} />
    </form>
  ),
  play: async ({ args, canvas }) => {
    const submitted = fn();
    canvas.getByTestId("form").addEventListener("submit", submitted);
    const button = canvas.getByRole("button", { name: "Create Brief" });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    button.click();
    await expect(args.onClick).not.toHaveBeenCalled();
    await expect(submitted).not.toHaveBeenCalled();
    await expect(button).toHaveAttribute("aria-busy", "true");
    await waitFor(() => expect(document.querySelector("[data-slot=announcer]")).toHaveTextContent("Loading"));
  },
};

/** New in code: Figma has no focus state. Every component will share this ring. */
export const Focused: Story = {
  play: async ({ canvas }) => {
    await userEvent.tab();
    const button = canvas.getByRole("button", { name: "Create Brief" });
    await expect(button).toHaveFocus();
    await expect(getComputedStyle(button).outlineStyle).toBe("solid");
  },
};

/** Pass a link through `render` to navigate instead of running an action. */
export const AsLink: Story = {
  args: {
    children: "Open brifl",
    variant: "secondary",
    nativeButton: false,
    // The button supplies the link's text.
    // oxlint-disable-next-line jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label
    render: <a href="#brifl" />,
    role: "link",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Open brifl" })).toHaveAttribute("href", "#brifl");
  },
};

/** The heights match the text fields: `md` is as high as an Input. */
export const Sizes: Story = {
  tags: ["!autodocs", "!dev"],
  render: () => (
    <div className="flex flex-col items-start gap-4">
      {examples.flatMap(({ variant, label, icon }) =>
        (["lg", "md", "sm"] as const).flatMap((size) => [
          <Button key={`${variant}-${size}`} variant={variant} size={size}>
            {label}
          </Button>,
          <Button key={`${variant}-${size}-icon`} variant={variant} size={size} startIcon={icon}>
            {label}
          </Button>,
        ]),
      )}
    </div>
  ),
  play: async ({ canvas }) => {
    const heights = { lg: 48, md: 40, sm: 32 };
    for (const button of canvas.getAllByRole("button")) {
      const size = button.dataset.size as keyof typeof heights;
      await expect(button.getBoundingClientRect().height).toBe(heights[size]);
    }
  },
};
