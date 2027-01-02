import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from "@brifl/react";

export default function WarningAlertDialog() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="secondary">Close brief</Button>} />
      <AlertDialogContent>
        <AlertDialogHeader status="warning">
          <AlertDialogTitle>Close this brief?</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogBody>
          <AlertDialogDescription>People who have not answered yet will lose access to it.</AlertDialogDescription>
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogClose
            render={
              <Button variant="text">
                Cancel
              </Button>
            }
          />
          <AlertDialogClose render={<Button variant="warning">Proceed</Button>} />
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
