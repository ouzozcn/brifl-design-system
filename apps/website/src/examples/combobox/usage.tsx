import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem } from "@brifl/react";

<Combobox items={["Germany", "Türkiye"]}>
  <ComboboxInput aria-label="Country" placeholder="Choose a country" />
  <ComboboxContent>
    {(country: string) => (
      <ComboboxItem key={country} value={country}>
        {country}
      </ComboboxItem>
    )}
  </ComboboxContent>
</Combobox>
