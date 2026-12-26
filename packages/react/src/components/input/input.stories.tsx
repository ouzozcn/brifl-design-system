import { CopyIcon, GithubLogoIcon, MagnifyingGlassIcon, UserIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn, screen, userEvent } from "storybook/test";

import {
  CharacterCount,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupIconButton,
  InputGroupInput,
  InputGroupSelectTrigger,
  PasswordInput,
  Textarea,
} from ".";
import { Select, SelectContent, SelectItem } from "../select";

const meta = {
  title: "Components/Input",
  component: Input,
  subcomponents: {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupButton,
    InputGroupIconButton,
    InputGroupSelectTrigger,
    PasswordInput,
    Textarea,
    CharacterCount,
  },
  args: { placeholder: "This is a basic text field", "aria-label": "Title" },
  decorators: [
    (Story) => (
      <div className="w-125">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox");
    await expect(input.getBoundingClientRect().height).toBe(48);
    await userEvent.tab();
    await expect(input).toHaveFocus();
    await userEvent.keyboard("I am going to be a good title");
    await expect(input).toHaveValue("I am going to be a good title");
  },
};

export const Disabled: Story = { args: { disabled: true, placeholder: undefined, defaultValue: "Can’t edit this" } };

export const WithIcon: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon />
        </InputGroupAddon>
        <InputGroupInput aria-label="Search" placeholder="A good search starts with a good question" />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <UserIcon />
        </InputGroupAddon>
        <InputGroupInput type="email" aria-label="E-mail address" placeholder="E-mail address" />
      </InputGroup>
    </div>
  ),
  play: async ({ canvas, canvasElement }) => {
    // The icon starts 16 px from the edge and the text 46 px from it, as in Figma.
    const group = canvas.getAllByRole("group")[0]!.getBoundingClientRect();
    const icon = canvasElement.querySelector("svg")!;
    await expect(icon.getBoundingClientRect().left - group.left).toBe(16);
    const input = canvas.getByRole("textbox", { name: "Search" });
    const textStart =
      input.getBoundingClientRect().left + Number.parseFloat(getComputedStyle(input).paddingLeft);
    await expect(Math.abs(textStart - group.left - 46)).toBeLessThanOrEqual(1);
    await userEvent.click(icon);
    await expect(input).toHaveFocus();
  },
};

export const Password: Story = {
  render: () => <PasswordInput aria-label="Password" placeholder="Password" />,
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText("Password");
    await userEvent.type(input, "icanbeagoodpass");
    await expect(input).toHaveAttribute("type", "password");
    await userEvent.tab();
    const toggle = canvas.getByRole("button", { name: "Show password" });
    await expect(toggle).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(input).toHaveAttribute("type", "text");
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
  },
};

export const WithTabs: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <InputGroup>
        <InputGroupAddon variant="filled">https://</InputGroupAddon>
        <InputGroupInput aria-label="Portfolio site" placeholder="Your portfolio site" />
        <InputGroupAddon variant="filled">.com</InputGroupAddon>
      </InputGroup>
      <InputGroup className="w-88" aria-label="Budget">
        <InputGroupAddon variant="filled">Between</InputGroupAddon>
        <InputGroupInput aria-label="Minimum" placeholder="Minimum" inputMode="numeric" />
        <InputGroupAddon className="border-x border-border px-1.5">~</InputGroupAddon>
        <InputGroupInput aria-label="Maximum" placeholder="Maximum" inputMode="numeric" className="pl-[15px]!" />
      </InputGroup>
    </div>
  ),
};

export const WithDropdownTabs: Story = {
  render: () => (
    <InputGroup>
      <Select defaultValue="https://">
        <InputGroupSelectTrigger aria-label="Protocol" />
        <SelectContent>
          <SelectItem value="https://">https://</SelectItem>
          <SelectItem value="http://">http://</SelectItem>
        </SelectContent>
      </Select>
      <InputGroupInput aria-label="Portfolio site" placeholder="Your portfolio site" />
      <Select defaultValue=".com">
        <InputGroupSelectTrigger aria-label="Domain ending" />
        <SelectContent align="end">
          <SelectItem value=".com">.com</SelectItem>
          <SelectItem value=".net">.net</SelectItem>
          <SelectItem value=".org">.org</SelectItem>
        </SelectContent>
      </Select>
    </InputGroup>
  ),
  play: async ({ canvas }) => {
    const ending = canvas.getByRole("combobox", { name: "Domain ending" });
    await userEvent.click(ending);
    await userEvent.click(await screen.findByRole("option", { name: ".org" }));
    await expect(ending).toHaveTextContent(".org");
    await expect(canvas.getByRole("group").getBoundingClientRect().height).toBe(48);
  },
};

const onCopy = fn();

export const WithButton: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <InputGroup>
        <InputGroupAddon variant="filled">
          <GithubLogoIcon />
        </InputGroupAddon>
        <InputGroupInput
          readOnly
          aria-label="Repository"
          defaultValue="git@github.com:brifl-ds/brifl-design-system.git"
        />
        <InputGroupIconButton aria-label="Copy" onClick={onCopy}>
          <CopyIcon />
        </InputGroupIconButton>
      </InputGroup>
      <InputGroup>
        <InputGroupInput type="email" aria-label="Invite by e-mail" placeholder="name@example.com" />
        <InputGroupButton>Invite</InputGroupButton>
      </InputGroup>
    </div>
  ),
  play: async ({ canvas }) => {
    onCopy.mockClear();
    await userEvent.click(canvas.getByRole("button", { name: "Copy" }));
    await expect(onCopy).toHaveBeenCalledOnce();
  },
};

export const WithCharacterCount: Story = {
  render: function WithCharacterCount() {
    const [title, setTitle] = useState("");
    const [story, setStory] = useState("");
    return (
      <div className="flex flex-col gap-6">
        <InputGroup>
          <InputGroupInput
            aria-label="Title"
            placeholder="Let’s type a short title"
            maxLength={20}
            value={title}
            onValueChange={setTitle}
          />
          <InputGroupAddon>
            <CharacterCount value={title} max={20} />
          </InputGroupAddon>
        </InputGroup>
        <div className="flex flex-col gap-2">
          <Textarea
            aria-label="Story"
            placeholder="Let’s type a good story"
            maxLength={240}
            value={story}
            onValueChange={setStory}
          />
          <CharacterCount value={story} max={240} className="self-end" />
        </div>
      </div>
    );
  },
  play: async ({ canvas }) => {
    await userEvent.type(canvas.getByRole("textbox", { name: "Title" }), "This title is far too long");
    await expect(canvas.getByText("20 / 20")).toBeVisible();
    const story = canvas.getByRole("textbox", { name: "Story" });
    await expect(story.getBoundingClientRect().height).toBe(150);
    await userEvent.type(story, "Once");
    await expect(canvas.getByText("4 / 240")).toBeVisible();
  },
};
