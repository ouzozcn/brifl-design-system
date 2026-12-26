import type { ReactElement } from "react";

export function ButtonSpinner(): ReactElement {
  return (
    <span className="absolute inset-0 flex items-center justify-center" aria-hidden>
      <svg viewBox="0 0 24 24" fill="none" className="animate-spin">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" opacity="0.25" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </span>
  );
}
