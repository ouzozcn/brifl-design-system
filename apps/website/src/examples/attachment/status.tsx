import { Attachment, AttachmentList } from "@brifl/react";
import { useState } from "react";

const files = [
  { name: "Kick-off notes.pdf", detail: "PDF, 1.2 MB", status: "ready" },
  { name: "Logo sketches.png", detail: "Uploading", status: "uploading" },
  { name: "Studio tour.mov", detail: "Larger than 50 MB", status: "error" },
] as const;

export default function AttachmentStatus() {
  const [removed, setRemoved] = useState<string[]>([]);
  return (
    <AttachmentList>
      {files
        .filter(({ name }) => !removed.includes(name))
        .map((file) => (
          <Attachment key={file.name} {...file} onRemove={() => setRemoved([...removed, file.name])} />
        ))}
    </AttachmentList>
  );
}
