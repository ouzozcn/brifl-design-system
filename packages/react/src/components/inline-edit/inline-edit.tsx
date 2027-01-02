"use client";

import { CheckIcon, XIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { type FocusEvent, type KeyboardEvent, type ReactElement, useRef, useState } from "react";

import { focusRing } from "../../lib/styles";
import { Input } from "../input";

export interface InlineEditProps {
  /** Says what the text is, such as "Brief name". */
  "aria-label": string;
  value?: string;
  defaultValue?: string;
  /** Called with the new text when people save it. */
  onValueChange?: (value: string) => void;
  /** Shown while there is no text. */
  placeholder?: string;
  /**
   * Shows buttons to save and cancel. Without them, leaving the field saves. Enter always saves and Esc always
   * cancels.
   */
  buttons?: boolean;
  /** `md` is 40 px high. `sm` fits in a line of text or a ChoiceField. */
  size?: "md" | "sm";
  disabled?: boolean;
  /** The most characters people can type. */
  maxLength?: number;
  /** Names the save button. */
  saveLabel?: string;
  /** Names the cancel button. */
  cancelLabel?: string;
  className?: string;
}

/** Text that turns into a field when people click it, so they can edit it in place. */
export function InlineEdit({
  "aria-label": label,
  value: valueProp,
  defaultValue = "",
  onValueChange,
  placeholder = "Click to enter a text",
  buttons = true,
  size = "md",
  disabled = false,
  maxLength,
  saveLabel = "Save",
  cancelLabel = "Cancel",
  className,
}: InlineEditProps): ReactElement {
  const [ownValue, setOwnValue] = useState(defaultValue);
  const value = valueProp ?? ownValue;
  const [draft, setDraft] = useState<string>();
  const trigger = useRef<HTMLButtonElement>(null);
  // Focus goes back to the text after Enter, Esc or a button, but not when people click elsewhere.
  const returnFocus = useRef(false);
  const showButtons = buttons && size === "md";

  const close = (save: boolean, focus: boolean) => {
    returnFocus.current = focus;
    if (save && draft !== undefined && draft !== value) {
      setOwnValue(draft);
      onValueChange?.(draft);
    }
    setDraft(undefined);
  };

  if (draft === undefined) {
    return (
      <button
        ref={(element) => {
          trigger.current = element;
          if (element && returnFocus.current) {
            returnFocus.current = false;
            element.focus();
          }
        }}
        type="button"
        data-slot="inline-edit"
        aria-label={`${label}: ${value || placeholder}`}
        disabled={disabled}
        onClick={() => setDraft(value)}
        className={cn(
          "max-w-full cursor-text truncate rounded-lg border border-transparent text-left font-brifl text-sm leading-tight text-foreground",
          "transition-colors not-disabled:hover:bg-accent motion-reduce:transition-none",
          "disabled:cursor-not-allowed disabled:text-muted-foreground",
          focusRing,
          size === "md" ? "h-10 px-[11px]" : "h-7 rounded-sm px-[3px]",
          !value && "text-placeholder",
          className,
        )}
      >
        {value || placeholder}
      </button>
    );
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      // Inside a form, Enter saves the text and does not send the form.
      event.preventDefault();
      close(true, true);
    } else if (event.key === "Escape") {
      // Inside a Dialog, Esc cancels the edit and does not close the Dialog.
      event.stopPropagation();
      close(false, true);
    }
  };
  const field = (
    <Input
      // People just asked to edit this text, so the focus belongs here.
      // oxlint-disable-next-line jsx-a11y/no-autofocus
      autoFocus
      aria-label={label}
      value={draft}
      maxLength={maxLength}
      placeholder={placeholder}
      onValueChange={setDraft}
      onFocus={(event: FocusEvent<HTMLInputElement>) => event.currentTarget.select()}
      onBlur={showButtons ? undefined : () => close(true, false)}
      onKeyDown={onKeyDown}
      className={cn(
        size === "sm" && "h-7 rounded-sm bg-accent px-[3px]",
        !showButtons && className,
      )}
    />
  );
  if (!showButtons) return field;

  const button = cn(
    "flex size-8 cursor-pointer pointer-coarse:size-10 items-center justify-center rounded-lg transition-colors hover:bg-accent motion-reduce:transition-none",
    focusRing,
  );
  return (
    <div data-slot="inline-edit" className={cn("flex w-full flex-col items-end gap-2", className)}>
      {field}
      <div className="flex gap-2">
        <button
          data-slot="inline-edit-cancel"
          type="button"
          aria-label={cancelLabel}
          onClick={() => close(false, true)}
          className={cn(button, "text-destructive-strong")}
        >
          <XIcon aria-hidden size={20} />
        </button>
        <button
          data-slot="inline-edit-save"
          type="button"
          aria-label={saveLabel}
          onClick={() => close(true, true)}
          className={cn(button, "text-success-strong")}
        >
          <CheckIcon aria-hidden size={20} />
        </button>
      </div>
    </div>
  );
}
