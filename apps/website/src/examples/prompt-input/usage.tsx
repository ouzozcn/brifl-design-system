import { PromptInput } from "@brifl/react";

<PromptInput
  aria-label="Message to the assistant"
  placeholder="Describe your project"
  onSend={(text) => console.log(text)}
/>
