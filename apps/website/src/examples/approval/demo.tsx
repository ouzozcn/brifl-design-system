import { Approval, ApprovalDetails } from "@brifl/react";
import { useState } from "react";

export default function ApprovalDemo() {
  const [status, setStatus] = useState<"pending" | "approved" | "rejected">("pending");
  return (
    <Approval
      className="max-w-120"
      title="Send the brief to Anna Berg?"
      status={status}
      approveLabel="Send brief"
      rejectLabel="Don’t send"
      outcome={status === "approved" ? "You approved this. The brief is on its way." : "You said no. Nothing was sent."}
      onApprove={() => setStatus("approved")}
      onReject={() => setStatus("rejected")}
    >
      <ApprovalDetails
        items={[
          ["To", "anna@studio-nord.example"],
          ["Subject", "Brief for your booking app"],
          ["Attached", "Booking app brief.pdf"],
        ]}
      />
    </Approval>
  );
}
