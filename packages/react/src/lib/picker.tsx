"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { cn } from "cn";
import { type ReactElement, type ReactNode, useId } from "react";

import { PopoverContent } from "../components/popover";
import { triggerBox } from "./styles";

export interface PickerProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  slot: string;
  icon: ReactNode;
  /** What the field shows. */
  text: ReactNode;
  /** The value that a form sends. */
  formValue: string;
  name?: string;
  disabled?: boolean;
  id?: string;
  "aria-label"?: string;
  /** Names the popup when there is no label. */
  popupLabel: string;
  popupClassName: string;
  className: string;
  children: ReactNode;
}

/** The field and popup that DatePicker, DateRangePicker and TimePicker share. */
export function Picker({
  open,
  onOpenChange,
  slot,
  icon,
  text,
  formValue,
  name,
  disabled,
  id,
  "aria-label": label,
  popupLabel,
  popupClassName,
  className,
  children,
}: PickerProps): ReactElement {
  const labelId = useId();
  const textId = useId();
  return (
    <BasePopover.Root open={open} onOpenChange={onOpenChange}>
      <BaseField.Control
        // Field.Control connects the button to the label, help text and error of a Field.
        id={id}
        name={name}
        disabled={disabled}
        value={formValue}
        render={({ "aria-labelledby": fieldLabelId, ...props }) => (
          <BasePopover.Trigger
            {...(props as BasePopover.Trigger.Props)}
            data-slot={slot}
            disabled={disabled}
            // The name holds the value too. A label alone would hide it from screen readers.
            aria-labelledby={`${label ? labelId : (fieldLabelId ?? "")} ${textId}`.trim()}
          >
            {icon}
            {label && (
              <span id={labelId} hidden>
                {label}
              </span>
            )}
            <span id={textId} className="flex min-w-0 flex-1 items-center gap-1 tabular-nums">
              {text}
            </span>
          </BasePopover.Trigger>
        )}
        className={cn(
          triggerBox,
          "gap-2 border-input bg-background px-[11px] not-data-disabled:not-data-popup-open:hover:border-foreground/70",
          "data-invalid:border-destructive-strong data-invalid:focus-visible:outline-destructive-strong",
          "[&>svg]:text-placeholder data-filled:[&>svg]:text-foreground data-popup-open:[&>svg]:text-foreground",
          className,
        )}
      />
      {name && !disabled && <input type="hidden" name={name} value={formValue} />}
      <PopoverContent aria-label={label ?? popupLabel} className={popupClassName}>
        {children}
      </PopoverContent>
    </BasePopover.Root>
  );
}
