import { Button, toast } from "@brifl/react";

export default function ToastStatuses() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button variant="secondary" onClick={() => toast("Link copied")}>
        Plain
      </Button>
      <Button variant="secondary" onClick={() => toast.success("Brief sent")}>
        Success
      </Button>
      <Button variant="secondary" onClick={() => toast.info("A new version is ready")}>
        Info
      </Button>
      <Button variant="secondary" onClick={() => toast.warning("You are offline")}>
        Warning
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast.error("The brief was not sent", { description: "Check your connection and try again." })}
      >
        Error
      </Button>
    </div>
  );
}
