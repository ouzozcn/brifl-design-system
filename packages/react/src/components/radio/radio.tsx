"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { cn } from "cn";
import type { ReactElement } from "react";

import { focusRing } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type RadioProps<Value = string> = Omit<WithClassName<BaseRadio.Root.Props<Value>>, "children">;

export function Radio<Value = string>({ className, ...props }: RadioProps<Value>): ReactElement {
  return (
    <BaseRadio.Root
      data-slot="radio"
      {...props}
      className={cn(
        "relative flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full border border-input before:absolute before:-inset-[3px] pointer-coarse:before:-inset-2 bg-background text-primary-foreground",
        "transition-colors motion-reduce:transition-none",
        focusRing,
        "not-data-disabled:hover:border-primary data-checked:border-primary data-checked:bg-primary",
        "data-invalid:border-destructive-strong",
        "data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-disabled data-disabled:text-disabled-foreground",
        className,
      )}
    >
      <BaseRadio.Indicator
        data-slot="radio-indicator"
        className="size-2 rounded-full bg-current forced-colors:bg-[CanvasText]"
      />
    </BaseRadio.Root>
  );
}

export type RadioGroupProps<Value = string> = WithClassName<BaseRadioGroup.Props<Value>>;

export function RadioGroup<Value = string>({
  className,
  ...props
}: RadioGroupProps<Value>): ReactElement {
  return (
    <BaseRadioGroup data-slot="radio-group" {...props} className={cn("flex flex-col gap-3 pointer-coarse:gap-4", className)} />
  );
}
