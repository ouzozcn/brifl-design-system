import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  Menubar,
  MenubarTrigger,
} from "@brifl/react";

export default function MenubarDemo() {
  return (
    <Menubar aria-label="Brief">
      <DropdownMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>New brief</DropdownMenuItem>
          <DropdownMenuItem>Duplicate</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Export</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Undo</DropdownMenuItem>
          <DropdownMenuItem disabled>Redo</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <DropdownMenuContent>
          <DropdownMenuCheckboxItem defaultChecked>Comments</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Changes</DropdownMenuCheckboxItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </Menubar>
  );
}
