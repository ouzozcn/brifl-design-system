"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset";
import { Form as BaseForm } from "@base-ui/react/form";
import { CheckCircleIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { createContext, type ReactElement, type ReactNode, use, useEffect, useId, useState } from "react";

import type { WithClassName } from "../../lib/types";

/** Base UI throws when a description is not in a field, so FieldDescription has to know where it is. */
const InFieldContext = createContext(false);
const FieldsetDescriptionContext = createContext<((id: string | undefined) => void) | undefined>(undefined);

export type FormProps = WithClassName<BaseForm.Props>;

/** Stacks fields and shows their errors. Pass server errors through `errors`, keyed by field name. */
export function Form({ className, ...props }: FormProps): ReactElement {
  return <BaseForm data-slot="form" {...props} className={cn("flex flex-col gap-6", className)} />;
}

export interface FieldProps extends WithClassName<BaseField.Root.Props> {
  /** Gives the control a green outline and a note below it, for example once a username is confirmed as free. */
  success?: boolean;
  /** The note below a successful control. */
  successMessage?: ReactNode;
}

/** Connects a control with its label, help text and error. */
export function Field({ success, successMessage = "Looks good", className, children, ...props }: FieldProps): ReactElement {
  return (
    <BaseField.Root
      data-slot="field"
      data-success={success ? "" : undefined}
      {...props}
      className={cn("group/field flex w-full flex-col gap-1.5 font-brifl", className)}
    >
      <InFieldContext value={true}>{children}</InFieldContext>
      {success && (
        // A description, so that screen readers read it with the control.
        <BaseField.Description
          data-slot="field-success"
          className="flex items-center gap-1 text-xs leading-normal text-success-strong"
        >
          <CheckCircleIcon aria-hidden size={16} weight="fill" className="shrink-0" />
          {successMessage}
        </BaseField.Description>
      )}
    </BaseField.Root>
  );
}

export type FieldLabelProps = WithClassName<BaseField.Label.Props>;

/** Put a Checkbox, Radio or Switch inside the label to make the text clickable too. */
export function FieldLabel({ className, ...props }: FieldLabelProps): ReactElement {
  return (
    <BaseField.Label
      data-slot="field-label"
      {...props}
      className={cn(
        "flex w-fit items-center gap-2 font-brifl text-sm leading-tight font-medium text-foreground has-[[role=checkbox],[role=radio],[role=switch]]:font-normal",
        "data-disabled:text-muted-foreground",
        className,
      )}
    />
  );
}

export type FieldDescriptionProps = WithClassName<BaseField.Description.Props>;

/** Help text for the control of a Field, or for a whole Fieldset when it is not inside a Field. */
export function FieldDescription({ className, ...props }: FieldDescriptionProps): ReactElement {
  const Description = use(InFieldContext) ? BaseField.Description : GroupDescription;
  return (
    <Description
      data-slot="field-description"
      {...props}
      className={cn("text-xs leading-normal text-muted-foreground", className)}
    />
  );
}

/** Describes the fieldset around it. Without one it is only text. */
function GroupDescription({ id: idProp, ...props }: FieldDescriptionProps): ReactElement {
  const ownId = useId();
  const id = idProp ?? ownId;
  const describe = use(FieldsetDescriptionContext);
  useEffect(() => {
    describe?.(id);
    return () => describe?.(undefined);
  }, [describe, id]);
  return (
    // An empty field around it, so that `render`, `style` and the other props work as they do in a field.
    <BaseField.Root data-slot="fieldset-description" className="contents">
      <BaseField.Description id={id} {...props} />
    </BaseField.Root>
  );
}

export type FieldErrorProps = WithClassName<BaseField.Error.Props>;

/** Shows only while the field is invalid. Without children it shows the validation message. */
export function FieldError({ className, ...props }: FieldErrorProps): ReactElement {
  return (
    <BaseField.Error
      data-slot="field-error"
      {...props}
      className={cn(
        "text-xs leading-normal text-destructive-strong",
        className,
      )}
    />
  );
}

export type FieldItemProps = WithClassName<BaseField.Item.Props>;

/** One option of a checkbox or radio group, with its own label and help text. */
export function FieldItem({ className, ...props }: FieldItemProps): ReactElement {
  return (
    <BaseField.Item data-slot="field-item" {...props} className={cn("flex flex-col gap-1", className)} />
  );
}

export type FieldsetProps = WithClassName<BaseFieldset.Root.Props>;

/** Groups related fields under one title. */
export function Fieldset({ className, children, ...props }: FieldsetProps): ReactElement {
  const [descriptionId, setDescriptionId] = useState<string>();
  return (
    <BaseFieldset.Root
      data-slot="fieldset"
      aria-describedby={descriptionId}
      {...props}
      className={cn("flex min-w-0 flex-col gap-4 font-brifl", className)}
    >
      <FieldsetDescriptionContext value={setDescriptionId}>{children}</FieldsetDescriptionContext>
    </BaseFieldset.Root>
  );
}

export type FieldsetLegendProps = WithClassName<BaseFieldset.Legend.Props>;

export function FieldsetLegend({ className, ...props }: FieldsetLegendProps): ReactElement {
  return (
    <BaseFieldset.Legend
      data-slot="fieldset-legend"
      {...props}
      className={cn("text-sm leading-tight font-medium text-foreground", className)}
    />
  );
}
