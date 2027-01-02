import { ContextMenu, ContextMenuContent, ContextMenuTrigger, DropdownMenuItem } from "@brifl/react";

<ContextMenu>
  <ContextMenuTrigger>Right click here</ContextMenuTrigger>
  <ContextMenuContent>
    <DropdownMenuItem onClick={() => console.log("Edit")}>Edit</DropdownMenuItem>
  </ContextMenuContent>
</ContextMenu>
