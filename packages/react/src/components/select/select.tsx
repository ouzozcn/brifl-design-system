"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import { DownIcon } from "@brifl/icons";
import { cn } from "cn";
import type { ReactElement, ReactNode } from "react";

import {
  popupBox,
  popupGroupLabel,
  popupItem,
  popupSeparator,
  triggerBox,
} from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type SelectProps<Value, Multiple extends boolean | undefined = false> = BaseSelect.Root.Props<
  Value,
  Multiple
>;

/**
 * Lets people choose one option, or several with `multiple`. Pass `items` so that the closed select shows an
 * option's label instead of its value.
 */
export function Select<Value, Multiple extends boolean | undefined = false>(
  props: SelectProps<Value, Multiple>,
): ReactElement {
  return <BaseSelect.Root {...props} />;
}

export type SelectVariant = "primary" | "secondary";

export interface SelectTriggerProps extends Omit<WithClassName<BaseSelect.Trigger.Props>, "children"> {
  /** `secondary` has no outline until it is used, for toolbars and filters. */
  variant?: SelectVariant;
  /** Shown while nothing is chosen. */
  placeholder?: ReactNode;
  /** Icon before the value. */
  startIcon?: ReactNode;
  /** Changes how the chosen value is shown. */
  children?: ReactNode | ((value: any) => ReactNode);
}

export function SelectTrigger({
  variant = "primary",
  placeholder,
  startIcon,
  children,
  className,
  ...props
}: SelectTriggerProps): ReactElement {
  return (
    <BaseSelect.Trigger
      data-slot="select-trigger"
      data-variant={variant}
      {...props}
      className={cn(
        triggerBox,
        "group/select-trigger w-full min-w-0 not-data-disabled:not-data-popup-open:hover:bg-accent",
        variant === "primary" && "border-input bg-background group-data-success/field:border-success-strong",
        variant === "secondary" && "border-transparent bg-transparent",
        "data-invalid:border-destructive data-invalid:focus-visible:outline-destructive",
        className,
      )}
    >
      {startIcon && <span className="flex shrink-0 text-placeholder">{startIcon}</span>}
      <BaseSelect.Value
        data-slot="select-value"
        placeholder={placeholder}
        className="min-w-0 flex-1 truncate group-not-data-popup-open/select-trigger:data-placeholder:text-placeholder"
      >
        {children}
      </BaseSelect.Value>
      <BaseSelect.Icon
        data-slot="select-icon"
        className="flex shrink-0 text-placeholder transition-transform group-data-popup-open/select-trigger:rotate-180 group-data-popup-open/select-trigger:text-foreground motion-reduce:transition-none"
      >
        <DownIcon />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  );
}

export interface SelectContentProps extends WithClassName<BaseSelect.Popup.Props> {
  side?: "top" | "bottom";
  align?: "start" | "center" | "end";
}

/** The list of options. It opens on the side with enough room. */
export function SelectContent({
  side = "bottom",
  align = "start",
  children,
  className,
  ...props
}: SelectContentProps): ReactElement {
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner
        data-slot="select-positioner"
        side={side}
        align={align}
        sideOffset={8}
        alignItemWithTrigger={false}
        className="z-50"
      >
        <BaseSelect.Popup
          data-slot="select-content"
          {...props}
          className={cn(popupBox, "max-w-(--available-width) min-w-(--anchor-width)", className)}
        >
          <BaseSelect.List data-slot="select-list" className="flex flex-col gap-1">
            {children}
          </BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

export type SelectItemProps = WithClassName<BaseSelect.Item.Props>;

export function SelectItem({ children, className, ...props }: SelectItemProps): ReactElement {
  return (
    <BaseSelect.Item
      data-slot="select-item"
      {...props}
      className={cn(
        popupItem,
        "data-selected:bg-primary data-selected:text-primary-foreground data-selected:data-highlighted:bg-primary-hover",
        className,
      )}
    >
      <BaseSelect.ItemText data-slot="select-item-text" className="flex min-w-0 items-center gap-2">
        {children}
      </BaseSelect.ItemText>
    </BaseSelect.Item>
  );
}

export type SelectGroupProps = WithClassName<BaseSelect.Group.Props>;

export function SelectGroup({ className, ...props }: SelectGroupProps): ReactElement {
  return (
    <BaseSelect.Group
      data-slot="select-group"
      {...props}
      className={cn("flex flex-col gap-1", className)}
    />
  );
}

export type SelectGroupLabelProps = WithClassName<BaseSelect.GroupLabel.Props>;

export function SelectGroupLabel({ className, ...props }: SelectGroupLabelProps): ReactElement {
  return (
    <BaseSelect.GroupLabel
      data-slot="select-group-label"
      {...props}
      className={cn(popupGroupLabel, className)}
    />
  );
}

export type SelectSeparatorProps = WithClassName<BaseSelect.Separator.Props>;

export function SelectSeparator({ className, ...props }: SelectSeparatorProps): ReactElement {
  return (
    <BaseSelect.Separator
      data-slot="select-separator"
      {...props}
      className={cn(popupSeparator, className)}
    />
  );
}
