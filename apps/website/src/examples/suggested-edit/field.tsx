import { Button, Field, FieldLabel, SuggestedEdit, Textarea } from "@brifl/react";
import { useState } from "react";

const shorter = "The app lets small studios take bookings online.";

export default function SuggestedEditField() {
  const [goal, setGoal] = useState("The app should make it possible for small studios to take their bookings online.");
  const [suggested, setSuggested] = useState(false);
  return (
    <div className="flex w-full max-w-120 flex-col gap-3">
      <Field>
        <FieldLabel>Goal</FieldLabel>
        <Textarea value={goal} onValueChange={setGoal} />
      </Field>
      {suggested ? (
        <SuggestedEdit
          title="Shorter goal"
          before={goal}
          after={shorter}
          onAccept={() => {
            setGoal(shorter);
            setSuggested(false);
          }}
          onDiscard={() => setSuggested(false)}
        />
      ) : (
        <Button size="sm" variant="secondary" className="self-start" onClick={() => setSuggested(true)}>
          Make it shorter
        </Button>
      )}
    </div>
  );
}
