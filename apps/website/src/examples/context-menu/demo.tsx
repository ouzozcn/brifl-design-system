import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@brifl/react";
import { CopyIcon, PencilSimpleIcon, TrashIcon } from "@phosphor-icons/react";

export default function ContextMenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-40 w-full max-w-sm items-center justify-center rounded-xl border border-dashed border-input px-4 text-center text-sm text-muted-foreground">
        Right click here, or press and hold
      </ContextMenuTrigger>
      <ContextMenuContent>
        <DropdownMenuItem>
          <PencilSimpleIcon />
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CopyIcon />
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <TrashIcon />
          Delete
        </DropdownMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
