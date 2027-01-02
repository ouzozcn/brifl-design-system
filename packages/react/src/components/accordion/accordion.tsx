"use client";

import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { CaretDownIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type { ReactElement, ReactNode } from "react";

import { focusRing, foldingPanel } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type AccordionProps<Value = string> = WithClassName<BaseAccordion.Root.Props<Value>> & {
  /** Lets more than one part stay open. */
  multiple?: boolean;
};

/** A list of titles that open to show more. One part is open at a time, unless you set `multiple`. */
export function Accordion<Value = string>({ className, ...props }: AccordionProps<Value>): ReactElement {
  return (
    <BaseAccordion.Root
      data-slot="accordion"
      {...props}
      className={cn("w-full font-brifl text-sm text-foreground", className)}
    />
  );
}

export type AccordionItemProps = WithClassName<BaseAccordion.Item.Props>;

/** One title with its content. Its `value` identifies it in `defaultValue` of the Accordion. */
export function AccordionItem({ className, ...props }: AccordionItemProps): ReactElement {
  return (
    <BaseAccordion.Item data-slot="accordion-item" {...props} className={cn("border-b border-border", className)} />
  );
}

export interface AccordionTriggerProps extends WithClassName<BaseAccordion.Trigger.Props> {
  /** The level of the heading around the title. Choose the one that follows the heading above the accordion. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** Icon before the title. */
  startIcon?: ReactNode;
}

/** The title, which opens and closes the content. */
export function AccordionTrigger({
  headingLevel = 3,
  startIcon,
  className,
  children,
  ...props
}: AccordionTriggerProps): ReactElement {
  const Heading = `h${headingLevel}` as const;
  return (
    <BaseAccordion.Header data-slot="accordion-header" render={<Heading />} className="flex">
      <BaseAccordion.Trigger
        data-slot="accordion-trigger"
        {...props}
        className={cn(
          "group/accordion flex min-h-12 flex-1 cursor-pointer items-center gap-2.5 rounded-sm py-3 text-left leading-normal font-medium",
          "not-data-disabled:hover:text-accent-foreground data-disabled:cursor-not-allowed data-disabled:text-disabled-foreground",
          "transition-colors motion-reduce:transition-none",
          focusRing,
          "outline-offset-0",
          "[&_svg]:size-5 [&_svg]:shrink-0",
          className,
        )}
      >
        {startIcon}
        <span className="min-w-0 flex-1">{children}</span>
        <CaretDownIcon
          aria-hidden
          weight="bold"
          className="size-4! text-muted-foreground transition-transform group-data-panel-open/accordion:rotate-180 motion-reduce:transition-none"
        />
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
}

export type AccordionContentProps = WithClassName<BaseAccordion.Panel.Props>;

/** What the title opens. */
export function AccordionContent({ className, children, ...props }: AccordionContentProps): ReactElement {
  return (
    <BaseAccordion.Panel
      data-slot="accordion-content"
      {...props}
      className={cn(foldingPanel, "h-(--accordion-panel-height)")}
    >
      <div data-slot="accordion-content-inner" className={cn("pt-1 pb-4 leading-normal text-muted-foreground", className)}>
        {children}
      </div>
    </BaseAccordion.Panel>
  );
}
