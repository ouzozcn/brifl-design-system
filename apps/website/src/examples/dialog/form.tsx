import {
  Button,
  Field,
  FieldLabel,
  Form,
  Input,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@brifl/react";
import { useState } from "react";

export default function CreateBriefDialog() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button>Create brief</Button>} />
      <DialogContent className="max-w-120">
        <DialogHeader>
          <DialogTitle>Create a brief</DialogTitle>
        </DialogHeader>
        {/* The form holds the body and the footer, so Enter in a field submits it. */}
        <Form className="min-h-0 gap-0" onFormSubmit={() => setOpen(false)}>
          <DialogBody>
            <Field name="name">
              <FieldLabel>Name</FieldLabel>
              <Input required placeholder="Your brief name" />
            </Field>
          </DialogBody>
          <DialogFooter>
            <DialogClose
              render={
                <Button variant="text">
                  Cancel
                </Button>
              }
            />
            <Button type="submit">Create</Button>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
