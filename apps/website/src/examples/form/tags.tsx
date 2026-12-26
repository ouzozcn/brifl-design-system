import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
  Tag,
} from "@brifl/react";
import { PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";

const tags = ["Branding", "Illustration", "Motion", "Packaging"];

export default function AddTags() {
  const [chosen, setChosen] = useState(["Branding"]);
  const toggle = (tag: string) =>
    setChosen(chosen.includes(tag) ? chosen.filter((other) => other !== tag) : [...chosen, tag]);
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <DropdownMenu>
        <DropdownMenuTrigger startIcon={<PlusIcon />}>Add tag</DropdownMenuTrigger>
        <DropdownMenuContent>
          {tags.map((tag) => (
            <DropdownMenuCheckboxItem key={tag} checked={chosen.includes(tag)} onCheckedChange={() => toggle(tag)}>
              {tag}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <div className="flex min-h-6.5 flex-wrap gap-2">
        {chosen.map((tag) => (
          <Tag key={tag} onRemove={() => toggle(tag)}>
            {tag}
          </Tag>
        ))}
      </div>
    </div>
  );
}
