import { Button, toast } from "@brifl/react";

export default function ToastDemo() {
  return (
    <Button
      onClick={() => toast.success("Brief sent", { description: "12 people got an e-mail with a link to it." })}
    >
      Send brief
    </Button>
  );
}
