import { IconButton, PromptInput } from "@brifl/react";
import { PaperclipIcon } from "@phosphor-icons/react";

export default function PromptInputDemo() {
  return (
    <PromptInput
      className="max-w-150"
      aria-label="Message to the assistant"
      placeholder="Describe your project"
      onSend={(text) => console.log(text)}
      tools={
        <IconButton size="sm" variant="text" aria-label="Attach a file">
          <PaperclipIcon />
        </IconButton>
      }
    />
  );
}
