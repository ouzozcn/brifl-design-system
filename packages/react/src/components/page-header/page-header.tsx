import { cn } from "cn";
import type { ComponentProps, ReactElement } from "react";

export type PageHeaderProps = ComponentProps<"header">;

/** The top of a page: an optional Breadcrumb, then the title and its actions. */
export function PageHeader({ className, ...props }: PageHeaderProps): ReactElement {
  return (
    <header
      data-slot="page-header"
      {...props}
      className={cn(
        "flex w-full flex-wrap items-center gap-x-6 gap-y-2 font-brifl text-foreground *:data-[slot=breadcrumb]:basis-full",
        className,
      )}
    />
  );
}

export type PageHeaderTitleProps = ComponentProps<"h1">;

export function PageHeaderTitle({ className, children, ...props }: PageHeaderTitleProps): ReactElement {
  return (
    <h1
      data-slot="page-header-title"
      {...props}
      className={cn("min-w-0 text-heading-4 wrap-break-word", className)}
    >
      {children}
    </h1>
  );
}

export type PageHeaderActionsProps = ComponentProps<"div">;

/** Buttons at the end of the title. On narrow screens they move below it. */
export function PageHeaderActions({ className, ...props }: PageHeaderActionsProps): ReactElement {
  return (
    <div
      data-slot="page-header-actions"
      {...props}
      className={cn("flex flex-wrap items-center gap-2 sm:ml-auto", className)}
    />
  );
}
