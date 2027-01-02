"use client";

import { Slider as BaseSlider } from "@base-ui/react/slider";
import { cn } from "cn";
import type { ReactElement } from "react";

import type { WithClassName } from "../../lib/types";

export type SliderProps<Value extends number | readonly number[]> = Omit<
  WithClassName<BaseSlider.Root.Props<Value>>,
  "children" | "orientation"
> & {
  /** Names each handle, for a range with two values. */
  thumbLabels?: readonly string[];
};

/** Lets people drag to a value that does not have to be exact. Pass two numbers to choose a start and an end. */
export function Slider<Value extends number | readonly number[]>({
  thumbLabels,
  "aria-label": label,
  className,
  ...props
}: SliderProps<Value>): ReactElement {
  const values = props.value ?? props.defaultValue;
  const count = Array.isArray(values) ? values.length : 1;
  return (
    <BaseSlider.Root
      data-slot="slider"
      thumbAlignment="edge"
      aria-label={count > 1 ? label : undefined}
      {...props}
      className={cn("group/slider w-full", className)}
    >
      <BaseSlider.Control data-slot="slider-control" className="flex h-8 cursor-pointer pointer-coarse:h-11 touch-none items-center select-none data-disabled:cursor-not-allowed">
        <BaseSlider.Track data-slot="slider-track" className="h-1.5 w-full rounded-full bg-border forced-colors:border">
          <BaseSlider.Indicator data-slot="slider-indicator" className="rounded-full bg-accent-foreground data-disabled:bg-disabled-foreground forced-colors:bg-[Highlight]" />
          {Array.from({ length: count }, (_, index) => (
            <BaseSlider.Thumb
              data-slot="slider-thumb"
              key={index}
              index={index}
              aria-label={thumbLabels?.[index] ?? (count === 1 ? label : undefined)}
              className={cn(
                "size-5 rounded-full border-2 border-accent-foreground bg-background shadow-soft",
                "outline-offset-2 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring",
                "data-disabled:border-disabled-foreground",
              )}
            />
          ))}
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}
