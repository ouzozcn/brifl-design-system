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

export default function DangerDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary">Delete brief</Button>} />
      <DialogContent role="alertdialog">
        <DialogHeader status="danger">
          <DialogTitle>Delete this brief?</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>The brief and its answers are removed for everyone.</DialogDescription>
        </DialogBody>
        <DialogFooter>
          <DialogClose
            render={
              <Button variant="text">
                Cancel
              </Button>
            }
          />
          <DialogClose render={<Button variant="destructive">Delete</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
