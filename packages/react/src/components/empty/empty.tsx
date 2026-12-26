import { FileIcon, LockKeyIcon, PuzzlePieceIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type { ComponentProps, ReactElement, ReactNode } from "react";

export type EmptyVariant = "no-data" | "no-access" | "missing";

const icons = {
  "no-data": <FileIcon weight="fill" />,
  "no-access": <LockKeyIcon weight="fill" />,
  missing: <PuzzlePieceIcon weight="fill" />,
} satisfies Record<EmptyVariant, ReactNode>;

export interface EmptyProps extends ComponentProps<"div"> {
  /** Picks the picture: a page, a lock or a puzzle piece. */
  variant?: EmptyVariant;
  /** Replaces the picture. */
  icon?: ReactNode;
  /** What people can do about it, usually a small Button. */
  action?: ReactNode;
}

/** Takes the place of content when there is nothing to show, and says why. */
export function Empty({
  variant = "no-data",
  icon,
  action,
  className,
  children,
  ...props
}: EmptyProps): ReactElement {
  return (
    <div
      data-slot="empty"
      data-variant={variant}
      {...props}
      className={cn("flex flex-col items-center gap-4 text-center font-brifl", className)}
    >
      <div className="flex flex-col items-center gap-2">
        <span aria-hidden className="flex text-disabled-foreground/50 [&_svg]:size-20">
          {icon ?? icons[variant]}
        </span>
        <div className="text-base leading-tight text-placeholder">{children}</div>
      </div>
      {action}
    </div>
  );
}
