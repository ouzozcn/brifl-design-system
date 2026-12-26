import { DotsThreeIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { PageHeader, PageHeaderActions, PageHeaderTitle } from ".";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage } from "../breadcrumb";
import { Button, IconButton } from "../button";

const meta = {
  title: "Components/Page Header",
  component: PageHeader,
  subcomponents: { PageHeaderTitle, PageHeaderActions },
  decorators: [
    (Story) => (
      <div className="w-200 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj;

const breadcrumb = (
  <Breadcrumb>
    <BreadcrumbItem>
      <BreadcrumbLink href="#home">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbItem>
      <BreadcrumbLink href="#designer">Designer</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbItem>
      <BreadcrumbPage>Branding Design Templates</BreadcrumbPage>
    </BreadcrumbItem>
  </Breadcrumb>
);

export const Default: Story = {
  render: () => (
    <PageHeader>
      {breadcrumb}
      <PageHeaderTitle>Branding Design Templates</PageHeaderTitle>
    </PageHeader>
  ),
};

export const WithActions: Story = {
  render: () => (
    <PageHeader>
      {breadcrumb}
      <PageHeaderTitle>Branding Design Templates</PageHeaderTitle>
      <PageHeaderActions>
        <Button>Primary Action</Button>
        <IconButton variant="secondary" aria-label="More actions">
          <DotsThreeIcon weight="bold" />
        </IconButton>
      </PageHeaderActions>
    </PageHeader>
  ),
};
