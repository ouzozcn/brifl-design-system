import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@brifl/react";
import { UserIcon } from "@phosphor-icons/react";
import { useState } from "react";

export default function UserMenu() {
  const [user, setUser] = useState("");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="w-57.5" startIcon={<UserIcon />} placeholder="Select user">
        {user}
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuRadioGroup indicator="radio" aria-label="User" value={user} onValueChange={setUser}>
          {["Alexis Hessel", "Erik Beahan", "Antonia Keeling"].map((name) => (
            <DropdownMenuRadioItem key={name} value={name}>
              {name}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
