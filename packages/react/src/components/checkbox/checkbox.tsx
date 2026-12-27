"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import { CheckIcon, MinusIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type { ReactElement } from "react";

import { focusRing } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type CheckboxProps = Omit<WithClassName<BaseCheckbox.Root.Props>, "children">;

export function Checkbox({ className, ...props }: CheckboxProps): ReactElement {
  return (
    <BaseCheckbox.Root
      data-slot="checkbox"
      {...props}
      className={cn(
        "group/checkbox relative flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-[5px] border border-input before:absolute before:-inset-[3px] pointer-coarse:before:-inset-2 bg-background text-primary-foreground",
        "transition-colors motion-reduce:transition-none",
        focusRing,
        "not-data-disabled:hover:border-primary",
        "data-checked:border-primary data-checked:bg-primary data-indeterminate:border-primary data-indeterminate:bg-primary",
        "data-invalid:border-destructive-strong",
        "data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-disabled data-disabled:text-disabled-foreground",
        className,
      )}
    >
      <BaseCheckbox.Indicator data-slot="checkbox-indicator" className="flex">
        <CheckIcon aria-hidden size={14} weight="bold" className="group-data-indeterminate/checkbox:hidden" />
        <MinusIcon aria-hidden size={14} weight="bold" className="hidden group-data-indeterminate/checkbox:block" />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}

export type CheckboxGroupProps = WithClassName<BaseCheckboxGroup.Props>;

/** Shares one list of values between checkboxes. A checkbox with `parent` selects them all. */
export function CheckboxGroup({ className, ...props }: CheckboxGroupProps): ReactElement {
  return (
    <BaseCheckboxGroup
      data-slot="checkbox-group"
      {...props}
      className={cn("flex flex-col gap-3 pointer-coarse:gap-4", className)}
    />
  );
}
