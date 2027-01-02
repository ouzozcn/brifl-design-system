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

export default function WarningDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary">Close brief</Button>} />
      <DialogContent role="alertdialog">
        <DialogHeader status="warning">
          <DialogTitle>Close this brief?</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>People who have not answered yet will lose access to it.</DialogDescription>
        </DialogBody>
        <DialogFooter>
          <DialogClose
            render={
              <Button variant="text">
                Cancel
              </Button>
            }
          />
          <DialogClose render={<Button variant="warning">Proceed</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
