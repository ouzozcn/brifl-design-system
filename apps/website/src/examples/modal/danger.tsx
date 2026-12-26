import {
  Button,
  Modal,
  ModalBody,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from "@brifl/react";

export default function DangerModal() {
  return (
    <Modal>
      <ModalTrigger render={<Button variant="secondary">Delete brief</Button>} />
      <ModalContent role="alertdialog">
        <ModalHeader status="danger">
          <ModalTitle>Delete this brief?</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <ModalDescription>The brief and its answers are removed for everyone.</ModalDescription>
        </ModalBody>
        <ModalFooter>
          <ModalClose
            render={
              <Button variant="text" className="text-muted-foreground">
                Cancel
              </Button>
            }
          />
          <ModalClose render={<Button variant="destructive">Delete</Button>} />
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
