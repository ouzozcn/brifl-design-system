import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@brifl/react";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";

const statuses = { all: "All statuses", draft: "Draft", live: "Live" };
const owners = { all: "All owners", elif: "Elif", mert: "Mert" };

export default function BriefFilters() {
  return (
    <div className="flex w-full max-w-2xl flex-wrap items-center gap-2">
      <InputGroup className="min-w-48 flex-1">
        <InputGroupAddon>
          <MagnifyingGlassIcon />
        </InputGroupAddon>
        <InputGroupInput type="search" aria-label="Search briefs" placeholder="Search briefs" />
      </InputGroup>
      <Filter label="Status" options={statuses} />
      <Filter label="Owner" options={owners} />
    </div>
  );
}

function Filter({ label, options }: { label: string; options: Record<string, string> }) {
  return (
    <Select items={options} defaultValue="all">
      <SelectTrigger variant="secondary" aria-label={label} />
      <SelectContent>
        {Object.entries(options).map(([value, name]) => (
          <SelectItem key={value} value={value}>
            {name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
