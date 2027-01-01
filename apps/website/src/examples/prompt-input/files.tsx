import {
  Attachment,
  AttachmentList,
  IconButton,
  PromptInput,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@brifl/react";
import { ImageIcon, PaperclipIcon } from "@phosphor-icons/react";
import { useState } from "react";

const modes = { fast: "Fast", careful: "Careful" };

export default function PromptInputFiles() {
  const [files, setFiles] = useState(["Logo sketches.png"]);
  return (
    <PromptInput
      className="max-w-150"
      aria-label="Message to the assistant"
      defaultValue="Use the colors from this sketch"
      onSend={() => setFiles([])}
      attachments={
        files.length > 0 && (
          <AttachmentList>
            {files.map((name) => (
              <Attachment key={name} name={name} detail="840 KB" icon={<ImageIcon />} onRemove={() => setFiles([])} />
            ))}
          </AttachmentList>
        )
      }
      tools={
        <>
          <IconButton size="sm" variant="text" aria-label="Attach a file" onClick={() => setFiles(["Logo sketches.png"])}>
            <PaperclipIcon />
          </IconButton>
          <Select defaultValue="fast" items={modes}>
            <SelectTrigger aria-label="Mode" className="h-8 w-auto border-transparent" />
            <SelectContent>
              <SelectItem value="fast">Fast</SelectItem>
              <SelectItem value="careful">Careful</SelectItem>
            </SelectContent>
          </Select>
        </>
      }
    />
  );
}
