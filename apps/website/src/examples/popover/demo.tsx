import {
  Button,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@brifl/react";

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary">Share</Button>} />
      <PopoverContent className="w-72">
        <PopoverTitle>Share this brief</PopoverTitle>
        <PopoverDescription>Everyone with the link can read it.</PopoverDescription>
        <PopoverClose
          render={
            <Button size="sm" className="mt-4">
              Copy link
            </Button>
          }
        />
      </PopoverContent>
    </Popover>
  );
}
