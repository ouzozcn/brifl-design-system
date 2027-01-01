"use client";

import { CheckIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { type ComponentProps, type ReactElement, type ReactNode, useId } from "react";

import { Card, CardTitle } from "../card";

export interface PricingCardProps extends Omit<ComponentProps<"div">, "children"> {
  /** The name of the plan. */
  name: string;
  /** The level of the heading with the name. */
  headingLevel?: 2 | 3 | 4;
  /** A short label next to the name, usually a Tag such as “Most popular”. */
  badge?: ReactNode;
  /** Who the plan is for. */
  description?: ReactNode;
  /** The price with its currency, such as `$20`, or a word such as `Free`. */
  price: ReactNode;
  /** What the price covers, such as “per month”. */
  period?: ReactNode;
  /** The Button that picks the plan, or a few words when people already have it. */
  action?: ReactNode;
  /** A line above the features, such as “Everything in Free, plus:”. */
  featuresTitle?: ReactNode;
  /** What the plan includes. */
  features: ReactNode[];
}

/** One plan, with its price and what it includes. In a grid, the cards get the same height. */
export function PricingCard({
  name,
  headingLevel = 3,
  badge,
  description,
  price,
  period,
  action,
  featuresTitle,
  features,
  className,
  ...props
}: PricingCardProps): ReactElement {
  const id = useId();
  const Heading = `h${headingLevel}` as const;

  return (
    <Card
      data-slot="pricing-card"
      role="group"
      aria-labelledby={`${id}-name`}
      {...props}
      className={cn("w-full gap-6 p-5 sm:p-6", className)}
    >
      <div className="flex flex-col gap-1.5">
        <div className="flex min-h-8 flex-wrap items-center gap-x-3 gap-y-1">
          <CardTitle id={`${id}-name`} className="text-2xl" render={<Heading />}>
            {name}
          </CardTitle>
          {badge}
        </div>
        {description && (
          <p data-slot="pricing-card-description" className="text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {/* As high as a price with a period, so the buttons of all plans line up. */}
      <div data-slot="pricing-card-price" className="flex min-h-21 flex-col items-center justify-center gap-1 text-center">
        <p data-slot="pricing-card-amount" className="text-5xl font-light tabular-nums">
          {price}
        </p>
        {period && (
          <p data-slot="pricing-card-period" className="text-muted-foreground">
            {period}
          </p>
        )}
      </div>
      {action && (
        <div className="flex min-h-10 items-center justify-center font-medium text-accent-foreground *:data-[slot=button]:w-full">
          {action}
        </div>
      )}
      <div className="flex flex-col gap-3">
        {featuresTitle && (
          <p data-slot="pricing-card-features-title" id={`${id}-features`}>
            {featuresTitle}
          </p>
        )}
        <ul
          data-slot="pricing-card-features"
          aria-labelledby={featuresTitle ? `${id}-features` : `${id}-name`}
          className="flex list-none flex-col gap-3"
        >
          {features.map((feature, index) => (
            // The features of a plan do not move, so their place is a good key.
            <li key={index} className="flex gap-2.5">
              <CheckIcon aria-hidden weight="bold" className="mt-0.5 size-4 shrink-0 text-accent-foreground" />
              <span className="min-w-0 wrap-break-word">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
