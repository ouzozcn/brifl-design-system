import { Toggle } from "@brifl/react";
import { StarIcon } from "@phosphor-icons/react";
import { useState } from "react";

export default function ToggleDemo() {
  const [pressed, setPressed] = useState(true);
  return (
    <Toggle aria-label="Add to favorites" pressed={pressed} onPressedChange={setPressed}>
      <StarIcon weight={pressed ? "fill" : "regular"} />
    </Toggle>
  );
}
