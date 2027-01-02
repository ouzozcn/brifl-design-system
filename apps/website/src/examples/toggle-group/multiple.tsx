import { ToggleGroup, ToggleGroupItem } from "@brifl/react";
import { TextBIcon, TextItalicIcon, TextUnderlineIcon } from "@phosphor-icons/react";

export default function ToggleGroupMultiple() {
  return (
    <ToggleGroup multiple aria-label="Text style" defaultValue={["bold", "italic"]}>
      <ToggleGroupItem value="bold" aria-label="Bold">
        <TextBIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <TextItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <TextUnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
