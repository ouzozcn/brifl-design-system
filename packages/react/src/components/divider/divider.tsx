"use client";

import { Separator } from "@base-ui/react/separator";
import { cn } from "cn";
import type { ReactElement } from "react";

import type { WithClassName } from "../../lib/types";

export type DividerProps = Omit<WithClassName<Separator.Props>, "children"> & {
  /** Text in the middle of a horizontal line, such as "or". */
  label?: string;
};

export function Divider({ label, orientation, className, ...props }: DividerProps): ReactElement {
  if (label && orientation !== "vertical") {
    return (
      <Separator
        data-slot="divider"
        aria-label={label}
        {...props}
        className={cn(
          "flex w-full items-center gap-4 font-brifl text-sm leading-tight text-muted-foreground",
          "before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border",
          className,
        )}
      >
        {label}
      </Separator>
    );
  }
  return (
    <Separator
      data-slot="divider"
      orientation={orientation}
      {...props}
      className={cn(
        "shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
        className,
      )}
    />
  );
}
