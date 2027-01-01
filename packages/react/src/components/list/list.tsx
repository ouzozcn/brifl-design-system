"use client";

import { useRender } from "@base-ui/react/use-render";
import { cn } from "cn";
import { type ComponentProps, createContext, type ReactElement, useContext } from "react";

const SelectedContext = createContext(false);

export type ListVariant = "card" | "plain";

export interface ListProps extends ComponentProps<"ul"> {
  /** `card` puts a box around each item. `plain` has no boxes, for a panel such as a Popover. */
  variant?: ListVariant;
}

/** Holds the items, one under the other. For columns, add classes such as `grid sm:grid-cols-2`. */
export function List({ variant = "card", className, children, ...props }: ListProps): ReactElement {
  return (
    <ul
      data-slot="list"
      data-variant={variant}
      {...props}
      className={cn(
        "group/list flex w-full list-none flex-col font-brifl text-sm leading-normal text-foreground",
        variant === "card" ? "gap-3" : "gap-1",
        className,
      )}
    >
      {children}
    </ul>
  );
}

export interface ListItemProps extends ComponentProps<"li"> {
  /** Marks the item that is open or chosen. */
  selected?: boolean;
}

/** One row. When its title is a link or a button, a click anywhere on the row uses it. */
export function ListItem({ selected = false, className, children, ...props }: ListItemProps): ReactElement {
  return (
    <SelectedContext value={selected}>
      <li
        data-slot="list-item"
        data-selected={selected || undefined}
        {...props}
        className={cn(
          "relative flex items-center gap-3 rounded-xl border border-transparent p-[11px]",
          "transition-[background-color,border-color,box-shadow] motion-reduce:transition-none",
          "group-data-[variant=card]/list:border-border group-data-[variant=card]/list:bg-card group-data-[variant=card]/list:text-card-foreground group-data-[variant=card]/list:shadow-raised",
          "group-data-[variant=plain]/list:rounded-lg group-data-[variant=plain]/list:p-[7px]",
          "has-[>div>[data-clickable]:hover]:bg-muted",
          "data-selected:border-primary! data-selected:bg-accent! forced-colors:data-selected:border-[Highlight]!",
          className,
        )}
      >
        {children}
      </li>
    </SelectedContext>
  );
}

/**
 * The icon, logo or picture at the start. Color it with classes such as `bg-brifl-secondary-10 text-brifl-ink`, and
 * use `size-12` for a larger one.
 */
export function ListItemMedia({ className, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div
      data-slot="list-item-media"
      {...props}
      className={cn(
        "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted [&>img]:size-full [&>img]:object-cover [&>svg]:size-1/2",
        className,
      )}
    />
  );
}

/** Holds the title and the description. */
export function ListItemContent({ className, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div
      data-slot="list-item-content"
      {...props}
      className={cn("flex min-w-0 flex-1 flex-col gap-0.5 wrap-break-word", className)}
    />
  );
}

export interface ListItemTitleProps extends ComponentProps<"span"> {
  /** Makes the whole row clickable. Pass `<a href="…" />`, a router link or `<button type="button" />`. */
  render?: ReactElement;
}

/** The name of the item. */
export function ListItemTitle({ render, className, ...props }: ListItemTitleProps): ReactElement {
  const selected = useContext(SelectedContext);
  const element = useRender({
    render,
    defaultTagName: "span",
    props: {
      "data-slot": "list-item-title",
      "data-clickable": render ? "" : undefined,
      "aria-current": (render && selected) || undefined,
      ...props,
      className: cn(
        "text-left font-medium leading-snug text-inherit",
        // The area over the row takes the clicks, and shows the focus ring around all of it.
        render &&
          "cursor-pointer outline-none after:absolute after:inset-0 after:rounded-[inherit] after:outline-offset-2 focus-visible:after:outline-2 focus-visible:after:outline-ring",
        className,
      ),
    } as Record<string, unknown>,
  });
  // The website finds components by the JSX that they return.
  return <>{element}</>;
}

/** A line or two of quiet text under the title. */
export function ListItemDescription({ className, ...props }: ComponentProps<"p">): ReactElement {
  return (
    <p data-slot="list-item-description" {...props} className={cn("text-sm text-muted-foreground", className)} />
  );
}

/** Buttons at the end of the row. They work on their own when the row is clickable too. */
export function ListItemActions({ className, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div
      data-slot="list-item-actions"
      {...props}
      className={cn("relative z-1 flex shrink-0 items-center gap-2", className)}
    />
  );
}
