"use client";

import { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type { ReactElement, ReactNode } from "react";

import { fieldBox, popupBox, popupGroupLabel, popupItem, popupItemHighlight } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type AutocompleteProps<Item> = Omit<BaseAutocomplete.Root.Props<Item>, "items"> & {
  /** The suggestions. For objects, set `itemToStringValue` too. */
  items?: readonly Item[];
};

/** A text field that suggests matches while people type. They can also enter something that is not listed. */
export function Autocomplete<Item>({ items, ...props }: AutocompleteProps<Item>): ReactElement {
  return <BaseAutocomplete.Root items={items as Item[] | undefined} {...props} />;
}

export interface AutocompleteInputProps extends WithClassName<BaseAutocomplete.Input.Props> {
  /** Icon before the text. Set it to `null` for none. */
  startIcon?: ReactNode;
}

export function AutocompleteInput({
  startIcon = <MagnifyingGlassIcon aria-hidden />,
  className,
  ...props
}: AutocompleteInputProps): ReactElement {
  return (
    <BaseAutocomplete.InputGroup
      data-slot="autocomplete-input"
      className={cn(
        fieldBox,
        "flex h-10 cursor-text items-center gap-2 pl-[11px]",
        "not-focus-within:not-data-disabled:hover:bg-accent",
        "focus-within:border-ring focus-within:outline-1 focus-within:outline-ring",
        "data-invalid:border-destructive-strong data-invalid:focus-within:outline-destructive-strong",
        "data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-disabled",
        className,
      )}
    >
      {startIcon && <span className="flex shrink-0 text-placeholder [&_svg]:size-6">{startIcon}</span>}
      <BaseAutocomplete.Input
        data-slot="autocomplete-control"
        {...props}
        className="h-full min-w-0 flex-1 bg-transparent pr-[11px] outline-none placeholder:text-placeholder disabled:cursor-not-allowed disabled:text-muted-foreground"
      />
    </BaseAutocomplete.InputGroup>
  );
}

export interface AutocompleteContentProps extends Omit<BaseAutocomplete.List.Props, "className"> {
  /** Shown when nothing matches. Without it, the list closes. */
  emptyMessage?: ReactNode;
  className?: string;
}

/** The suggestions. Pass a function to draw each match. */
export function AutocompleteContent({
  emptyMessage,
  className,
  ...props
}: AutocompleteContentProps): ReactElement {
  return (
    <BaseAutocomplete.Portal>
      <BaseAutocomplete.Positioner data-slot="autocomplete-positioner" align="start" sideOffset={8} className="z-50">
        <BaseAutocomplete.Popup
          data-slot="autocomplete-content"
          className={cn(
            popupBox,
            "w-(--anchor-width)",
            emptyMessage === undefined && "data-empty:hidden",
            className,
          )}
        >
          <BaseAutocomplete.Empty data-slot="autocomplete-empty" className="px-2 py-2.5 text-muted-foreground empty:hidden">
            {emptyMessage}
          </BaseAutocomplete.Empty>
          <BaseAutocomplete.List data-slot="autocomplete-list" className="outline-none" {...props} />
        </BaseAutocomplete.Popup>
      </BaseAutocomplete.Positioner>
    </BaseAutocomplete.Portal>
  );
}

export type AutocompleteItemProps = WithClassName<BaseAutocomplete.Item.Props>;

export function AutocompleteItem({ className, ...props }: AutocompleteItemProps): ReactElement {
  return (
    <BaseAutocomplete.Item data-slot="autocomplete-item" {...props} className={cn(popupItem, popupItemHighlight, className)} />
  );
}

export type AutocompleteGroupProps = WithClassName<BaseAutocomplete.Group.Props>;

export function AutocompleteGroup(props: AutocompleteGroupProps): ReactElement {
  return <BaseAutocomplete.Group data-slot="autocomplete-group" {...props} />;
}

export type AutocompleteGroupLabelProps = WithClassName<BaseAutocomplete.GroupLabel.Props>;

export function AutocompleteGroupLabel({ className, ...props }: AutocompleteGroupLabelProps): ReactElement {
  return (
    <BaseAutocomplete.GroupLabel
      data-slot="autocomplete-group-label"
      {...props}
      className={cn(popupGroupLabel, className)}
    />
  );
}
