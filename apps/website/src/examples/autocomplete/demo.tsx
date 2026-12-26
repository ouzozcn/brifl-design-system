import { Autocomplete, AutocompleteContent, AutocompleteInput, AutocompleteItem } from "@brifl/react";

const jobs = ["Copywriter", "Decorator", "Demographer", "Designer", "Developer", "Illustrator", "Photographer"];

export default function AutocompleteDemo() {
  return (
    <Autocomplete items={jobs}>
      <AutocompleteInput className="max-w-sm" aria-label="Job" placeholder="Search a job" />
      <AutocompleteContent>
        {(job: string) => (
          <AutocompleteItem key={job} value={job}>
            {job}
          </AutocompleteItem>
        )}
      </AutocompleteContent>
    </Autocomplete>
  );
}
