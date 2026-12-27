"use client";

import { EyeIcon, EyeSlashIcon, LockIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { type ReactElement, useState } from "react";

import { focusRing } from "../../lib/styles";
import { InputGroup, InputGroupAddon, InputGroupInput } from "./input-group";
import type { InputProps } from "./input";

export interface PasswordInputProps extends Omit<InputProps, "type"> {
  /** Names the button that shows and hides the password. */
  toggleLabel?: string;
}

export function PasswordInput({
  toggleLabel = "Show password",
  autoComplete = "current-password",
  disabled,
  className,
  ...props
}: PasswordInputProps): ReactElement {
  const [shown, setShown] = useState(false);
  return (
    <InputGroup className={className}>
      <InputGroupAddon>
        <LockIcon aria-hidden />
      </InputGroupAddon>
      <InputGroupInput
        spellCheck={false}
        autoCapitalize="none"
        {...props}
        autoComplete={autoComplete}
        disabled={disabled}
        type={shown ? "text" : "password"}
      />
      <InputGroupAddon>
        <button
          type="button"
          data-slot="password-toggle"
          aria-label={toggleLabel}
          aria-pressed={shown}
          disabled={disabled}
          onClick={() => setShown(!shown)}
          className={cn(
            "relative -m-1 cursor-pointer rounded-sm p-1 pointer-coarse:after:absolute pointer-coarse:after:-inset-2 text-placeholder not-disabled:hover:text-foreground disabled:cursor-not-allowed",
            focusRing,
            "outline-offset-0",
          )}
        >
          {shown ? <EyeIcon aria-hidden /> : <EyeSlashIcon aria-hidden />}
        </button>
      </InputGroupAddon>
    </InputGroup>
  );
}
