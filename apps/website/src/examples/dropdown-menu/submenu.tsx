import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLinkItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@brifl/react";

export default function ShareMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="w-57.5">Brief</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLinkItem href="/button">Open the Button page</DropdownMenuLinkItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Copy link</DropdownMenuItem>
            <DropdownMenuItem>Send by e-mail</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
