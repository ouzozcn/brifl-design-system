"use client";

import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { CaretDownIcon, CheckIcon, XCircleIcon, XIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { createContext, type ReactElement, type ReactNode, use, useMemo } from "react";

import { ItemIndicator } from "../../lib/item-indicator";
import {
  fieldBox,
  focusRing,
  popupBox,
  popupGroupLabel,
  popupItem,
  popupItemHighlight,
  popupItemWithIndicator,
} from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

interface ComboboxState {
  multiple: boolean;
  getLabel: (value: unknown) => string;
}

const ComboboxContext = createContext<ComboboxState>({ multiple: false, getLabel: String });

export type ComboboxProps<Value, Multiple extends boolean | undefined = false> = Omit<
  BaseCombobox.Root.Props<Value, Multiple>,
  "items"
> & {
  /** The options, or groups of them. For objects without a `label`, set `itemToStringLabel` too. */
  items?: readonly unknown[];
};

/** A text field that finds options while people type. They choose one of them, or several with `multiple`. */
export function Combobox<Value, Multiple extends boolean | undefined = false>({
  items,
  ...props
}: ComboboxProps<Value, Multiple>): ReactElement {
  const { multiple = false, itemToStringLabel } = props;
  const state = useMemo(
    () => ({
      multiple: Boolean(multiple),
      getLabel: (value: unknown) => {
        if (itemToStringLabel) return itemToStringLabel(value as Value);
        const label = typeof value === "object" && value !== null && "label" in value ? value.label : value;
        return String(label);
      },
    }),
    [multiple, itemToStringLabel],
  );
  return (
    <ComboboxContext value={state}>
      <BaseCombobox.Root items={items as Value[] | undefined} {...props} />
    </ComboboxContext>
  );
}

export interface ComboboxInputProps extends WithClassName<BaseCombobox.Input.Props> {
  /** Icon before the text. */
  startIcon?: ReactNode;
  /** Names the button that removes the choice, or all of them with `multiple`. */
  clearLabel?: string;
  /** Names the button that opens the list. */
  openLabel?: string;
  /** Names the button that removes one choice, with `multiple`. */
  getRemoveLabel?: (label: string) => string;
}

const fieldButton = [
  "relative flex shrink-0 cursor-pointer rounded-sm p-1 text-placeholder hover:text-foreground disabled:hidden",
  "pointer-coarse:after:absolute pointer-coarse:after:-inset-y-2.5 pointer-coarse:after:-inset-x-1",
  focusRing,
  "outline-offset-0",
];

/** The text field. With `multiple` it also holds a removable tag for each choice. */
export function ComboboxInput({
  startIcon,
  clearLabel = "Clear",
  openLabel = "Show options",
  getRemoveLabel = (label) => `Remove ${label}`,
  placeholder,
  className,
  ...props
}: ComboboxInputProps): ReactElement {
  const { multiple, getLabel } = use(ComboboxContext);
  const input = (hint: string | undefined) => (
    <BaseCombobox.Input
      data-slot="combobox-control"
      placeholder={hint}
      {...props}
      className={cn(
        "min-w-0 flex-1 bg-transparent outline-none placeholder:text-placeholder disabled:cursor-not-allowed disabled:text-muted-foreground",
        multiple ? "h-6 min-w-20" : "h-full",
      )}
    />
  );
  return (
    <BaseCombobox.InputGroup
      data-slot="combobox-input"
      className={cn(
        fieldBox,
        "flex cursor-text items-center gap-2 pr-2 pl-[11px]",
        multiple ? "min-h-10 py-[7px]" : "h-10",
        "not-focus-within:not-data-disabled:hover:bg-accent",
        "focus-within:border-ring focus-within:outline-1 focus-within:outline-ring",
        "data-invalid:border-destructive-strong data-invalid:focus-within:outline-destructive-strong",
        "data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-disabled",
        className,
      )}
    >
      {startIcon && <span className="flex shrink-0 text-placeholder [&_svg]:size-5">{startIcon}</span>}
      {multiple ? (
        <BaseCombobox.Chips data-slot="combobox-tags" className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          <BaseCombobox.Value>
            {(values: readonly unknown[]) => (
              <>
                {values.map((value, index) => {
                  const label = getLabel(value);
                  return (
                    <BaseCombobox.Chip
                      key={index}
                      data-slot="combobox-tag"
                      aria-label={label}
                      className="inline-flex h-6 max-w-full items-center gap-1.5 rounded-md bg-muted px-2 text-xs leading-tight font-medium whitespace-nowrap text-muted-foreground outline-none focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      <span className="truncate">{label}</span>
                      <BaseCombobox.ChipRemove
                        data-slot="combobox-tag-remove"
                        aria-label={getRemoveLabel(label)}
                        className={cn(
                          "relative shrink-0 cursor-pointer rounded-sm p-0.5 before:absolute before:-inset-x-2 before:-inset-y-1 pointer-coarse:before:-inset-y-2.5 hover:bg-foreground/10 data-disabled:hidden",
                          focusRing,
                          "outline-offset-0",
                        )}
                      >
                        <XIcon aria-hidden size={12} weight="bold" />
                      </BaseCombobox.ChipRemove>
                    </BaseCombobox.Chip>
                  );
                })}
                {input(values.length > 0 ? undefined : placeholder)}
              </>
            )}
          </BaseCombobox.Value>
        </BaseCombobox.Chips>
      ) : (
        input(placeholder)
      )}
      <span className="flex shrink-0 items-center">
        <BaseCombobox.Clear data-slot="combobox-clear" aria-label={clearLabel} className={cn(fieldButton)}>
          <XCircleIcon aria-hidden size={16} weight="bold" />
        </BaseCombobox.Clear>
        <BaseCombobox.Trigger
          data-slot="combobox-trigger"
          aria-label={openLabel}
          className={cn(
            fieldButton,
            "p-0.5 transition-transform data-popup-open:rotate-180 data-popup-open:text-foreground motion-reduce:transition-none",
          )}
        >
          <CaretDownIcon aria-hidden size={20} />
        </BaseCombobox.Trigger>
      </span>
    </BaseCombobox.InputGroup>
  );
}

export interface ComboboxContentProps extends Omit<BaseCombobox.List.Props, "className"> {
  /** Shown when nothing matches. */
  emptyMessage?: ReactNode;
  className?: string;
}

/** The options. Pass a function to draw each match. */
export function ComboboxContent({
  emptyMessage = "No results",
  className,
  ...props
}: ComboboxContentProps): ReactElement {
  return (
    <BaseCombobox.Portal>
      <BaseCombobox.Positioner data-slot="combobox-positioner" align="start" sideOffset={8} className="z-50">
        <BaseCombobox.Popup data-slot="combobox-content" className={cn(popupBox, "w-(--anchor-width)", className)}>
          <BaseCombobox.Empty data-slot="combobox-empty" className="px-2 py-2.5 text-muted-foreground empty:hidden">
            {emptyMessage}
          </BaseCombobox.Empty>
          <BaseCombobox.List data-slot="combobox-list" className="outline-none" {...props} />
        </BaseCombobox.Popup>
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  );
}

export type ComboboxItemProps = WithClassName<BaseCombobox.Item.Props>;

/** One option. */
export function ComboboxItem({ children, className, ...props }: ComboboxItemProps): ReactElement {
  const { multiple } = use(ComboboxContext);
  return (
    <BaseCombobox.Item
      data-slot="combobox-item"
      {...props}
      className={cn(
        popupItem,
        popupItemHighlight,
        multiple ? popupItemWithIndicator : "data-selected:font-medium data-selected:text-accent-foreground",
        className,
      )}
    >
      {multiple && <ItemIndicator shape="checkbox" />}
      {children}
      {!multiple && (
        <BaseCombobox.ItemIndicator data-slot="combobox-item-indicator" className="ml-auto flex">
          <CheckIcon aria-hidden weight="bold" className="size-4!" />
        </BaseCombobox.ItemIndicator>
      )}
    </BaseCombobox.Item>
  );
}

export type ComboboxGroupProps = WithClassName<BaseCombobox.Group.Props>;

/** Holds options that belong together. */
export function ComboboxGroup(props: ComboboxGroupProps): ReactElement {
  return <BaseCombobox.Group data-slot="combobox-group" {...props} />;
}

export type ComboboxGroupLabelProps = WithClassName<BaseCombobox.GroupLabel.Props>;

/** Names a group. */
export function ComboboxGroupLabel({ className, ...props }: ComboboxGroupLabelProps): ReactElement {
  return (
    <BaseCombobox.GroupLabel
      data-slot="combobox-group-label"
      {...props}
      className={cn(popupGroupLabel, className)}
    />
  );
}
