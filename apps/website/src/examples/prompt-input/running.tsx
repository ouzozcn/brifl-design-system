import { PromptInput } from "@brifl/react";
import { useEffect, useState } from "react";

export default function PromptInputRunning() {
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setRunning(false), 4000);
    return () => clearTimeout(timer);
  }, [running]);

  return (
    <PromptInput
      className="max-w-150"
      aria-label="Message to the assistant"
      defaultValue="Write a brief from my notes"
      running={running}
      onSend={() => setRunning(true)}
      onStop={() => setRunning(false)}
    />
  );
}
