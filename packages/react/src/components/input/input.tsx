"use client";

import { Input as BaseInput } from "@base-ui/react/input";
import { cn } from "cn";
import type { ReactElement } from "react";

import { fieldBox } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type InputProps = WithClassName<BaseInput.Props>;

export function Input({ className, ...props }: InputProps): ReactElement {
  return (
    <BaseInput
      data-slot="input"
      {...props}
      className={cn(
        fieldBox,
        "h-10 px-[11px] placeholder:text-placeholder",
        "not-data-disabled:not-focus:hover:border-foreground/70",
        "outline-1 outline-transparent focus:border-ring focus:outline-ring",
        "data-invalid:border-destructive-strong data-invalid:focus:outline-destructive-strong",
        "data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-disabled data-disabled:text-muted-foreground",
        className,
      )}
    />
  );
}
