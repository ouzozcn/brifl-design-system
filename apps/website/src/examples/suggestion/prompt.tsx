import { PromptInput, Suggestion, SuggestionList } from "@brifl/react";
import { useState } from "react";

const ideas = ["Write a follow-up for Friday", "Make a budget table"];

export default function SuggestionPrompt() {
  const [text, setText] = useState("");
  return (
    <div className="flex w-full max-w-150 flex-col gap-3">
      <SuggestionList>
        {ideas.map((idea) => (
          <Suggestion key={idea} onClick={() => setText(idea)}>
            {idea}
          </Suggestion>
        ))}
      </SuggestionList>
      <PromptInput
        aria-label="Message to the assistant"
        placeholder="Ask for a change, or something new"
        value={text}
        onValueChange={setText}
        onSend={(message) => console.log(message)}
      />
    </div>
  );
}
