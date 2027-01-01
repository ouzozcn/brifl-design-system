"use client";

import { Popover as BasePopover } from "@base-ui/react/popover";
import { cn } from "cn";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { focusRing } from "../../lib/styles";
import { PopoverContent } from "../popover";

export interface CitationProps {
  /** The number of the source in the SourceList. */
  number: number;
  /** The title of the source. */
  title: string;
  /** Opens the source. */
  href?: string;
  /** Where it is from, such as a website or a folder. */
  origin?: ReactNode;
  /** The words of the source that support the sentence. */
  children?: ReactNode;
  /** Names the button. Defaults to "Source", followed by the number and title. */
  label?: string;
}

/** A small number after a sentence. It opens what the sentence is based on. */
export function Citation({ number, title, href, origin, children, label = `Source ${number}, ${title}` }: CitationProps): ReactElement {
  return (
    <BasePopover.Root>
      <BasePopover.Trigger
        openOnHover
        // A line can always break before a real button. Before text it cannot, so the number stays with its sentence.
        nativeButton={false}
        render={<span />}
        data-slot="citation"
        aria-label={label}
        className={cn(
          "relative mx-0.5 inline cursor-pointer rounded-md bg-accent-strong px-1.5 py-[3px] font-brifl text-xs leading-none whitespace-nowrap font-medium text-accent-foreground tabular-nums",
          "transition-colors after:absolute after:-inset-0.5 hover:bg-accent-active data-popup-open:bg-primary data-popup-open:text-primary-foreground motion-reduce:transition-none pointer-coarse:after:-inset-2",
          focusRing,
          "outline-offset-1",
        )}
      >
        {number}
      </BasePopover.Trigger>
      <PopoverContent aria-label={label} className="flex w-72 flex-col gap-2 text-sm leading-normal">
        {origin && <span className="text-xs leading-tight text-muted-foreground">{origin}</span>}
        {href === undefined ? (
          <span className="font-medium">{title}</span>
        ) : (
          <a href={href} data-slot="citation-link" className={cn("rounded-sm font-medium text-accent-foreground underline decoration-1 underline-offset-3 hover:decoration-2", focusRing)}>
            {title}
          </a>
        )}
        {children && <blockquote data-slot="citation-quote" className="text-muted-foreground">{children}</blockquote>}
      </PopoverContent>
    </BasePopover.Root>
  );
}

export interface SourceListProps extends ComponentProps<"div"> {
  /** The heading above the list. */
  title?: string;
}

/** Everything a reply is based on, at its end. The order gives each Source its number. */
export function SourceList({ title = "Sources", className, children, ...props }: SourceListProps): ReactElement {
  return (
    <div role="group" data-slot="source-list" aria-label={title} {...props} className={cn("flex w-full flex-col gap-2 font-brifl", className)}>
      <h4 data-slot="source-list-title" className="text-xs leading-tight font-medium text-muted-foreground">{title}</h4>
      <ol data-slot="source-list-items" className="grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-2 [counter-reset:source]">
        {children}
      </ol>
    </div>
  );
}

export interface SourceProps extends Omit<ComponentProps<"li">, "title" | "children"> {
  /** The title of the source. */
  title: string;
  /** Opens the source. */
  href?: string;
  /** Where it is from, such as a website or a folder. */
  origin?: ReactNode;
}

/** One source in a SourceList. */
export function Source({ title, href, origin, className, ...props }: SourceProps): ReactElement {
  return (
    <li
      data-slot="source"
      {...props}
      className={cn(
        "relative flex min-w-0 items-start gap-2.5 rounded-lg border border-border bg-card p-[9px] text-sm leading-tight text-foreground [counter-increment:source]",
        "before:flex before:h-5 before:min-w-5 before:shrink-0 before:items-center before:justify-center before:rounded-md before:bg-accent-strong before:px-1 before:text-xs before:font-medium before:text-accent-foreground before:content-[counter(source)]",
        "has-[a]:hover:border-border-strong has-[a]:hover:bg-muted",
        "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-ring",
        className,
      )}
    >
      <span data-slot="source-text" className="flex min-w-0 flex-col gap-1 pt-0.5">
        {href === undefined ? (
          <span className="truncate">{title}</span>
        ) : (
          // The link covers the whole box.
          <a href={href} data-slot="source-link" className="truncate outline-none after:absolute after:inset-0">
            {title}
          </a>
        )}
        {origin && <span className="truncate text-xs text-muted-foreground">{origin}</span>}
      </span>
    </li>
  );
}
