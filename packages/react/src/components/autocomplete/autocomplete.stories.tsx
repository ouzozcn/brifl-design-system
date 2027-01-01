import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor } from "storybook/test";

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
} from ".";
import { Field, FieldLabel } from "../field";

const meta = {
  title: "Components/Autocomplete",
  component: Autocomplete,
  subcomponents: { AutocompleteInput, AutocompleteContent, AutocompleteItem, AutocompleteGroup, AutocompleteGroupLabel },
  decorators: [
    (Story) => (
      <div className="w-115">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Autocomplete>;

export default meta;
type Story = StoryObj;

const jobs = ["Designer", "Developer", "Dancer", "Demographer", "Decorator", "Demonstrator", "Writer"];

export const Default: Story = {
  render: () => (
    <Autocomplete items={jobs}>
      <AutocompleteInput aria-label="Job" placeholder="Type d" />
      <AutocompleteContent>
        {(job: string) => (
          <AutocompleteItem key={job} value={job}>
            {job}
          </AutocompleteItem>
        )}
      </AutocompleteContent>
    </Autocomplete>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole("combobox", { name: "Job" });
    await expect(input.closest("[data-slot=autocomplete-input]")!.getBoundingClientRect().height).toBe(40);
    await userEvent.type(input, "de");
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(5));
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    // The focus stays in the field, so the row needs its own ring.
    await expect(getComputedStyle(screen.getByRole("option", { name: "Developer" }), "::before").outlineStyle).toBe("solid");
    await userEvent.keyboard("{Enter}");
    await expect(input).toHaveValue("Developer");
    await userEvent.clear(input);
    await userEvent.type(input, "Astronaut");
    await waitFor(() => expect(screen.queryByRole("option")).not.toBeInTheDocument());
    await expect(input).toHaveValue("Astronaut");
    await userEvent.keyboard("{Escape}");
    // The accessibility check runs next, so let the closing animation end first.
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
  },
};

const teams = [
  { value: "Design", items: ["Clara Schmidt", "Franz Ulke"] },
  { value: "Development", items: ["Helmut Kohl", "Anne Becker"] },
];

export const Grouped: Story = {
  render: () => (
    <Field name="person">
      <FieldLabel>Person</FieldLabel>
      <Autocomplete items={teams} openOnInputClick>
        <AutocompleteInput startIcon={null} placeholder="Search people" />
        <AutocompleteContent emptyMessage="Nobody has this name">
          {(team: (typeof teams)[number]) => (
            <AutocompleteGroup key={team.value} items={team.items}>
              <AutocompleteGroupLabel>{team.value}</AutocompleteGroupLabel>
              {team.items.map((person) => (
                <AutocompleteItem key={person} value={person}>
                  {person}
                </AutocompleteItem>
              ))}
            </AutocompleteGroup>
          )}
        </AutocompleteContent>
      </Autocomplete>
    </Field>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Person" }));
    await expect(await screen.findByRole("group", { name: "Design" })).toBeInTheDocument();
    await userEvent.keyboard("zz");
    await expect(await screen.findByText("Nobody has this name")).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  render: () => (
    <Autocomplete items={jobs} disabled>
      <AutocompleteInput aria-label="Job" placeholder="Type d" />
    </Autocomplete>
  ),
};
