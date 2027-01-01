"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { cn } from "cn";
import { type ReactElement, type ReactNode, useState } from "react";

export interface CodeInputProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** A bar above the code, for example with a language Select and an upload button. */
  header?: ReactNode;
  /** Colors the code. Return the same text, wrapped in elements from a highlighter such as Shiki or Prism. */
  highlight?: (code: string) => ReactNode;
  /** The field grows with the code, but never gets shorter than this many lines. */
  minLines?: number;
  placeholder?: string;
  name?: string;
  disabled?: boolean;
  /** Shows code that people can select but not change. */
  readOnly?: boolean;
  required?: boolean;
  "aria-label"?: string;
  className?: string;
}

/** A dark field for code, with line numbers. Long lines scroll sideways. */
export function CodeInput({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  header,
  highlight,
  minLines = 3,
  placeholder = "Paste your code...",
  name,
  disabled,
  readOnly,
  required,
  "aria-label": label,
  className,
}: CodeInputProps): ReactElement {
  const [ownValue, setOwnValue] = useState(defaultValue);
  const value = valueProp ?? ownValue;
  const lines = Math.max(value.split("\n").length, minLines);
  // Phones zoom into a field with text under 16 px.
  // The visible code and the see-through textarea on top of it must break and space text the same way.
  const text = "p-0 font-mono text-base leading-6 sm:text-sm whitespace-pre [tab-size:2]";
  return (
    <div
      data-slot="code-input"
      className={cn(
        "w-full overflow-hidden rounded-lg bg-brifl-secondary-7 font-brifl text-sm leading-tight text-white",
        "outline-offset-2 has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:outline-ring",
        disabled && "opacity-60",
        className,
      )}
    >
      {header && (
        <div data-slot="code-input-header" className="flex min-h-12 items-center justify-between gap-4 border-b border-white/50 px-4">{header}</div>
      )}
      <div data-slot="code-input-body" className="flex max-h-120 overflow-auto py-3">
        <div data-slot="code-input-lines" aria-hidden className="sticky left-0 z-1 w-12 shrink-0 bg-inherit pl-4 text-white/70 select-none">
          {Array.from({ length: lines }, (_, index) => (
            <div key={index} className="font-mono text-base leading-6 sm:text-sm">
              {index + 1}
            </div>
          ))}
        </div>
        <div className="relative min-w-0 flex-1">
          <div data-slot="code-input-text" aria-hidden className={cn(text, "min-h-full w-max min-w-full pr-4", !value && "text-brifl-secondary-4")}>
            {value ? (highlight?.(value) ?? value) : placeholder}
            {/* An empty last line has no height of its own. */}
            {"\n "}
          </div>
          <BaseField.Control
            data-slot="code-input-control"
            aria-label={label}
            value={value}
            onValueChange={(next) => {
              setOwnValue(next);
              onValueChange?.(next);
            }}
            name={name}
            disabled={disabled}
            required={required}
            render={
              <textarea
                readOnly={readOnly}
                wrap="off"
                spellCheck={false}
                autoCapitalize="none"
                autoComplete="off"
                autoCorrect="off"
              />
            }
            className={cn(
              text,
              "absolute inset-0 size-full resize-none overflow-hidden bg-transparent text-transparent caret-white outline-none selection:bg-white/30 selection:text-transparent",
            )}
          />
        </div>
      </div>
    </div>
  );
}
