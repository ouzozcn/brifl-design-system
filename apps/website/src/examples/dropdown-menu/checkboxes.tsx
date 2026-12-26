import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuGroupLabel,
  DropdownMenuTrigger,
} from "@brifl/react";

export default function ColumnsMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="w-57.5">Columns</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuGroupLabel>Visible columns</DropdownMenuGroupLabel>
          <DropdownMenuCheckboxItem defaultChecked>Full name</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem defaultChecked>E-mail address</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Last access</DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
