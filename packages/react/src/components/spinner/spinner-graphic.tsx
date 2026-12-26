import { cn } from "cn";
import type { ReactElement } from "react";

/** The spinning ring on its own, for components that already announce that they are busy. */
export function SpinnerGraphic({ className }: { className?: string }): ReactElement {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={cn("animate-spin motion-reduce:[animation-duration:3s]", className)}
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" opacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
