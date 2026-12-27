"use client";

import { cn } from "cn";
import { type ComponentProps, type ReactElement, useEffect, useRef, useState } from "react";

import { focusRing } from "../../lib/styles";

export type TableProps = ComponentProps<"table">;

/** The look of a table. It scrolls sideways when it is too wide. For sorting and paging, use DataTable. */
export function Table({ className, ...props }: TableProps): ReactElement {
  const container = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);

  useEffect(() => {
    const box = container.current;
    if (!box) return;
    const observer = new ResizeObserver(() => setScrolls(box.scrollWidth > box.clientWidth));
    observer.observe(box);
    if (box.firstElementChild) observer.observe(box.firstElementChild);
    return () => observer.disconnect();
  }, []);

  const label = props["aria-label"];
  const labelledBy = props["aria-labelledby"];
  return (
    <div
      ref={container}
      data-slot="table-container"
      // Not every browser lets the keyboard reach an area that scrolls.
      {...(scrolls && { tabIndex: 0 })}
      {...(scrolls && (label || labelledBy) && { role: "group", "aria-label": label, "aria-labelledby": labelledBy })}
      className={cn("relative w-full overflow-x-auto", focusRing, "-outline-offset-2")}
    >
      <table
        data-slot="table"
        {...props}
        className={cn("w-full border-collapse font-brifl text-sm leading-tight text-foreground", className)}
      />
    </div>
  );
}

export type TableHeaderProps = ComponentProps<"thead">;

export function TableHeader({ className, ...props }: TableHeaderProps): ReactElement {
  return <thead data-slot="table-header" {...props} className={cn("border-b border-border bg-muted", className)} />;
}

export type TableBodyProps = ComponentProps<"tbody">;

export function TableBody(props: TableBodyProps): ReactElement {
  return <tbody data-slot="table-body" {...props} />;
}

export interface TableRowProps extends ComponentProps<"tr"> {
  /** Highlights the row. */
  selected?: boolean;
}

export function TableRow({ selected, className, ...props }: TableRowProps): ReactElement {
  return (
    <tr
      data-slot="table-row"
      data-selected={selected ? "" : undefined}
      {...props}
      className={cn("border-b border-border last:border-0 hover:bg-muted/50 data-selected:bg-accent", className)}
    />
  );
}

export type TableHeadProps = ComponentProps<"th">;

/** The name of a column. */
export function TableHead({ className, ...props }: TableHeadProps): ReactElement {
  return (
    <th
      scope="col"
      data-slot="table-head"
      {...props}
      className={cn(
        "h-10 px-3 text-left text-xs font-medium whitespace-nowrap text-muted-foreground first:pl-4 last:pr-4",
        className,
      )}
    />
  );
}

export type TableCellProps = ComponentProps<"td">;

export function TableCell({ className, ...props }: TableCellProps): ReactElement {
  return (
    <td data-slot="table-cell" {...props} className={cn("h-14 px-3 first:pl-4 last:pr-4", className)} />
  );
}
