import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage } from "@brifl/react";
import { HouseIcon, SparkleIcon } from "@phosphor-icons/react";

export default function BreadcrumbIcons() {
  return (
    <Breadcrumb>
      <BreadcrumbItem>
        <BreadcrumbLink href="/">
          <HouseIcon aria-hidden />
          Home
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbItem>
        <BreadcrumbPage>
          <SparkleIcon aria-hidden />
          Branding design
        </BreadcrumbPage>
      </BreadcrumbItem>
    </Breadcrumb>
  );
}
