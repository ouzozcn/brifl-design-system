import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  Button,
  IconButton,
  PageHeader,
  PageHeaderActions,
  PageHeaderTitle,
} from "@brifl/react";
import { DotsThreeIcon } from "@phosphor-icons/react";

export default function PageHeaderDemo() {
  return (
    <PageHeader>
      <Breadcrumb>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Templates</BreadcrumbPage>
        </BreadcrumbItem>
      </Breadcrumb>
      <PageHeaderTitle>Templates</PageHeaderTitle>
      <PageHeaderActions>
        <Button>New template</Button>
        <IconButton variant="secondary" aria-label="More actions">
          <DotsThreeIcon weight="bold" />
        </IconButton>
      </PageHeaderActions>
    </PageHeader>
  );
}
