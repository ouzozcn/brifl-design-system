"use client";

import { cn } from "cn";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { Card, CardDescription, CardTitle } from "../card";
import { ListItemMedia } from "../list";

export interface TemplateCardProps extends Omit<ComponentProps<"div">, "children"> {
  /** The name of the template. */
  name: string;
  /** The level of the heading with the name. */
  headingLevel?: 2 | 3 | 4;
  /** An icon, which gets a colored square. */
  icon?: ReactNode;
  /** The colors of that square, such as `bg-brifl-secondary-10 text-brifl-ink`. */
  iconClassName?: string;
  /** When to use the template, in a sentence. */
  description?: ReactNode;
  /** A line under the description, such as the number of likes. Icons in it are 16 px. */
  detail?: ReactNode;
  /** The buttons, usually small ones. They stay at the bottom when cards next to each other are higher. */
  actions?: ReactNode;
}

/** Something people can start from, such as a template for a form. In a grid, the cards get the same height. */
export function TemplateCard({
  name,
  headingLevel = 3,
  icon,
  iconClassName,
  description,
  detail,
  actions,
  className,
  ...props
}: TemplateCardProps): ReactElement {
  const Heading = `h${headingLevel}` as const;

  return (
    <Card data-slot="template-card" {...props} className={cn("w-full gap-3 p-4", className)}>
      <div className="flex items-center gap-3">
        {icon && (
          <ListItemMedia aria-hidden className={cn("size-10", iconClassName)}>
            {icon}
          </ListItemMedia>
        )}
        <CardTitle className="min-w-0 wrap-break-word" render={<Heading />}>
          {name}
        </CardTitle>
      </div>
      {description && <CardDescription>{description}</CardDescription>}
      {detail && (
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground [&_svg]:size-4">{detail}</div>
      )}
      {actions && (
        <div data-slot="template-card-actions" className="mt-auto flex flex-wrap gap-2 pt-1">
          {actions}
        </div>
      )}
    </Card>
  );
}
