import { Select, SelectContent, SelectItem, SelectTrigger } from "@brifl/react";
import { UserIcon } from "@phosphor-icons/react";

const people = ["Elif", "Mert"].map((name) => (
  <SelectItem key={name} value={name}>
    {name}
  </SelectItem>
));

export default function SelectVariants() {
  return (
    <div className="flex w-full flex-wrap justify-center gap-6">
      <Select>
        <SelectTrigger variant="secondary" className="w-57.5" aria-label="Owner" placeholder="Any owner" />
        <SelectContent>{people}</SelectContent>
      </Select>
      <Select>
        <SelectTrigger startIcon={<UserIcon />} className="w-57.5" aria-label="User" placeholder="Select user" />
        <SelectContent>{people}</SelectContent>
      </Select>
      <Select disabled defaultValue="Elif">
        <SelectTrigger className="w-57.5" aria-label="Author" />
        <SelectContent>{people}</SelectContent>
      </Select>
    </div>
  );
}
