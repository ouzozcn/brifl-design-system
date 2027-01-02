import { ToggleGroup, Toolbar, ToolbarInput, ToolbarSeparator, ToolbarToggle } from "@brifl/react";
import { TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon } from "@phosphor-icons/react";

export default function ToolbarControls() {
  return (
    <Toolbar aria-label="Document">
      <ToggleGroup aria-label="Alignment" defaultValue={["left"]}>
        <ToolbarToggle value="left" aria-label="Left">
          <TextAlignLeftIcon />
        </ToolbarToggle>
        <ToolbarToggle value="center" aria-label="Center">
          <TextAlignCenterIcon />
        </ToolbarToggle>
        <ToolbarToggle value="right" aria-label="Right">
          <TextAlignRightIcon />
        </ToolbarToggle>
      </ToggleGroup>
      <ToolbarSeparator />
      <ToolbarInput aria-label="Search the text" placeholder="Search" />
    </Toolbar>
  );
}
