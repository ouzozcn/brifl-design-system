import {
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogMedia,
  DialogTitle,
  DialogTrigger,
} from "@brifl/react";
import { PaperPlaneTiltIcon } from "@phosphor-icons/react";

export default function NewsDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary">What’s new</Button>} />
      <DialogContent className="max-w-140">
        <DialogMedia className="flex h-40 items-center justify-center bg-info text-white">
          <PaperPlaneTiltIcon size={72} className="w-auto!" />
        </DialogMedia>
        <DialogBody className="px-10 text-center">
          <DialogTitle>New features for briflers</DialogTitle>
          <DialogDescription>Briefs are quicker to write and easier to share.</DialogDescription>
        </DialogBody>
        <DialogFooter className="justify-center">
          <DialogClose render={<Button>Take tour</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
