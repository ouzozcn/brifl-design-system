import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, userEvent } from "storybook/test";

import {
  Button,
  Checkbox,
  CheckboxGroup,
  ChoiceField,
  Field,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  Form,
  InlineEdit,
  Input,
  Radio,
  RadioGroup,
  Switch,
} from "../..";

const meta = {
  title: "Components/Form",
  component: Field,
  subcomponents: { Form, FieldLabel, FieldDescription, FieldError, FieldItem, Fieldset, FieldsetLegend, ChoiceField },
  decorators: [
    (Story) => (
      <div className="w-102">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithTitle: Story = {
  render: (args) => (
    <Field {...args}>
      <FieldLabel>Form Title Goes Here</FieldLabel>
      <Input placeholder="This is a basic text field" />
    </Field>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByText("Form Title Goes Here"));
    await expect(canvas.getByRole("textbox", { name: "Form Title Goes Here" })).toHaveFocus();
  },
};

/** New in code: Figma has no help text. */
export const WithDescription: Story = {
  render: (args) => (
    <Field {...args}>
      <FieldLabel>Brief name</FieldLabel>
      <Input />
      <FieldDescription>People you share the brief with see this name.</FieldDescription>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox")).toHaveAccessibleDescription(
      "People you share the brief with see this name.",
    );
  },
};

export const Invalid: Story = {
  args: { invalid: true },
  render: (args) => (
    <Field {...args}>
      <FieldLabel>E-mail address</FieldLabel>
      <Input type="email" defaultValue="smartsquirel@thatsagooddomain.com" />
      <FieldError match>User did not found</FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox");
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveAccessibleDescription(/User did not found/);
  },
};

export const Success: Story = {
  args: { success: true },
  render: (args) => (
    <Field {...args}>
      <FieldLabel>E-mail address</FieldLabel>
      <Input type="email" defaultValue="smartsquirel@thatsagooddomain.com" />
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox")).toHaveAccessibleDescription("Looks good");
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <Field {...args}>
      <FieldLabel>Workspace</FieldLabel>
      <Input defaultValue="Can’t edit this" />
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox")).toBeDisabled();
  },
};

/** Put a choice inside its label. The text is then part of the click area. */
export const Choices: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <Fieldset>
        <FieldsetLegend>Deliverables</FieldsetLegend>
        <Field name="deliverables">
          <CheckboxGroup defaultValue={["guide"]}>
            <FieldItem>
              <FieldLabel>
                <Checkbox value="guide" /> Brandbook guide
              </FieldLabel>
            </FieldItem>
            <FieldItem>
              <FieldLabel>
                <Checkbox value="source" /> Source files
              </FieldLabel>
              <FieldDescription className="pl-7">For example .ai, .psd or .fig</FieldDescription>
            </FieldItem>
          </CheckboxGroup>
        </Field>
      </Fieldset>
      <Field name="visibility">
        <Fieldset render={<RadioGroup defaultValue="team" />}>
          <FieldsetLegend>Who can see it</FieldsetLegend>
          <FieldItem>
            <FieldLabel>
              <Radio value="team" /> My team
            </FieldLabel>
          </FieldItem>
          <FieldItem>
            <FieldLabel>
              <Radio value="link" /> Anyone with the link
            </FieldLabel>
          </FieldItem>
        </Fieldset>
      </Field>
      <Field name="required">
        <FieldLabel>
          <Switch /> Required
        </FieldLabel>
      </Field>
    </div>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByText("Source files"));
    await expect(canvas.getByRole("checkbox", { name: "Source files" })).toBeChecked();
    await expect(canvas.getByRole("radiogroup", { name: "Who can see it" })).toBeVisible();
    await userEvent.click(canvas.getByText("Anyone with the link"));
    await expect(canvas.getByRole("radio", { name: "Anyone with the link" })).toBeChecked();
    await userEvent.click(canvas.getByText("Required"));
    await expect(canvas.getByRole("switch", { name: "Required" })).toBeChecked();
  },
};

/** Empty and malformed fields are reported on submit, and focus moves to the first one. */
/** A description that is not in a Field is about the whole Fieldset. */
export const GroupDescription: Story = {
  render: () => (
    <Fieldset>
      <FieldsetLegend>Comments</FieldsetLegend>
      <FieldDescription>When someone answers on your brief.</FieldDescription>
      <Field>
        <FieldLabel>
          <Switch />
          Email
        </FieldLabel>
        <FieldDescription>To your work address.</FieldDescription>
      </Field>
    </Fieldset>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("group", { name: "Comments" })).toHaveAccessibleDescription(
      "When someone answers on your brief.",
    );
    await expect(canvas.getByRole("switch", { name: "Email" })).toHaveAccessibleDescription("To your work address.");
  },
};

export const Validation: Story = {
  render: function Validation() {
    const [saved, setSaved] = useState("");
    return (
      <Form onFormSubmit={(values) => setSaved(String(values.email))}>
        <Field name="name">
          <FieldLabel>Name</FieldLabel>
          <Input required />
          <FieldError match="valueMissing">Enter your name</FieldError>
        </Field>
        <Field name="email">
          <FieldLabel>E-mail address</FieldLabel>
          <Input type="email" required />
          <FieldError match="valueMissing">Enter your e-mail address</FieldError>
          <FieldError match="typeMismatch">Enter an address like name@example.com</FieldError>
        </Field>
        <Button type="submit" className="self-start">
          Save
        </Button>
        <p role="status">{saved && `Saved ${saved}`}</p>
      </Form>
    );
  },
  play: async ({ canvas }) => {
    const save = canvas.getByRole("button", { name: "Save" });
    await userEvent.click(save);
    await expect(await canvas.findByText("Enter your name")).toBeVisible();
    await expect(canvas.getByRole("textbox", { name: "Name" })).toHaveFocus();
    await userEvent.keyboard("Clara");
    await userEvent.type(canvas.getByRole("textbox", { name: "E-mail address" }), "clara@example.com");
    await userEvent.click(save);
    await expect(await canvas.findByText("Saved clara@example.com")).toBeVisible();
    await expect(canvas.queryByText("Enter your name")).toBeNull();
  },
};

export const BoxedChoices: Story = {
  render: () => (
    <div className="flex w-125 max-w-full flex-col gap-4">
      <ChoiceField>
        <Checkbox />
        You can select me and my friends
      </ChoiceField>
      <RadioGroup aria-label="One choice" className="flex flex-col gap-4">
        <ChoiceField>
          <Radio value="only" />I am your only choice
        </ChoiceField>
        <ChoiceField render={<div />}>
          <Radio value="own" aria-label="Your own answer" />
          <InlineEdit aria-label="Answer" size="sm" placeholder="Type answer" />
        </ChoiceField>
      </RadioGroup>
      <ChoiceField>
        <Checkbox disabled />
        You cannot select me
      </ChoiceField>
    </div>
  ),
  play: async ({ canvas }) => {
    const text = canvas.getByText("You can select me and my friends");
    await expect(text.getBoundingClientRect().height).toBe(40);
    await userEvent.click(text);
    await expect(canvas.getByRole("checkbox", { name: "You can select me and my friends" })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", { name: "Answer: Type answer" }));
    await userEvent.keyboard("I hope{Enter}");
    await expect(canvas.getByRole("button", { name: "Answer: I hope" })).toBeVisible();
  },
};
