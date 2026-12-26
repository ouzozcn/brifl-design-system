import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@brifl/react";

export default function DropdownMenuVariants() {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {(["primary", "secondary"] as const).map((variant) => (
        <DropdownMenu key={variant}>
          <DropdownMenuTrigger variant={variant} className="w-57.5 capitalize">
            {variant}
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem>Duplicate</DropdownMenuItem>
            <DropdownMenuItem disabled>Move to</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </div>
  );
}
