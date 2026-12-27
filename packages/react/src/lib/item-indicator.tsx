import { CheckIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type { ReactElement } from "react";

export type ItemIndicatorShape = "checkbox" | "radio";

/** Draws the checkbox or radio in front of a list row. The row itself holds the state and the role. */
export function ItemIndicator({ shape }: { shape: ItemIndicatorShape }): ReactElement {
  return (
    <span
      data-slot="item-indicator"
      aria-hidden
      className={cn(
        "flex size-5 shrink-0 items-center justify-center border border-input bg-background text-primary-foreground",
        "group-data-checked/item:border-primary group-data-checked/item:bg-primary group-data-selected/item:border-primary group-data-selected/item:bg-primary",
        "group-data-disabled/item:border-border group-data-disabled/item:bg-disabled",
        shape === "checkbox" ? "rounded-[5px]" : "rounded-full",
      )}
    >
      <span className="hidden group-data-checked/item:flex group-data-selected/item:flex">
        {shape === "checkbox" ? (
          <CheckIcon weight="bold" className="size-3.5!" />
        ) : (
          <span className="size-2 rounded-full bg-current forced-colors:bg-[CanvasText]" />
        )}
      </span>
    </span>
  );
}
