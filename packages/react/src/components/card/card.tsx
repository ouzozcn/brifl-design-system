"use client";

import { useRender } from "@base-ui/react/use-render";
import { cn } from "cn";
import type { ComponentProps, ReactElement } from "react";

export type CardProps = ComponentProps<"div"> & {
  /** Renders another element, such as `<a href="…" />`. Links and buttons lift on hover. */
  render?: ReactElement;
};

export function Card({ render, className, ...props }: CardProps): ReactElement {
  return useRender({
    render,
    defaultTagName: "div",
    props: {
      "data-slot": "card",
      ...props,
      className: cn(
        "flex flex-col overflow-hidden rounded-xl border border-border bg-card text-left font-brifl text-sm leading-normal text-card-foreground shadow-raised",
        "[a&,button&]:cursor-pointer [a&,button&]:transition-shadow [a&,button&]:hover:shadow-soft",
        "outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring",
        className,
      ),
    } as Record<string, unknown>,
  });
}

/** The colored strip or picture at the top. Color it with classes such as `bg-brifl-secondary-10 text-brifl-ink`. */
export function CardMedia({ className, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div
      data-slot="card-media"
      {...props}
      className={cn(
        "flex h-16 shrink-0 items-center justify-center overflow-hidden bg-muted [&>img]:size-full [&>img]:object-cover [&>svg]:size-10",
        className,
      )}
    />
  );
}

export function CardContent({ className, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div data-slot="card-content" {...props} className={cn("flex flex-1 flex-col gap-2 p-4", className)} />
  );
}

export type CardTitleProps = ComponentProps<"h3"> & {
  /** Renders another heading level, such as `<h2 />`. */
  render?: ReactElement;
};

export function CardTitle({ render, className, ...props }: CardTitleProps): ReactElement {
  return useRender({
    render,
    defaultTagName: "h3",
    props: {
      "data-slot": "card-title",
      ...props,
      className: cn("text-base leading-tight font-medium", className),
    } as Record<string, unknown>,
  });
}

export function CardDescription({ className, ...props }: ComponentProps<"p">): ReactElement {
  return (
    <p
      data-slot="card-description"
      {...props}
      className={cn("text-sm leading-normal text-muted-foreground", className)}
    />
  );
}

export function CardFooter({ className, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div
      data-slot="card-footer"
      {...props}
      className={cn("flex flex-wrap items-center gap-2 px-4 pb-4", className)}
    />
  );
}
