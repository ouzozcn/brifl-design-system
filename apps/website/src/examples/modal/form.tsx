import {
  Button,
  Field,
  FieldLabel,
  Form,
  Input,
  Modal,
  ModalBody,
  ModalClose,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from "@brifl/react";
import { useState } from "react";

export default function CreateBriefModal() {
  const [open, setOpen] = useState(false);
  return (
    <Modal open={open} onOpenChange={setOpen}>
      <ModalTrigger render={<Button>Create brief</Button>} />
      <ModalContent className="max-w-120">
        <ModalHeader>
          <ModalTitle>Create a brief</ModalTitle>
        </ModalHeader>
        {/* The form holds the body and the footer, so Enter in a field submits it. */}
        <Form className="min-h-0 gap-0" onFormSubmit={() => setOpen(false)}>
          <ModalBody>
            <Field name="name">
              <FieldLabel>Name</FieldLabel>
              <Input required placeholder="Your brief name" />
            </Field>
          </ModalBody>
          <ModalFooter>
            <ModalClose
              render={
                <Button variant="text" className="text-muted-foreground">
                  Cancel
                </Button>
              }
            />
            <Button type="submit">Create</Button>
          </ModalFooter>
        </Form>
      </ModalContent>
    </Modal>
  );
}
