import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor } from "storybook/test";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from ".";

const meta = {
  title: "Components/Navigation Menu",
  component: NavigationMenu,
  subcomponents: { NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink },
  decorators: [
    (Story) => (
      <div className="h-80 w-140">
        <Story />
      </div>
    ),
  ],
  // Base UI puts invisible elements around an open panel, which pass the focus on at once.
  parameters: { a11y: { context: { exclude: ["[data-base-ui-focus-guard]"] } } },
} satisfies Meta<typeof NavigationMenu>;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <NavigationMenu aria-label="Main">
      <NavigationMenuItem>
        <NavigationMenuTrigger>Services</NavigationMenuTrigger>
        <NavigationMenuContent className="w-110 grid-cols-2">
          <NavigationMenuLink href="#branding" description="Logos, colors and a voice">
            Branding
          </NavigationMenuLink>
          <NavigationMenuLink href="#websites" description="From one page to a shop">
            Websites
          </NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuTrigger>Company</NavigationMenuTrigger>
        <NavigationMenuContent>
          <NavigationMenuLink href="#team">Team</NavigationMenuLink>
          <NavigationMenuLink href="#jobs">Jobs</NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink href="#pricing" active>
          Pricing
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenu>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("navigation", { name: "Main" })).toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: "Pricing" })).toHaveAttribute("aria-current", "page");
    await userEvent.click(canvas.getByRole("button", { name: "Services" }));
    const link = await screen.findByRole("link", { name: /Branding/ });
    await waitFor(() => expect(link).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("link", { name: /Branding/ })).not.toBeInTheDocument());
    await userEvent.click(canvas.getByRole("button", { name: "Company" }));
    const team = await screen.findByRole("link", { name: "Team" });
    await waitFor(() => expect(team).toBeVisible());
    // The accessibility check runs next, so let the panel finish opening first.
    await waitFor(() => expect(document.getAnimations()).toHaveLength(0));
  },
};
