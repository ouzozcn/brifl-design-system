import { Avatar, AvatarGroup } from "@brifl/react";

const editors = ["Yasmin Quinn", "Ali", "Bo Nilsson", "Petra Olsen", "Clara Schmidt", "Erik"];

export default function Editors() {
  return (
    <AvatarGroup aria-label="Editors" max={4}>
      {editors.map((name) => (
        <Avatar key={name} name={name} />
      ))}
    </AvatarGroup>
  );
}
