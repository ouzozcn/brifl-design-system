import { Approval, Checkbox, Field, FieldItem, FieldLabel } from "@brifl/react";
import { useState } from "react";

export default function ApprovalOptions() {
  const [status, setStatus] = useState<"pending" | "approved" | "rejected">("pending");
  const [loading, setLoading] = useState(false);

  function approve() {
    setLoading(true);
    setTimeout(() => setStatus("approved"), 1500);
  }

  return (
    <Approval
      className="max-w-120"
      title="Search the web for similar apps?"
      status={status}
      loading={loading}
      approveLabel="Search"
      rejectLabel="Skip"
      onApprove={approve}
      onReject={() => setStatus("rejected")}
      options={
        <Field>
          <FieldItem>
            <FieldLabel>
              <Checkbox /> Don’t ask again in this chat
            </FieldLabel>
          </FieldItem>
        </Field>
      }
    />
  );
}
