import {
  Combobox,
  ComboboxContent,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
} from "@brifl/react";

const teams = [
  {
    value: "Design",
    items: [
      { value: "clara", label: "Clara Schmidt" },
      { value: "franz", label: "Franz Ulke" },
    ],
  },
  { value: "Development", items: [{ value: "anne", label: "Anne Becker" }] },
];

export default function GroupedCombobox() {
  return (
    <Combobox items={teams}>
      <ComboboxInput className="max-w-sm" aria-label="Person" placeholder="Choose a person" />
      <ComboboxContent emptyMessage="Nobody has this name">
        {(team: (typeof teams)[number]) => (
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
  );
}
