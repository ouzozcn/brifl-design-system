"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { CheckIcon, XIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type { ReactElement } from "react";

import { focusRing } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type SwitchProps = Omit<WithClassName<BaseSwitch.Root.Props>, "children">;

/** The Toggle from Figma. Use it for settings that apply at once, and a Checkbox in forms. */
export function Switch({ className, ...props }: SwitchProps): ReactElement {
  return (
    <BaseSwitch.Root
      data-slot="switch"
      {...props}
      className={cn(
        "group/switch relative inline-flex h-6 w-12 shrink-0 cursor-pointer items-center rounded-full bg-input p-0.5 text-primary-foreground",
        "transition-colors motion-reduce:transition-none forced-colors:border",
        focusRing,
        "data-checked:bg-primary",
        "data-disabled:cursor-not-allowed data-disabled:bg-border",
        className,
      )}
    >
      <CheckIcon aria-hidden size={10} weight="bold" className="absolute start-2 group-data-unchecked/switch:hidden" />
      <XIcon aria-hidden size={10} weight="bold" className="absolute start-[30px] group-data-checked/switch:hidden" />
      <BaseSwitch.Thumb
        data-slot="switch-thumb"
        className="size-5 rounded-full bg-white transition-transform data-checked:translate-x-6 motion-reduce:transition-none forced-colors:bg-[CanvasText] rtl:data-checked:-translate-x-6"
      />
    </BaseSwitch.Root>
  );
}
