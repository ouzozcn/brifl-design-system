"use client";

import { Separator as BaseSeparator } from "@base-ui/react/separator";
import { cn } from "cn";
import type { ReactElement } from "react";

import type { WithClassName } from "../../lib/types";

export type SeparatorProps = Omit<WithClassName<BaseSeparator.Props>, "children"> & {
  /** Text in the middle of a horizontal line, such as "or". */
  label?: string;
};

export function Separator({ label, orientation, className, ...props }: SeparatorProps): ReactElement {
  if (label && orientation !== "vertical") {
    return (
      <BaseSeparator
        data-slot="separator"
        aria-label={label}
        {...props}
        className={cn(
          "flex w-full items-center gap-4 font-brifl text-sm leading-tight text-muted-foreground",
          "before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border",
          className,
        )}
      >
        {label}
      </BaseSeparator>
    );
  }
  return (
    <BaseSeparator
      data-slot="separator"
      orientation={orientation}
      {...props}
      className={cn(
        "shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
        className,
      )}
    />
  );
}
