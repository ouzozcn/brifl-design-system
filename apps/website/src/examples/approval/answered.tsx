import { Approval } from "@brifl/react";

const answers = [
  { title: "Send the brief to Anna Berg?", status: "approved", outcome: "Approved by Clara Schmidt at 14:02" },
  { title: "Delete 14 old briefs?", status: "rejected", outcome: "Rejected by Clara Schmidt at 14:05" },
  { title: "Invite 3 people?", status: "expired", outcome: "Nobody answered in 24 hours, so nothing was sent." },
] as const;

export default function ApprovalAnswered() {
  return (
    <div className="flex w-full max-w-120 flex-col gap-3">
      {answers.map((answer) => (
        <Approval key={answer.title} {...answer} onApprove={() => {}} onReject={() => {}} />
      ))}
    </div>
  );
}
