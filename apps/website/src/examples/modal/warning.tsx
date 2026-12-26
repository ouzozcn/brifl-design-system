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

export default function WarningModal() {
  return (
    <Modal>
      <ModalTrigger render={<Button variant="secondary">Close brief</Button>} />
      <ModalContent role="alertdialog">
        <ModalHeader status="warning">
          <ModalTitle>Close this brief?</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <ModalDescription>People who have not answered yet will lose access to it.</ModalDescription>
        </ModalBody>
        <ModalFooter>
          <ModalClose
            render={
              <Button variant="text" className="text-muted-foreground">
                Cancel
              </Button>
            }
          />
          <ModalClose render={<Button variant="warning">Proceed</Button>} />
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
