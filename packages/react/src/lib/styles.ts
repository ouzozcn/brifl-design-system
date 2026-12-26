/** The keyboard focus ring shared by every control except text fields. */
export const focusRing =
  "outline-2 outline-offset-2 outline-transparent focus-visible:outline-ring";

/** The box around a text field. `field` prefixed groups read their state from `Field`. */
export const fieldBox = [
  "w-full rounded-md border border-input bg-background font-brifl text-base leading-tight text-foreground",
  "transition-colors motion-reduce:transition-none",
  "group-data-success/field:border-success-strong",
];

/** The box that opens a list, shared by Select and DropdownMenu. */
export const triggerBox = [
  "flex h-12 cursor-pointer items-center gap-3 rounded-md border px-[15px] text-left font-brifl text-base leading-tight text-foreground select-none",
  "transition-colors motion-reduce:transition-none",
  "outline-1 outline-transparent focus-visible:border-ring focus-visible:outline-ring",
  "data-popup-open:border-ring data-popup-open:bg-background",
  "data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-disabled data-disabled:text-muted-foreground",
  "[&_svg]:pointer-events-none [&_svg]:size-6 [&_svg]:shrink-0",
];

/** The panel of a list that opens from a trigger. */
export const popupBox = [
  "max-h-(--available-height) overflow-y-auto overscroll-contain rounded-md border border-border bg-popover px-[7px] py-[5px] font-brifl text-base leading-tight text-popover-foreground shadow-soft outline-none",
  "[scrollbar-color:var(--disabled-foreground)_var(--border)] [scrollbar-width:thin]",
  "origin-(--transform-origin) transition-[opacity,scale] data-ending-style:scale-98 data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0",
  "data-instant:transition-none motion-reduce:transition-none",
];

/**
 * One row of such a list. Rows are 40 px apart and touch each other, so the pointer never falls between two.
 * The visible bar is the 28 px high `before` element. It is stronger for the keyboard than for the pointer.
 */
export const popupItem = [
  "group/item relative isolate flex min-h-10 shrink-0 cursor-pointer items-center gap-2 px-2 py-2.5 outline-none select-none",
  "before:absolute before:inset-x-0 before:inset-y-1.5 before:-z-1 before:rounded-sm",
  "data-highlighted:before:bg-accent-strong data-highlighted:hover:before:bg-accent",
  "before:outline-2 before:outline-offset-1 before:outline-transparent focus-visible:before:outline-ring",
  "data-disabled:cursor-not-allowed data-disabled:text-disabled-foreground",
  "[&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
];

/** With a checkbox or radio in front, the bar starts after it and the focus ring stays inside the bar. */
export const popupItemWithIndicator = "py-2 before:left-8 before:-outline-offset-2";

export const popupGroupLabel =
  "mt-1.5 flex h-6 shrink-0 items-center px-2 text-sm leading-tight text-muted-foreground";
export const popupSeparator = "-mx-[7px] my-1.5 h-px shrink-0 bg-border";

/** The dimmed page behind a Modal or Drawer. */
export const backdrop = "fixed inset-0 z-50 bg-foreground/50 supports-[-webkit-touch-callout:none]:absolute";
