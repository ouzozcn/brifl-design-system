import { Autocomplete, AutocompleteContent, AutocompleteInput, AutocompleteItem } from "@brifl/react";

<Autocomplete items={["Designer", "Developer"]}>
  <AutocompleteInput aria-label="Job" placeholder="Search a job" />
  <AutocompleteContent>
    {(job: string) => (
      <AutocompleteItem key={job} value={job}>
        {job}
      </AutocompleteItem>
    )}
  </AutocompleteContent>
</Autocomplete>
