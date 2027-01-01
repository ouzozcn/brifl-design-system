"use client";

import { cn } from "cn";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { focusRing } from "../../lib/styles";

export type SuggestionListProps = ComponentProps<"ul">;

/** A few things people can ask, before the first message or after a reply. */
export function SuggestionList({ className, children, ...props }: SuggestionListProps): ReactElement {
  return (
    <ul
      aria-label="Suggestions"
      data-slot="suggestion-list"
      {...props}
      className={cn("flex w-full list-none flex-wrap gap-2", className)}
    >
      {children}
    </ul>
  );
}

export interface SuggestionProps extends ComponentProps<"button"> {
  /** An icon before the text. */
  icon?: ReactNode;
  /** The request, worded as the person would say it. */
  children: ReactNode;
}

/** One request. It can send the text, or put it in the PromptInput so people can change it first. */
export function Suggestion({ icon, className, children, ...props }: SuggestionProps): ReactElement {
  return (
    <li data-slot="suggestion-item" className="flex max-w-full">
      <button
        type="button"
        data-slot="suggestion"
        {...props}
        className={cn(
          "flex min-h-9 max-w-full cursor-pointer items-center gap-2 rounded-lg border border-border-strong bg-background px-[11px] py-1.5 text-left font-brifl text-sm leading-tight text-foreground",
          "transition-colors hover:bg-muted active:bg-border disabled:cursor-not-allowed disabled:border-border disabled:text-disabled-foreground motion-reduce:transition-none pointer-coarse:min-h-11",
          "[&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-accent-foreground disabled:[&_svg]:text-disabled-foreground",
          focusRing,
          className,
        )}
      >
        {icon}
        {children}
      </button>
    </li>
  );
}
