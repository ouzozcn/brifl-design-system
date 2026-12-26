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

<Drawer>
  <DrawerTrigger render={<Button>Open</Button>} />
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Title</DrawerTitle>
    </DrawerHeader>
    <DrawerBody>Content</DrawerBody>
    <DrawerFooter>
      <DrawerClose render={<Button>Done</Button>} />
    </DrawerFooter>
  </DrawerContent>
</Drawer>
