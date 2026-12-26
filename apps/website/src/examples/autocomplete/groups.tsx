import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
} from "@brifl/react";

const teams = [
  { value: "Design", items: ["Clara Schmidt", "Franz Ulke", "Wade Warren"] },
  { value: "Development", items: ["Anne Becker", "Helmut Kohl"] },
];

export default function AutocompleteGroups() {
  return (
    <Autocomplete items={teams} openOnInputClick>
      <AutocompleteInput className="max-w-sm" aria-label="Person" placeholder="Search people" />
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
  );
}
