import { ToggleGroup, ToggleGroupItem } from "@brifl/react";
import { useState } from "react";

export default function ToggleGroupDemo() {
  const [value, setValue] = useState(["week"]);
  return (
    <ToggleGroup
      aria-label="Period"
      value={value}
      // Keeps one pressed, because pressing it again would leave none.
      onValueChange={(next) => next.length > 0 && setValue(next)}
    >
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
    </ToggleGroup>
  );
}
