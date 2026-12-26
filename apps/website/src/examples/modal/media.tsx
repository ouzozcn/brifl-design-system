import { SendIcon } from "@brifl/icons";
import {
  Button,
  Modal,
  ModalBody,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalMedia,
  ModalTitle,
  ModalTrigger,
} from "@brifl/react";

export default function NewsModal() {
  return (
    <Modal>
      <ModalTrigger render={<Button variant="secondary">What’s new</Button>} />
      <ModalContent className="max-w-140">
        <ModalMedia className="flex h-40 items-center justify-center bg-info text-white">
          <SendIcon size={72} className="w-auto!" />
        </ModalMedia>
        <ModalBody className="px-10 text-center">
          <ModalTitle>New features for briflers</ModalTitle>
          <ModalDescription>Briefs are quicker to write and easier to share.</ModalDescription>
        </ModalBody>
        <ModalFooter className="justify-center">
          <ModalClose render={<Button>Take tour</Button>} />
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
