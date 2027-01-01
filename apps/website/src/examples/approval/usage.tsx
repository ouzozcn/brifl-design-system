import { Approval, ApprovalDetails } from "@brifl/react";

<Approval
  title="Send the brief to Anna Berg?"
  approveLabel="Send brief"
  rejectLabel="Don’t send"
  onApprove={() => console.log("Approved")}
  onReject={() => console.log("Rejected")}
>
  <ApprovalDetails items={[["To", "anna@studio-nord.example"]]} />
</Approval>
