import { cn } from "cn";
import type { ComponentProps, ReactElement } from "react";

export interface CharacterCountProps extends Omit<ComponentProps<"span">, "children"> {
  /** The text being counted. */
  value: string;
  /** The most characters the field takes. */
  max: number;
}

/** Shows how much of the allowed length is used. Set `maxLength` on the input to enforce it. */
export function CharacterCount({ value, max, className, ...props }: CharacterCountProps): ReactElement {
  return (
    <span
      data-slot="character-count"
      {...props}
      className={cn("font-brifl text-xs leading-tight text-placeholder tabular-nums", className)}
    >
      {value.length} / {max}
    </span>
  );
}
