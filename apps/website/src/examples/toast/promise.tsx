import { Button, toast } from "@brifl/react";

/** Stands in for a request to a server. */
const upload = () => new Promise<number>((resolve) => setTimeout(() => resolve(3), 2000));

export default function ToastPromise() {
  return (
    <Button
      variant="secondary"
      onClick={() =>
        toast.promise(upload(), {
          loading: "Uploading your files…",
          success: (count) => `${count} files uploaded`,
          error: "The upload failed",
        })
      }
    >
      Upload files
    </Button>
  );
}
