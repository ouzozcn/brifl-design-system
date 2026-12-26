import {
  Button,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Field,
  FieldLabel,
  Input,
} from "@brifl/react";

export default function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button>Share brief</Button>} />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Share this brief</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <DrawerDescription>The people you add can open the brief right away.</DrawerDescription>
          <Field name="email">
            <FieldLabel>E-mail address</FieldLabel>
            <Input type="email" placeholder="name@example.com" />
          </Field>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose
            render={
              <Button variant="text" className="text-muted-foreground">
                Cancel
              </Button>
            }
          />
          <DrawerClose render={<Button>Save</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
