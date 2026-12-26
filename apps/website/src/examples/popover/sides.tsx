import { Button, Popover, PopoverContent, PopoverTrigger } from "@brifl/react";

const sides = ["top", "right", "bottom", "left"] as const;

export default function PopoverSides() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {sides.map((side) => (
        <Popover key={side}>
          <PopoverTrigger
            render={
              <Button size="sm" variant="secondary" className="capitalize">
                {side}
              </Button>
            }
          />
          <PopoverContent side={side} align="center" aria-label={`On the ${side}`}>
            It moves when there is no room.
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}
