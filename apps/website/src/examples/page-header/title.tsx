import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, PageHeader, PageHeaderTitle } from "@brifl/react";

export default function PageHeaderWithoutActions() {
  return (
    <PageHeader>
      <Breadcrumb>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </Breadcrumb>
      <PageHeaderTitle>Settings</PageHeaderTitle>
    </PageHeader>
  );
}
