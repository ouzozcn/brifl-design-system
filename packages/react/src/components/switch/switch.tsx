"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { cn } from "cn";
import type { ReactElement } from "react";

import { focusRing } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type SwitchProps = Omit<WithClassName<BaseSwitch.Root.Props>, "children">;

/** Turns a setting on and off. Use it for settings that apply at once, and a Checkbox in forms. */
export function Switch({ className, ...props }: SwitchProps): ReactElement {
  return (
    <BaseSwitch.Root
      data-slot="switch"
      {...props}
      className={cn(
        "relative inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full bg-input p-0.5",
        "pointer-coarse:after:absolute pointer-coarse:after:-inset-2",
        "transition-colors motion-reduce:transition-none forced-colors:border",
        focusRing,
        "data-checked:bg-primary",
        "data-disabled:cursor-not-allowed data-disabled:bg-border",
        className,
      )}
    >
      <BaseSwitch.Thumb
        data-slot="switch-thumb"
        className="size-5 rounded-full bg-background not-data-disabled:data-checked:bg-white shadow-raised transition-transform data-checked:translate-x-4 motion-reduce:transition-none forced-colors:bg-[CanvasText] rtl:data-checked:-translate-x-4"
      />
    </BaseSwitch.Root>
  );
}
