import { Select, SelectContent, SelectItem, SelectTrigger } from "@brifl/react";

const countries = ["Albania", "Argentina", "Brazil", "Cambodia", "Cameroon", "Canada", "Germany", "Japan", "Türkiye"];

export default function CountrySelect() {
  return (
    <Select searchable>
      <SelectTrigger className="max-w-sm" aria-label="Country" placeholder="Choose your country" />
      <SelectContent searchPlaceholder="Search your country" emptyMessage="No country found">
        {countries.map((country) => (
          <SelectItem key={country} value={country}>
            {country}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
