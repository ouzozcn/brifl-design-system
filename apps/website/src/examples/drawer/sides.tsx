import {
  Button,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@brifl/react";

export default function DrawerSides() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {(["left", "right", "top", "bottom"] as const).map((side) => (
        <Drawer key={side} side={side}>
          <DrawerTrigger
            render={
              <Button variant="secondary" className="capitalize">
                {side}
              </Button>
            }
          />
          <DrawerContent className={side === "left" || side === "right" ? "w-100" : undefined}>
            <DrawerHeader>
              <DrawerTitle>From the {side}</DrawerTitle>
            </DrawerHeader>
            <DrawerBody>Swipe it back to the edge to close it.</DrawerBody>
            <DrawerFooter>
              <DrawerClose render={<Button size="sm">Close</Button>} />
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  );
}
