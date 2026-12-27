"use client";

import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { UserIcon } from "@phosphor-icons/react";
import { cva } from "class-variance-authority";
import { cn } from "cn";
import { Children, type ComponentProps, type ReactElement } from "react";

export type AvatarSize = "sm" | "md" | "lg";
export type AvatarStatus = "online" | "notification";

export type AvatarColor =
  | "teal"
  | "indigo"
  | "peach"
  | "lime"
  | "rose"
  | "aqua"
  | "navy"
  | "violet"
  | "coral"
  | "amber"
  | "ice"
  | "lemon";

// The secondary palette from Figma, each with the text color that stays readable on it.
// No text color is readable enough on its teal and coral, so those two are a lighter and a darker shade.
const colors = {
  teal: "bg-brifl-teal text-foreground",
  indigo: "bg-brifl-secondary-2 text-white",
  peach: "bg-brifl-secondary-3 text-foreground",
  lime: "bg-brifl-secondary-4 text-foreground",
  rose: "bg-brifl-secondary-5 text-foreground",
  aqua: "bg-brifl-secondary-6 text-foreground",
  navy: "bg-brifl-secondary-7 text-white",
  violet: "bg-brifl-secondary-8 text-white",
  coral: "bg-brifl-coral text-white",
  amber: "bg-brifl-secondary-10 text-foreground",
  ice: "bg-brifl-secondary-11 text-foreground",
  lemon: "bg-brifl-secondary-12 text-foreground",
} satisfies Record<AvatarColor, string>;

const colorNames = Object.keys(colors) as AvatarColor[];

const circleVariants = cva(
  "flex size-full items-center justify-center overflow-hidden rounded-full font-brifl leading-none font-medium select-none",
  {
    variants: {
      size: {
        sm: "text-[0.625rem] [&_svg]:size-4",
        md: "text-sm leading-none [&_svg]:size-6",
        lg: "text-lg leading-none [&_svg]:size-10",
      },
    },
  },
);

const sizes = { sm: "size-6", md: "size-10", lg: "size-14" } satisfies Record<AvatarSize, string>;

const statuses = {
  online: { label: "online", className: "right-0 bottom-0 bg-success-strong" },
  notification: { label: "new notification", className: "top-0 right-0 bg-destructive" },
} satisfies Record<AvatarStatus, { label: string; className: string }>;

export interface AvatarProps extends Omit<ComponentProps<"span">, "color" | "children"> {
  /** Read by screen readers. Also gives the initials and the color when there is no image. */
  name?: string;
  /** Shown once it has loaded. Until then, or if it fails, the initials show. */
  src?: string;
  /** Replaces the initials taken from `name`. */
  initials?: string;
  /** `sm` is 24 px, `md` is 40 px, `lg` is 56 px. */
  size?: AvatarSize;
  /** The background of the initials. Without it, the color comes from `name`. */
  color?: AvatarColor;
  /** A dot on the edge. */
  status?: AvatarStatus;
  /** What screen readers say about the dot. */
  statusLabel?: string;
}

export function Avatar({
  name,
  src,
  initials = name && getInitials(name),
  size = "md",
  color = getColor(name),
  status,
  statusLabel = status && statuses[status].label,
  className,
  ...props
}: AvatarProps): ReactElement {
  const label = [name, statusLabel].filter(Boolean).join(", ");
  return (
    <span
      data-slot="avatar"
      data-size={size}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      {...props}
      className={cn("relative inline-flex shrink-0 rounded-full", sizes[size], className)}
    >
      <BaseAvatar.Root
        data-slot="avatar-circle"
        className={cn(
          circleVariants({ size }),
          size === "lg" && initials?.length === 1 && "text-2xl leading-none",
          colors[color],
        )}
      >
        {src && (
          <BaseAvatar.Image data-slot="avatar-image" src={src} alt="" className="size-full object-cover" />
        )}
        <BaseAvatar.Fallback data-slot="avatar-fallback" className="flex">
          {initials || <UserIcon aria-hidden />}
        </BaseAvatar.Fallback>
      </BaseAvatar.Root>
      {status && (
        <span
          data-slot="avatar-status"
          className={cn(
            "absolute rounded-full ring-2 ring-background",
            size === "lg" ? "size-3" : size === "md" ? "size-2.5" : "size-1.5",
            statuses[status].className,
          )}
        />
      )}
    </span>
  );
}

export interface AvatarGroupProps extends ComponentProps<"div"> {
  /** Shows this many avatars, and the number left out in a last circle. */
  max?: number;
  /** Use the size of the avatars inside. */
  size?: AvatarSize;
}

/** Overlaps a row of avatars. Give it an `aria-label`, such as "Editors". */
export function AvatarGroup({
  max = Number.POSITIVE_INFINITY,
  size = "md",
  className,
  children,
  ...props
}: AvatarGroupProps): ReactElement {
  const avatars = Children.toArray(children);
  const hidden = Math.max(0, avatars.length - max);
  return (
    <div
      role="group"
      data-slot="avatar-group"
      {...props}
      className={cn(
        "flex w-fit *:ring-2 *:ring-background",
        size === "sm" ? "-space-x-1" : size === "md" ? "-space-x-2" : "-space-x-3",
        className,
      )}
    >
      {hidden ? avatars.slice(0, max) : avatars}
      {hidden > 0 && (
        <span
          data-slot="avatar-group-count"
          className={cn("relative inline-flex shrink-0 rounded-full", sizes[size])}
        >
          <span className={cn(circleVariants({ size }), "bg-muted text-muted-foreground", size === "md" && "text-sm")}>
            +{hidden}
          </span>
        </span>
      )}
    </div>
  );
}

function getInitials(name: string) {
  const words = name.trim().split(/\s+/);
  const picked = words.length > 1 ? [words[0], words.at(-1)] : [words[0]];
  return picked.map((word) => [...(word ?? "")][0]?.toLocaleUpperCase() ?? "").join("");
}

/** The same name always gets the same color. */
function getColor(name = ""): AvatarColor {
  let hash = 0;
  for (const character of name) hash = (hash * 31 + (character.codePointAt(0) ?? 0)) % 1_000_003;
  return colorNames[hash % colorNames.length] ?? "teal";
}
