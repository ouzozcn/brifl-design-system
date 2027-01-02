import { Toggle } from "@brifl/react";
import { GridFourIcon } from "@phosphor-icons/react";

export default function ToggleVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Toggle defaultPressed>
        <GridFourIcon /> Grid
      </Toggle>
      <Toggle size="sm">
        <GridFourIcon /> Grid
      </Toggle>
      <Toggle variant="text" defaultPressed>
        <GridFourIcon /> Grid
      </Toggle>
      <Toggle variant="text" size="sm">
        <GridFourIcon /> Grid
      </Toggle>
    </div>
  );
}
