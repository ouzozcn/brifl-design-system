"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import { CaretDownIcon, CaretRightIcon, CheckIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { createContext, type ReactElement, type ReactNode, use } from "react";

import { ItemIndicator } from "../../lib/item-indicator";
import {
  popupBox,
  popupGroupLabel,
  popupItem,
  popupItemWithIndicator,
  popupSeparator,
  triggerBox,
} from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type DropdownMenuProps = BaseMenu.Root.Props;

/** A list of actions that opens from a button. To pick a value for a form, use Select. */
export function DropdownMenu(props: DropdownMenuProps): ReactElement {
  return <BaseMenu.Root {...props} />;
}

export type DropdownMenuVariant = "primary" | "secondary";

export interface DropdownMenuTriggerProps extends WithClassName<BaseMenu.Trigger.Props> {
  /** `secondary` has no outline until it is used. Neither applies when you pass `render`. */
  variant?: DropdownMenuVariant;
  /** Shown in gray while there are no children, for a menu that shows its chosen option. */
  placeholder?: ReactNode;
  /** Icon before the label. */
  startIcon?: ReactNode;
  /** Opens the menu from another button, such as `<IconButton aria-label="More actions" />`. */
  render?: ReactElement;
}

export function DropdownMenuTrigger({
  variant = "primary",
  placeholder,
  startIcon,
  render,
  children,
  className,
  ...props
}: DropdownMenuTriggerProps): ReactElement {
  const isEmpty = children === undefined || children === null || children === "";
  if (render) {
    return (
      <BaseMenu.Trigger {...props} render={render} className={className}>
        {children}
      </BaseMenu.Trigger>
    );
  }
  return (
    <BaseMenu.Trigger
      data-slot="dropdown-menu-trigger"
      data-variant={variant}
      {...props}
      className={cn(
        triggerBox,
        "group/menu-trigger min-w-0",
                isEmpty && "not-data-popup-open:text-placeholder",
        variant === "primary" &&
          "border-input bg-background not-data-disabled:not-data-popup-open:hover:border-foreground/70",
        variant === "secondary" &&
          "border-transparent bg-transparent not-data-disabled:not-data-popup-open:hover:bg-accent",
        className,
      )}
    >
      {startIcon}
      <span className="min-w-0 flex-1 truncate">{isEmpty ? placeholder : children}</span>
      <CaretDownIcon aria-hidden className="text-placeholder transition-transform group-data-popup-open/menu-trigger:rotate-180 group-data-popup-open/menu-trigger:text-foreground motion-reduce:transition-none" />
    </BaseMenu.Trigger>
  );
}

export interface DropdownMenuContentProps extends WithClassName<BaseMenu.Popup.Props> {
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
}

export function DropdownMenuContent({
  side = "bottom",
  align = "start",
  className,
  ...props
}: DropdownMenuContentProps): ReactElement {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner
        data-slot="dropdown-menu-positioner"
        side={side}
        align={align}
        sideOffset={8}
        className="z-50 outline-none"
      >
        <BaseMenu.Popup
          data-slot="dropdown-menu-content"
          {...props}
          className={cn(
            popupBox,
            "flex max-w-(--available-width) min-w-[max(var(--anchor-width),10rem)] flex-col",
            className,
          )}
        />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

export interface DropdownMenuItemProps extends WithClassName<BaseMenu.Item.Props> {
  /** `destructive` is red, for actions that remove something. */
  variant?: "default" | "destructive";
}

/** One action. Put an icon before the text if it helps. */
export function DropdownMenuItem({
  variant = "default",
  className,
  ...props
}: DropdownMenuItemProps): ReactElement {
  return (
    <BaseMenu.Item
      data-slot="dropdown-menu-item"
      data-variant={variant}
      {...props}
      className={cn(
        popupItem,
        variant === "destructive" &&
          "not-data-disabled:text-destructive-strong data-highlighted:before:bg-destructive-subtle!",
        className,
      )}
    />
  );
}

export type DropdownMenuLinkItemProps = WithClassName<BaseMenu.LinkItem.Props>;

/** An item that navigates. Pass a router link through `render`. */
export function DropdownMenuLinkItem({ className, ...props }: DropdownMenuLinkItemProps): ReactElement {
  return (
    <BaseMenu.LinkItem
      data-slot="dropdown-menu-link-item"
      closeOnClick
      {...props}
      className={cn(popupItem, "no-underline", className)}
    />
  );
}

export type DropdownMenuCheckboxItemProps = WithClassName<BaseMenu.CheckboxItem.Props>;

/** Turns a setting on or off. The menu stays open. */
export function DropdownMenuCheckboxItem({
  children,
  className,
  ...props
}: DropdownMenuCheckboxItemProps): ReactElement {
  return (
    <BaseMenu.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      {...props}
      className={cn(popupItem, popupItemWithIndicator, className)}
    >
      <ItemIndicator shape="checkbox" />
      {children}
    </BaseMenu.CheckboxItem>
  );
}

type RadioIndicator = "bar" | "radio";
const RadioIndicatorContext = createContext<RadioIndicator>("bar");

export interface DropdownMenuRadioGroupProps extends WithClassName<BaseMenu.RadioGroup.Props> {
  /** Marks the chosen option with a check mark (`bar`) or a radio button. */
  indicator?: RadioIndicator;
}

/** A set of options where one is chosen. */
export function DropdownMenuRadioGroup({
  indicator = "bar",
  className,
  ...props
}: DropdownMenuRadioGroupProps): ReactElement {
  return (
    <RadioIndicatorContext value={indicator}>
      <BaseMenu.RadioGroup
        data-slot="dropdown-menu-radio-group"
        {...props}
        className={cn("flex flex-col", className)}
      />
    </RadioIndicatorContext>
  );
}

export type DropdownMenuRadioItemProps = WithClassName<BaseMenu.RadioItem.Props>;

export function DropdownMenuRadioItem({
  children,
  className,
  ...props
}: DropdownMenuRadioItemProps): ReactElement {
  const indicator = use(RadioIndicatorContext);
  return (
    <BaseMenu.RadioItem
      data-slot="dropdown-menu-radio-item"
      closeOnClick
      {...props}
      className={cn(
        popupItem,
        indicator === "radio"
          ? popupItemWithIndicator
          : "data-checked:font-medium data-checked:text-accent-foreground",
        className,
      )}
    >
      {indicator === "radio" && <ItemIndicator shape="radio" />}
      {children}
      {indicator === "bar" && (
        <BaseMenu.RadioItemIndicator data-slot="dropdown-menu-item-indicator" className="ml-auto flex">
          <CheckIcon aria-hidden weight="bold" className="size-4!" />
        </BaseMenu.RadioItemIndicator>
      )}
    </BaseMenu.RadioItem>
  );
}

export type DropdownMenuGroupProps = WithClassName<BaseMenu.Group.Props>;

export function DropdownMenuGroup({ className, ...props }: DropdownMenuGroupProps): ReactElement {
  return (
    <BaseMenu.Group
      data-slot="dropdown-menu-group"
      {...props}
      className={cn("flex flex-col", className)}
    />
  );
}

export type DropdownMenuGroupLabelProps = WithClassName<BaseMenu.GroupLabel.Props>;

/** Names a group. Use it inside DropdownMenuGroup or DropdownMenuRadioGroup. */
export function DropdownMenuGroupLabel({ className, ...props }: DropdownMenuGroupLabelProps): ReactElement {
  return (
    <BaseMenu.GroupLabel
      data-slot="dropdown-menu-group-label"
      {...props}
      className={cn(popupGroupLabel, className)}
    />
  );
}

export type DropdownMenuSeparatorProps = WithClassName<BaseMenu.Separator.Props>;

export function DropdownMenuSeparator({ className, ...props }: DropdownMenuSeparatorProps): ReactElement {
  return (
    <BaseMenu.Separator
      data-slot="dropdown-menu-separator"
      {...props}
      className={cn(popupSeparator, className)}
    />
  );
}

export type DropdownMenuSubProps = BaseMenu.SubmenuRoot.Props;

/** A menu inside a menu. It holds a DropdownMenuSubTrigger and a DropdownMenuSubContent. */
export function DropdownMenuSub(props: DropdownMenuSubProps): ReactElement {
  return <BaseMenu.SubmenuRoot {...props} />;
}

export type DropdownMenuSubTriggerProps = WithClassName<BaseMenu.SubmenuTrigger.Props>;

export function DropdownMenuSubTrigger({
  children,
  className,
  ...props
}: DropdownMenuSubTriggerProps): ReactElement {
  return (
    <BaseMenu.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      {...props}
      className={cn(popupItem, "data-popup-open:before:bg-muted", className)}
    >
      {children}
      <CaretRightIcon aria-hidden className="ml-auto" />
    </BaseMenu.SubmenuTrigger>
  );
}

export function DropdownMenuSubContent({
  side = "right",
  ...props
}: DropdownMenuContentProps): ReactElement {
  return <DropdownMenuContent data-slot="dropdown-menu-sub-content" side={side} {...props} />;
}
