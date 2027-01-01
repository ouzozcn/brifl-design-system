"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import { CaretDownIcon, CheckIcon, MagnifyingGlassIcon, XCircleIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import {
  createContext,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  use,
  useMemo,
  useRef,
  useState,
} from "react";

import { ItemIndicator, type ItemIndicatorShape } from "../../lib/item-indicator";
import {
  focusRing,
  popupBox,
  popupGroupLabel,
  popupItem,
  popupItemHighlight,
  popupItemWithIndicator,
  popupSeparator,
  triggerBox,
} from "../../lib/styles";
import type { WithClassName } from "../../lib/types";
import { Tag } from "../tag";

interface SelectState {
  searchable: boolean;
  /** Only with `multiple`. */
  chosen?: {
    values: readonly unknown[];
    label: (value: unknown) => ReactNode;
    change: (values: unknown[], event: Event) => void;
  };
}

const SelectContext = createContext<SelectState>({ searchable: false });
const ContentContext = createContext<{ indicator?: ItemIndicatorShape; hideChosen: boolean }>({
  hideChosen: false,
});

export type SelectProps<
  Value,
  Multiple extends boolean | undefined = false,
> = BaseSelect.Root.Props<Value, Multiple> & {
  /** Adds a search field above the options. */
  searchable?: boolean;
};

/**
 * Lets people choose one option, or several with `multiple`. Pass `items` so that the closed select shows an
 * option's label instead of its value.
 */
export function Select<Value, Multiple extends boolean | undefined = false>({
  searchable = false,
  ...props
}: SelectProps<Value, Multiple>): ReactElement {
  const state = useMemo(() => ({ searchable }), [searchable]);
  const root = props.multiple ? (
    // `multiple` is true here, which TypeScript cannot conclude for the generic parameter.
    <MultipleRoot {...(props as BaseSelect.Root.Props<unknown, true>)} searchable={searchable} />
  ) : (
    <SelectContext value={state}>
      <BaseSelect.Root {...props} />
    </SelectContext>
  );
  return searchable ? <BaseSelect.FilterProvider autoHighlight>{root}</BaseSelect.FilterProvider> : root;
}

/** Keeps the chosen values itself, so that the tags in the trigger can remove them. */
function MultipleRoot({
  searchable,
  value: valueProp,
  defaultValue,
  onValueChange,
  items,
  ...props
}: BaseSelect.Root.Props<unknown, true> & { searchable: boolean }) {
  const [ownValue, setOwnValue] = useState<readonly unknown[]>(defaultValue ?? []);
  const values = valueProp === undefined ? ownValue : (valueProp ?? []);

  const change: NonNullable<typeof onValueChange> = (next, details) => {
    onValueChange?.(next, details);
    if (!details.isCanceled) setOwnValue(next);
  };
  const state: SelectState = {
    searchable,
    chosen: {
      values,
      label: (value) => findLabel(items, value),
      change: (next, event) => change(next, removalDetails(event)),
    },
  };
  return (
    <SelectContext value={state}>
      <BaseSelect.Root {...props} multiple items={items} value={[...values]} onValueChange={change} />
    </SelectContext>
  );
}

function removalDetails(event: Event): BaseSelect.Root.ChangeEventDetails {
  let canceled = false;
  let propagationAllowed = false;
  return {
    reason: "none",
    event,
    trigger: undefined,
    cancel: () => {
      canceled = true;
    },
    allowPropagation: () => {
      propagationAllowed = true;
    },
    get isCanceled() {
      return canceled;
    },
    get isPropagationAllowed() {
      return propagationAllowed;
    },
  };
}

function findLabel(items: BaseSelect.Root.Props<unknown, true>["items"], value: unknown): ReactNode {
  if (Array.isArray(items)) {
    const options = (items as ({ value: unknown; label: ReactNode } | { items: readonly unknown[] })[]).flatMap(
      (entry) => ("items" in entry ? (entry.items as { value: unknown; label: ReactNode }[]) : [entry]),
    );
    const option = options.find((entry) => entry.value === value);
    if (option) return option.label;
  } else if (items) {
    const label = (items as Record<string, ReactNode>)[String(value)];
    if (label !== undefined) return label;
  }
  return String(value);
}

/** A label can be any element. Its value stands in for one that is not plain text. */
function toText(label: ReactNode, value: unknown) {
  return typeof label === "string" || typeof label === "number" ? String(label) : String(value);
}

export type SelectVariant = "primary" | "secondary";

export interface SelectTriggerProps extends Omit<WithClassName<BaseSelect.Trigger.Props>, "children"> {
  /** `secondary` has no outline until it is used and is only as wide as its value, for toolbars and filters. */
  variant?: SelectVariant;
  /** Shown while nothing is chosen. */
  placeholder?: ReactNode;
  /** Icon before the value. */
  startIcon?: ReactNode;
  /** Changes how the chosen value is shown. With `multiple` it replaces the tags. */
  children?: ReactNode | ((value: any) => ReactNode);
  /** Names the button that removes all choices, with `multiple`. */
  clearLabel?: string;
  /** Names the button that removes one choice, with `multiple`. */
  getRemoveLabel?: (label: string) => string;
}

/** Shows the chosen value and opens the list. With `multiple` it shows a removable tag for each choice. */
export function SelectTrigger({
  variant = "primary",
  placeholder,
  startIcon,
  clearLabel = "Remove all",
  getRemoveLabel = (label) => `Remove ${label}`,
  children,
  className,
  ...props
}: SelectTriggerProps): ReactElement {
  const box = useRef<HTMLDivElement>(null);
  const { chosen } = use(SelectContext);
  const withTags = chosen !== undefined && children === undefined;
  const hasTags = withTags && chosen.values.length > 0;

  const trigger = (
    <BaseSelect.Trigger
      data-slot="select-trigger"
      data-variant={variant}
      {...props}
      className={cn(
        triggerBox,
        "group/select-trigger min-w-0 not-data-disabled:not-data-popup-open:hover:border-foreground/70",
                variant === "primary" && "w-full border-input bg-background group-data-success/field:border-success-strong",
        variant === "secondary" && "w-fit max-w-full border-transparent bg-transparent",
        "data-invalid:border-destructive-strong data-invalid:focus-visible:outline-destructive-strong",
        withTags ? "peer absolute inset-0 size-full" : className,
      )}
    >
      {startIcon && (
        <span className="flex shrink-0 group-not-data-popup-open/select-trigger:group-data-placeholder/select-trigger:text-placeholder">
          {startIcon}
        </span>
      )}
      <BaseSelect.Value
        data-slot="select-value"
        placeholder={placeholder}
        className={cn(
          "min-w-0 flex-1 truncate group-not-data-popup-open/select-trigger:data-placeholder:text-placeholder",
          // The tags show the same words, but this is what screen readers read.
          hasTags && "opacity-0",
        )}
      >
        {children}
      </BaseSelect.Value>
      <BaseSelect.Icon
        data-slot="select-icon"
        className="flex shrink-0 text-placeholder transition-transform group-data-popup-open/select-trigger:rotate-180 group-data-popup-open/select-trigger:text-foreground motion-reduce:transition-none"
      >
        <CaretDownIcon aria-hidden />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  );
  if (!withTags) return trigger;

  // Removing a tag also removes its button, so focus moves back to the trigger.
  const change = (values: unknown[], event: Event) => {
    chosen.change(values, event);
    box.current?.querySelector<HTMLElement>("[role=combobox]")?.focus();
  };
  return (
    <div ref={box} data-slot="select-tags-box" className={cn("relative min-h-10 min-w-0", variant === "primary" ? "w-full" : "w-57.5 max-w-full", className)}>
      {trigger}
      {hasTags && (
        // Clicks between the tags reach the trigger below.
        <div
          data-slot="select-tags"
          className={cn(
            "pointer-events-none relative flex min-h-10 items-center gap-2 py-2 pr-10 pl-2 peer-data-disabled:[&_button]:hidden [&_button]:pointer-events-auto",
            startIcon && "pl-10",
          )}
        >
          <span className="flex min-w-0 flex-1 flex-wrap gap-2">
            {chosen.values.map((value, index) => (
              <Tag
                key={index}
                removeLabel={getRemoveLabel(toText(chosen.label(value), value))}
                onRemove={(event) =>
                  change(
                    chosen.values.filter((other) => other !== value),
                    event.nativeEvent,
                  )
                }
              >
                {chosen.label(value)}
              </Tag>
            ))}
          </span>
          <button
            type="button"
            data-slot="select-clear"
            aria-label={clearLabel}
            onClick={(event: MouseEvent) => change([], event.nativeEvent)}
            className={cn(
              "relative -m-1 shrink-0 cursor-pointer pointer-coarse:after:absolute pointer-coarse:after:-inset-2 rounded-sm p-1 text-placeholder hover:text-foreground",
              focusRing,
              "outline-offset-0",
            )}
          >
            <XCircleIcon aria-hidden size={16} weight="bold" />
          </button>
        </div>
      )}
    </div>
  );
}

export interface SelectContentProps extends WithClassName<BaseSelect.Popup.Props> {
  side?: "top" | "bottom";
  align?: "start" | "center" | "end";
  /** Marks the chosen options with a checkbox or radio instead of a check mark. */
  indicator?: ItemIndicatorShape;
  /** Takes chosen options out of the list, with `multiple`. They are removed through their tags. */
  hideChosen?: boolean;
  /** With `searchable`: the placeholder of the search field, and the name of the field and its list. */
  searchPlaceholder?: string;
  /** Shown when the search finds nothing. */
  emptyMessage?: ReactNode;
}

/** The list of options. It opens on the side with enough room. */
export function SelectContent({
  side = "bottom",
  align = "start",
  indicator,
  hideChosen = false,
  searchPlaceholder = "Search",
  emptyMessage = "No results",
  children,
  className,
  ...props
}: SelectContentProps): ReactElement {
  const { searchable } = use(SelectContext);
  const content = useMemo(() => ({ indicator, hideChosen }), [indicator, hideChosen]);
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
          className={cn(
            popupBox,
            "max-w-(--available-width) min-w-(--anchor-width)",
            searchable && "flex w-(--anchor-width) flex-col overflow-hidden",
            className,
          )}
        >
          {searchable && (
            <>
              <div data-slot="select-search" className="relative mx-2 mt-2.5 mb-1.5 shrink-0 text-placeholder focus-within:text-foreground">
                <MagnifyingGlassIcon
                  aria-hidden
                  size={16}
                  weight="bold"
                  className="pointer-events-none absolute top-2.5 left-2.5"
                />
                <BaseSelect.Input
                  data-slot="select-search"
                  aria-label={searchPlaceholder}
                  placeholder={searchPlaceholder}
                  className="h-9 w-full rounded-md border border-input bg-background pr-2 pl-[33px] text-base text-foreground sm:text-sm outline-none placeholder:text-placeholder focus:border-ring"
                />
              </div>
              <BaseSelect.Empty
                data-slot="select-empty"
                className="px-2 py-2.5 text-muted-foreground empty:hidden"
              >
                {emptyMessage}
              </BaseSelect.Empty>
            </>
          )}
          <BaseSelect.List
            data-slot="select-list"
            // Base UI names the popup after the trigger, but not the list inside it.
            aria-label={searchable ? searchPlaceholder : undefined}
            className={cn(
              "flex flex-col outline-none",
              searchable &&
                "max-h-70 min-h-0 overflow-y-auto overscroll-contain [scrollbar-color:var(--disabled-foreground)_var(--border)] [scrollbar-width:thin]",
            )}
          >
            <ContentContext value={content}>{children}</ContentContext>
          </BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

export type SelectItemProps = WithClassName<BaseSelect.Item.Props>;

export function SelectItem({ children, className, ...props }: SelectItemProps): ReactElement {
  const { indicator, hideChosen } = use(ContentContext);
  const { chosen, searchable } = use(SelectContext);
  // The row stays mounted, because Base UI drops a chosen value when its row unmounts.
  const isHidden = hideChosen && chosen !== undefined && chosen.values.includes(props.value);
  return (
    <BaseSelect.Item
      data-slot="select-item"
      {...props}
      disabled={isHidden || props.disabled}
      hidden={isHidden || props.hidden}
      className={cn(
        popupItem,
        searchable && popupItemHighlight,
        indicator
          ? popupItemWithIndicator
          : "data-selected:font-medium data-selected:text-accent-foreground",
        isHidden && "hidden",
        className,
      )}
    >
      {indicator && <ItemIndicator shape={indicator} />}
      <BaseSelect.ItemText data-slot="select-item-text" className="flex min-w-0 items-center gap-2">
        {children}
      </BaseSelect.ItemText>
      {!indicator && (
        <BaseSelect.ItemIndicator data-slot="select-item-indicator" className="ml-auto flex">
          <CheckIcon aria-hidden weight="bold" className="size-4!" />
        </BaseSelect.ItemIndicator>
      )}
    </BaseSelect.Item>
  );
}

export type SelectGroupProps = WithClassName<BaseSelect.Group.Props>;

export function SelectGroup({ className, ...props }: SelectGroupProps): ReactElement {
  return (
    <BaseSelect.Group
      data-slot="select-group"
      {...props}
      className={cn("flex flex-col", className)}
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
