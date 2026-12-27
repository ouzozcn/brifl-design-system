"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { cn } from "cn";
import type { ComponentProps, ReactElement } from "react";

import { fieldBox } from "../../lib/styles";

export interface TextareaProps
  extends Omit<ComponentProps<"textarea">, "value" | "defaultValue"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export function Textarea({
  value,
  defaultValue,
  onValueChange,
  disabled,
  name,
  className,
  ...props
}: TextareaProps): ReactElement {
  return (
    <BaseField.Control
      data-slot="textarea"
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange && ((next) => onValueChange(next))}
      disabled={disabled}
      name={name}
      render={<textarea {...props} />}
      className={cn(
        fieldBox,
        "block min-h-24 resize-y px-[11px] py-[9px] leading-normal placeholder:text-placeholder",
        "not-data-disabled:not-focus:hover:border-foreground/70",
        "outline-1 outline-transparent focus:border-ring focus:outline-ring",
        "data-invalid:border-destructive-strong data-invalid:focus:outline-destructive-strong",
        "data-disabled:cursor-not-allowed data-disabled:resize-none data-disabled:border-border data-disabled:bg-disabled data-disabled:text-muted-foreground",
        className,
      )}
    />
  );
}
