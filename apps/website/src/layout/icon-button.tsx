import type { ComponentProps } from "react";

/** The small, quiet icon button of the website itself. */
export function SiteIconButton({ className = "", ...props }: ComponentProps<"button"> & { "aria-label": string }) {
  return (
    <button
      type="button"
      {...props}
      className={`focusable flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-quiet transition-colors hover:bg-panel hover:text-ink ${className}`}
    />
  );
}
