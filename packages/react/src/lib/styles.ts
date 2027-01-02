/**
 * The keyboard focus ring shared by every control except text fields. There is no transparent outline before focus,
 * because high contrast mode would draw it all the time.
 */
export const focusRing = "outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring";

/** High contrast mode drops backgrounds. This keeps the chosen day, page, tab or time marked. */
export const forcedSelected =
  "forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:forced-color-adjust-none";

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
  "focus-visible:border-ring focus-visible:outline-1 focus-visible:outline-ring",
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
 * One row of such a list. Rows are 36 px high, or 44 px on touch screens, and touch each other, so the pointer
 * never falls between two.
 */
export const popupItem = [
  "group/item relative isolate flex min-h-9 shrink-0 cursor-pointer pointer-coarse:min-h-11 items-center gap-2 px-2 py-2 outline-none select-none",
  "before:absolute before:inset-0 before:-z-1 before:rounded-md",
  "data-highlighted:before:bg-muted",
  "outline-none before:-outline-offset-2 focus-visible:before:outline-2 focus-visible:before:outline-ring",
  "data-disabled:cursor-not-allowed data-disabled:text-disabled-foreground",
  "[&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
];

/** For lists where the focus stays in a text field, so the row itself never gets it. */
export const popupItemHighlight =
  "data-highlighted:before:outline-2 data-highlighted:before:outline-ring";

/** With a checkbox or radio in front, the bar starts after it and the focus ring stays inside the bar. */
export const popupItemWithIndicator = "gap-2.5";

export const popupGroupLabel =
  "mt-1.5 flex h-6 shrink-0 items-center px-2 text-xs font-medium leading-tight text-muted-foreground";
export const popupSeparator = "-mx-[3px] my-[3px] h-px shrink-0 bg-border";

/** The dimmed page behind a Dialog or Drawer. */
export const backdrop = "fixed inset-0 z-50 bg-overlay supports-[-webkit-touch-callout:none]:absolute";

/**
 * A panel that grows from nothing when it opens. It cuts off what sticks out, so it is a little wider than its content
 * to leave room for focus rings. The component adds the height that Base UI measured.
 */
export const foldingPanel = [
  "-mx-1 overflow-hidden px-1 transition-[height] duration-200 ease-out",
  "data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none",
];

/** A button in a Toolbar or Menubar. Open menus and pressed toggles each add their own look. */
export const barButton = [
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 font-brifl text-sm leading-tight font-medium whitespace-nowrap text-foreground select-none",
  "transition-colors motion-reduce:transition-none",
  "not-data-disabled:hover:bg-muted",
  "data-disabled:cursor-not-allowed data-disabled:text-disabled-foreground",
  "[&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
  focusRing,
];

/** A button that stays pressed, in a Toggle, ToggleGroup or Toolbar. */
export const toggleButton = [
  ...barButton,
  "data-pressed:bg-accent-strong data-pressed:text-accent-foreground not-data-disabled:data-pressed:hover:bg-accent-active",
  "forced-colors:data-pressed:bg-[Highlight] forced-colors:data-pressed:text-[HighlightText] forced-colors:data-pressed:forced-color-adjust-none",
];

/** The box of a Toolbar or Menubar. */
export const barBox =
  "flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border border-border bg-card p-[3px] font-brifl text-sm text-card-foreground data-[orientation=vertical]:flex-col data-[orientation=vertical]:flex-nowrap";

/** Every control in such a bar has this height. */
export const barItem =
  "h-8 min-w-8 rounded-md px-2 -outline-offset-2 pointer-coarse:h-10 pointer-coarse:min-w-10";
