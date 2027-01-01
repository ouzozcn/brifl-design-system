"use client";

import { Slider } from "@base-ui/react/slider";
import { cn } from "cn";
import type { ReactElement } from "react";

import type { WithClassName } from "../../lib/types";

export type RangeProps<Value extends number | readonly number[]> = Omit<
  WithClassName<Slider.Root.Props<Value>>,
  "children" | "orientation"
> & {
  /** Names each handle, for a range with two values. */
  thumbLabels?: readonly string[];
};

/** Lets people drag to a value that does not have to be exact. Pass two numbers to choose a start and an end. */
export function Range<Value extends number | readonly number[]>({
  thumbLabels,
  "aria-label": label,
  className,
  ...props
}: RangeProps<Value>): ReactElement {
  const values = props.value ?? props.defaultValue;
  const count = Array.isArray(values) ? values.length : 1;
  return (
    <Slider.Root
      data-slot="range"
      thumbAlignment="edge"
      aria-label={count > 1 ? label : undefined}
      {...props}
      className={cn("group/range w-full", className)}
    >
      <Slider.Control data-slot="range-control" className="flex h-8 cursor-pointer pointer-coarse:h-11 touch-none items-center select-none data-disabled:cursor-not-allowed">
        <Slider.Track data-slot="range-track" className="h-1.5 w-full rounded-full bg-border forced-colors:border">
          <Slider.Indicator data-slot="range-indicator" className="rounded-full bg-primary data-disabled:bg-disabled-foreground forced-colors:bg-[Highlight]" />
          {Array.from({ length: count }, (_, index) => (
            <Slider.Thumb
              data-slot="range-thumb"
              key={index}
              index={index}
              aria-label={thumbLabels?.[index] ?? (count === 1 ? label : undefined)}
              className={cn(
                "size-5 rounded-full border-2 border-primary bg-background shadow-soft",
                "transition-colors hover:border-primary data-dragging:border-primary motion-reduce:transition-none",
                "outline-offset-2 has-[:focus-visible]:border-primary has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring",
                "data-disabled:border-disabled-foreground",
              )}
            />
          ))}
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}
