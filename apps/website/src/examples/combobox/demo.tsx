import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem } from "@brifl/react";

const countries = ["Austria", "Belgium", "Denmark", "France", "Germany", "Netherlands", "Spain", "Türkiye"];

export default function ComboboxDemo() {
  return (
    <Combobox items={countries}>
      <ComboboxInput className="max-w-sm" aria-label="Country" placeholder="Choose a country" />
      <ComboboxContent emptyMessage="No country has this name">
        {(country: string) => (
          <ComboboxItem key={country} value={country}>
            {country}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}
