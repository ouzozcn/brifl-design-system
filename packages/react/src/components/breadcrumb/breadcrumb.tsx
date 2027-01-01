"use client";

import { Menu } from "@base-ui/react/menu";
import { useRender } from "@base-ui/react/use-render";
import { CaretDownIcon, DotsThreeIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type { ComponentProps, ReactElement } from "react";

import { focusRing } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type BreadcrumbProps = ComponentProps<"nav">;

/** Shows where the page sits in the site, with a link to each level above it. */
export function Breadcrumb({ className, children, ...props }: BreadcrumbProps): ReactElement {
  return (
    <nav aria-label="Breadcrumb" data-slot="breadcrumb" {...props} className={cn("font-brifl", className)}>
      <ol data-slot="breadcrumb-list" className="flex flex-wrap items-center gap-y-1 pointer-coarse:gap-y-3 text-sm leading-tight text-muted-foreground">{children}</ol>
    </nav>
  );
}

export type BreadcrumbItemProps = ComponentProps<"li">;

/** One level. The slash after it is added for you. */
export function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps): ReactElement {
  return (
    <li
      data-slot="breadcrumb-item"
      {...props}
      className={cn(
        "flex min-w-0 items-center not-last:after:mx-2 not-last:after:content-['/'_/_'']",
        className,
      )}
    />
  );
}

const crumb = "relative inline-flex min-w-0 items-center gap-1 rounded-sm [&_svg]:size-4 [&_svg]:shrink-0";
/** The text is 17 px high, which is hard to hit. */
const crumbTarget = "after:absolute after:-inset-y-1 pointer-coarse:after:-inset-x-1 pointer-coarse:after:-inset-y-3 after:inset-x-0";

export interface BreadcrumbLinkProps extends ComponentProps<"a"> {
  /** Renders another element, for example a router link. */
  render?: useRender.RenderProp;
}

export function BreadcrumbLink({ render, className, ...props }: BreadcrumbLinkProps): ReactElement {
  const element = useRender({
    defaultTagName: "a",
    render,
    props: {
      "data-slot": "breadcrumb-link",
      ...props,
      className: cn(crumb, crumbTarget, "transition-colors hover:text-foreground motion-reduce:transition-none", focusRing, className),
    } as Record<string, unknown>,
  });
  // The website finds components by the JSX that they return.
  return <>{element}</>;
}

export type BreadcrumbPageProps = ComponentProps<"span">;

/** The current page. It comes last and is not a link. */
export function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps): ReactElement {
  return (
    <span
      aria-current="page"
      data-slot="breadcrumb-page"
      {...props}
      className={cn(crumb, "font-medium text-foreground", className)}
    />
  );
}

export type BreadcrumbMenuTriggerProps = WithClassName<Menu.Trigger.Props>;

/**
 * Opens a DropdownMenu with other pages. With text it lists the pages next to that level. Without text it
 * shows three dots that stand for the levels in between, and needs an `aria-label`.
 */
export function BreadcrumbMenuTrigger({
  className,
  children,
  ...props
}: BreadcrumbMenuTriggerProps): ReactElement {
  return (
    <Menu.Trigger
      data-slot="breadcrumb-menu-trigger"
      {...props}
      className={cn(
        crumb,
        crumbTarget,
        "cursor-pointer transition-colors hover:text-foreground data-popup-open:text-foreground motion-reduce:transition-none",
        focusRing,
        className,
      )}
    >
      {children ? (
        <>
          {children}
          <CaretDownIcon aria-hidden weight="bold" className="size-3!" />
        </>
      ) : (
        <DotsThreeIcon aria-hidden weight="bold" className="size-6!" />
      )}
    </Menu.Trigger>
  );
}
