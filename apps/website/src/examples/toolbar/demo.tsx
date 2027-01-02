import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarLink, ToolbarSeparator, ToolbarToggle } from "@brifl/react";
import { ArrowClockwiseIcon, ArrowCounterClockwiseIcon, TextBIcon, TextItalicIcon } from "@phosphor-icons/react";

export default function ToolbarDemo() {
  return (
    <Toolbar aria-label="Editor">
      <ToolbarGroup aria-label="Steps">
        <ToolbarButton aria-label="Undo">
          <ArrowCounterClockwiseIcon />
        </ToolbarButton>
        <ToolbarButton aria-label="Redo" disabled>
          <ArrowClockwiseIcon />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup aria-label="Text style">
        <ToolbarToggle aria-label="Bold" defaultPressed>
          <TextBIcon />
        </ToolbarToggle>
        <ToolbarToggle aria-label="Italic">
          <TextItalicIcon />
        </ToolbarToggle>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarLink href="#help">Help</ToolbarLink>
    </Toolbar>
  );
}
