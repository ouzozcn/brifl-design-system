import { Approval, ApprovalDetails } from "@brifl/react";
import { useState } from "react";

export default function ApprovalRisky() {
  const [status, setStatus] = useState<"pending" | "approved" | "rejected">("pending");
  return (
    <Approval
      risky
      className="max-w-120"
      title="Delete 14 old briefs?"
      status={status}
      approveLabel="Delete briefs"
      rejectLabel="Keep them"
      outcome={status === "approved" ? "You approved this. 14 briefs are deleted." : "You said no. Nothing was deleted."}
      onApprove={() => setStatus("approved")}
      onReject={() => setStatus("rejected")}
    >
      <ApprovalDetails
        items={[
          ["Folder", "Archive 2023"],
          ["Includes", "14 briefs and 52 comments"],
          ["Undo", "Not possible"],
        ]}
      />
    </Approval>
  );
}
