/** The keyboard focus ring shared by every control except text fields. */
export const focusRing =
  "outline-2 outline-offset-2 outline-transparent focus-visible:outline-ring";

/** The box around a text field. `field` prefixed groups read their state from `Field`. */
export const fieldBox = [
  "w-full rounded-lg border border-input bg-background font-brifl text-base sm:text-sm leading-tight text-foreground",
  "transition-colors motion-reduce:transition-none",
  "group-data-success/field:border-success-strong",
];

/** The box that opens a list, shared by Select and DropdownMenu. */
export const triggerBox = [
  "flex h-10 cursor-pointer items-center gap-2 rounded-lg border px-[11px] text-left font-brifl text-sm leading-tight text-foreground select-none",
  "transition-colors motion-reduce:transition-none",
  "outline-1 outline-transparent focus-visible:border-ring focus-visible:outline-ring",
  "data-popup-open:border-ring data-popup-open:bg-background",
  "data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-disabled data-disabled:text-muted-foreground",
  "[&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
];

/** The panel of a list that opens from a trigger. */
export const popupBox = [
  "max-h-(--available-height) overflow-y-auto overscroll-contain rounded-xl border border-border bg-popover p-[3px] font-brifl text-sm leading-tight text-popover-foreground shadow-soft outline-none",
  "[scrollbar-color:var(--disabled-foreground)_var(--border)] [scrollbar-width:thin]",
  "origin-(--transform-origin) transition-[opacity,scale] data-ending-style:scale-98 data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0",
  "data-instant:transition-none motion-reduce:transition-none",
];

/**
 * One row of such a list. Rows are 40 px apart and touch each other, so the pointer never falls between two.
 * The visible bar is the 28 px high `before` element. It is stronger for the keyboard than for the pointer.
 */
export const popupItem = [
  "group/item relative isolate flex min-h-9 shrink-0 cursor-pointer items-center gap-2 px-2 py-2 outline-none select-none",
  "before:absolute before:inset-0 before:-z-1 before:rounded-md",
  "data-highlighted:before:bg-muted",
  "before:outline-2 before:-outline-offset-2 before:outline-transparent focus-visible:before:outline-ring",
  "data-disabled:cursor-not-allowed data-disabled:text-disabled-foreground",
  "[&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
];

/** With a checkbox or radio in front, the bar starts after it and the focus ring stays inside the bar. */
export const popupItemWithIndicator = "gap-2.5";

export const popupGroupLabel =
  "mt-1.5 flex h-6 shrink-0 items-center px-2 text-xs font-medium leading-tight text-muted-foreground";
export const popupSeparator = "-mx-[3px] my-[3px] h-px shrink-0 bg-border";

/** The dimmed page behind a Modal or Drawer. */
export const backdrop = "fixed inset-0 z-50 bg-foreground/40 supports-[-webkit-touch-callout:none]:absolute";
