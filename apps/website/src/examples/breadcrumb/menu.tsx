import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbMenuTrigger,
  BreadcrumbPage,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
} from "@brifl/react";

export default function BreadcrumbMenu() {
  return (
    <Breadcrumb>
      <BreadcrumbItem>
        <BreadcrumbLink href="/">Home</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbItem>
        <DropdownMenu>
          <BreadcrumbMenuTrigger aria-label="Pages in between" />
          <DropdownMenuContent>
            <DropdownMenuLinkItem href="/components">Components</DropdownMenuLinkItem>
            <DropdownMenuLinkItem href="/icons">Icons</DropdownMenuLinkItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </BreadcrumbItem>
      <BreadcrumbItem>
        <BreadcrumbPage>Branding design</BreadcrumbPage>
      </BreadcrumbItem>
    </Breadcrumb>
  );
}
