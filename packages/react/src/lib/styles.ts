/** The keyboard focus ring shared by every control except text fields. */
export const focusRing =
  "outline-2 outline-offset-2 outline-transparent focus-visible:outline-ring";

/** The box around a text field. `field` prefixed groups read their state from `Field`. */
export const fieldBox = [
  "w-full rounded-md border border-input bg-background font-brifl text-base leading-tight text-foreground",
  "transition-colors motion-reduce:transition-none",
  "group-data-success/field:border-success-strong",
];
