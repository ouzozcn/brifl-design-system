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
  "max-h-(--available-height) overflow-y-auto overscroll-contain rounded-md border border-border bg-popover p-[7px] font-brifl text-base leading-tight text-popover-foreground shadow-soft outline-none",
  "origin-(--transform-origin) transition-[opacity,scale] data-ending-style:scale-98 data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0",
  "data-instant:transition-none motion-reduce:transition-none",
];

/** One row of such a list. */
export const popupItem = [
  "relative flex min-h-9 cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 outline-none select-none",
  "data-highlighted:bg-accent-strong data-highlighted:text-accent-foreground",
  "data-disabled:cursor-not-allowed data-disabled:text-disabled-foreground",
  "forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2",
  "[&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
];

export const popupGroupLabel = "px-2 pt-2 pb-1 text-sm leading-tight text-muted-foreground";
export const popupSeparator = "-mx-[7px] my-1 h-px shrink-0 bg-border";

/** The dimmed page behind a Modal or Drawer. */
export const backdrop = "fixed inset-0 z-50 bg-foreground/50 supports-[-webkit-touch-callout:none]:absolute";
