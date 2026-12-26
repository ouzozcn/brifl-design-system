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

export default function ModalDemo() {
  return (
    <Modal>
      <ModalTrigger render={<Button>Send brief</Button>} />
      <ModalContent>
        <ModalHeader>
          <ModalTitle>Send this brief?</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <ModalDescription>Everyone you invited gets an e-mail with a link to it.</ModalDescription>
        </ModalBody>
        <ModalFooter>
          <ModalClose
            render={
              <Button variant="text" className="text-muted-foreground">
                Skip
              </Button>
            }
          />
          <ModalClose render={<Button>Confirm</Button>} />
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
