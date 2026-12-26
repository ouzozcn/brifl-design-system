import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectTrigger,
} from "@brifl/react";

const jobs = {
  Designer: ["UX Designer", "UI Designer", "Product Designer"],
  Developer: ["Front-end Developer", "Back-end Developer"],
};

export default function GroupedSelect() {
  return (
    <Select>
      <SelectTrigger className="max-w-sm" aria-label="Job" placeholder="Select an option" />
      <SelectContent>
        {Object.entries(jobs).map(([group, titles]) => (
          <SelectGroup key={group}>
            <SelectGroupLabel>{group}</SelectGroupLabel>
            {titles.map((title) => (
              <SelectItem key={title} value={title}>
                {title}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  );
}
