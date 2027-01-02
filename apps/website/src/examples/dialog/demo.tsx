import {
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@brifl/react";

export default function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button>Send brief</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Send this brief?</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>Everyone you invited gets an e-mail with a link to it.</DialogDescription>
        </DialogBody>
        <DialogFooter>
          <DialogClose
            render={
              <Button variant="text">
                Skip
              </Button>
            }
          />
          <DialogClose render={<Button>Confirm</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
