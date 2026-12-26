import {
  Button,
  Modal,
  ModalBody,
  ModalClose,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from "@brifl/react";

<Modal>
  <ModalTrigger render={<Button>Open</Button>} />
  <ModalContent>
    <ModalHeader>
      <ModalTitle>Title</ModalTitle>
    </ModalHeader>
    <ModalBody>Content</ModalBody>
    <ModalFooter>
      <ModalClose render={<Button>Done</Button>} />
    </ModalFooter>
  </ModalContent>
</Modal>
