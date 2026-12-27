import { HouseIcon, PaintBrushIcon, PlanetIcon, SparkleIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor } from "storybook/test";

import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbMenuTrigger, BreadcrumbPage } from ".";
import { DropdownMenu, DropdownMenuContent, DropdownMenuLinkItem } from "../dropdown-menu";

const meta = {
  title: "Components/Breadcrumb",
  component: Breadcrumb,
  subcomponents: { BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbMenuTrigger },
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbItem>
        <BreadcrumbLink href="#home">Home</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbItem>
        <BreadcrumbLink href="#briflverse">briflverse</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbItem>
        <BreadcrumbPage>Branding Design</BreadcrumbPage>
      </BreadcrumbItem>
    </Breadcrumb>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("navigation", { name: "Breadcrumb" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Home" })).toHaveAttribute("href", "#home");
    await expect(canvas.getByText("Branding Design")).toHaveAttribute("aria-current", "page");
  },
};

const pages = (
  <DropdownMenuContent>
    <DropdownMenuLinkItem href="#designer">Designer</DropdownMenuLinkItem>
    <DropdownMenuLinkItem href="#developer">Developer</DropdownMenuLinkItem>
  </DropdownMenuContent>
);

export const WithMenus: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <Breadcrumb aria-label="Long">
        <BreadcrumbItem>
          <BreadcrumbLink href="#home">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <DropdownMenu>
            <BreadcrumbMenuTrigger aria-label="Pages in between" />
            {pages}
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Branding Design</BreadcrumbPage>
        </BreadcrumbItem>
      </Breadcrumb>
      <Breadcrumb aria-label="With menu">
        <BreadcrumbItem>
          <BreadcrumbLink href="#home">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <DropdownMenu>
            <BreadcrumbMenuTrigger>Designer</BreadcrumbMenuTrigger>
            {pages}
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Branding Design</BreadcrumbPage>
        </BreadcrumbItem>
      </Breadcrumb>
    </div>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Pages in between" }));
    await expect(await screen.findByRole("menuitem", { name: "Developer" })).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    // The accessibility check runs next, so let the closing animation end first.
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  },
};

export const WithIcons: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbItem>
        <BreadcrumbLink href="#home">
          <HouseIcon aria-hidden />
          Home
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbItem>
        <BreadcrumbLink href="#briflverse">
          <PlanetIcon aria-hidden />
          briflverse
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbItem>
        <BreadcrumbLink href="#designer">
          <PaintBrushIcon aria-hidden />
          Designer
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbItem>
        <BreadcrumbPage>
          <SparkleIcon aria-hidden />
          Branding Design
        </BreadcrumbPage>
      </BreadcrumbItem>
    </Breadcrumb>
  ),
};
