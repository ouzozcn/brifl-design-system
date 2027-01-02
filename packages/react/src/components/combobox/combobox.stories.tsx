import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";

import { Combobox, ComboboxContent, ComboboxGroup, ComboboxGroupLabel, ComboboxInput, ComboboxItem } from ".";
import { Field, FieldLabel } from "../field";

const meta = {
  title: "Components/Combobox",
  component: Combobox,
  subcomponents: { ComboboxInput, ComboboxContent, ComboboxItem, ComboboxGroup, ComboboxGroupLabel },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj;

const countries = ["Austria", "Belgium", "Denmark", "France", "Germany", "Netherlands", "Türkiye"];
const options = (
  <ComboboxContent emptyMessage="No country has this name">
    {(country: string) => (
      <ComboboxItem key={country} value={country}>
        {country}
      </ComboboxItem>
    )}
  </ComboboxContent>
);

export const Default: Story = {
  render: () => (
    <Field name="country">
      <FieldLabel>Country</FieldLabel>
      <Combobox items={countries}>
        <ComboboxInput placeholder="Choose a country" />
        {options}
      </Combobox>
    </Field>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole("combobox", { name: "Country" });
    await expect(input.closest("[data-slot=combobox-input]")!.getBoundingClientRect().height).toBe(40);
    await userEvent.type(input, "ger");
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(1));
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(input).toHaveValue("Germany");
    // What is not in the list does not stay.
    await userEvent.type(input, "zz");
    await expect(await screen.findByText("No country has this name")).toBeInTheDocument();
    await userEvent.click(document.body);
    await waitFor(() => expect(input).toHaveValue("Germany"));
    await userEvent.click(canvas.getByRole("button", { name: "Clear" }));
    await expect(input).toHaveValue("");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
  },
};

export const Multiple: Story = {
  render: () => (
    <Combobox items={countries} multiple defaultValue={["France", "Germany"]}>
      <ComboboxInput aria-label="Countries" placeholder="Choose countries" />
      {options}
    </Combobox>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole("combobox", { name: "Countries" });
    const box = within(input.closest<HTMLElement>("[data-slot=combobox-input]")!);
    await expect(input.closest("[data-slot=combobox-input]")!.getBoundingClientRect().height).toBe(40);
    await userEvent.click(box.getByRole("button", { name: "Remove France" }));
    await expect(box.queryByText("France")).not.toBeInTheDocument();
    await userEvent.type(input, "bel");
    await userEvent.click(await screen.findByRole("option", { name: "Belgium" }));
    await expect(box.getByText("Belgium")).toBeInTheDocument();
    await expect(box.getByText("Germany")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
  },
};

const people = [
  { value: "Design", items: [{ value: "cs", label: "Clara Schmidt" }, { value: "fu", label: "Franz Ulke" }] },
  { value: "Development", items: [{ value: "hk", label: "Helmut Kraft" }] },
];

/** Objects with a `value` and a `label` need no further props. */
export const Grouped: Story = {
  render: () => (
    <Combobox items={people} defaultValue={people[0]!.items[1]}>
      <ComboboxInput aria-label="Person" />
      <ComboboxContent>
        {(team: (typeof people)[number]) => (
          <ComboboxGroup key={team.value} items={team.items}>
            <ComboboxGroupLabel>{team.value}</ComboboxGroupLabel>
            {team.items.map((person) => (
              <ComboboxItem key={person.value} value={person}>
                {person.label}
              </ComboboxItem>
            ))}
          </ComboboxGroup>
        )}
      </ComboboxContent>
    </Combobox>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox", { name: "Person" })).toHaveValue("Franz Ulke");
    await userEvent.click(canvas.getByRole("button", { name: "Show options" }));
    await expect(await screen.findByRole("group", { name: "Development" })).toBeInTheDocument();
    await expect(screen.getByRole("option", { name: "Franz Ulke" })).toHaveAttribute("aria-selected", "true");
    await waitFor(() => expect(document.getAnimations()).toHaveLength(0));
  },
};

export const Disabled: Story = {
  render: () => (
    <Combobox items={countries} multiple disabled defaultValue={["France"]}>
      <ComboboxInput aria-label="Countries" />
    </Combobox>
  ),
};
