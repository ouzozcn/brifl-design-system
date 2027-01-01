import { SuggestedEdit } from "@brifl/react";
import { useState } from "react";

export default function SuggestedEditDemo() {
  const [status, setStatus] = useState<"pending" | "accepted" | "discarded">("pending");
  return (
    <SuggestedEdit
      className="max-w-150"
      title="Shorter goal"
      before="The app should make it possible for small studios to take bookings online without having to call every client back."
      after="The app lets small studios take bookings online without calling clients back."
      status={status}
      onAccept={() => setStatus("accepted")}
      onDiscard={() => setStatus("discarded")}
    />
  );
}
