import { Button, toast } from "@brifl/react";
import { useState } from "react";

export default function ToastAction() {
  const [archived, setArchived] = useState(false);
  function archive() {
    setArchived(true);
    toast("Brief archived", { action: { label: "Undo", onClick: () => setArchived(false) } });
  }
  return (
    <Button variant="secondary" disabled={archived} onClick={archive}>
      {archived ? "Archived" : "Archive brief"}
    </Button>
  );
}
