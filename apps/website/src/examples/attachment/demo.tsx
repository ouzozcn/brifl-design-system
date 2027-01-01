import { Attachment, AttachmentList } from "@brifl/react";
import { FilePdfIcon } from "@phosphor-icons/react";

export default function AttachmentDemo() {
  return (
    <AttachmentList>
      <Attachment name="Kick-off notes.pdf" detail="PDF, 1.2 MB" icon={<FilePdfIcon />} />
    </AttachmentList>
  );
}
