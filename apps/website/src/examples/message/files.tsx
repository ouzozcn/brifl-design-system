import { Attachment, AttachmentList, Message, MessageText } from "@brifl/react";
import { FilePdfIcon } from "@phosphor-icons/react";

export default function MessageFiles() {
  return (
    <Message from="user" className="max-w-150">
      <AttachmentList>
        <Attachment name="Kick-off notes.pdf" detail="PDF, 1.2 MB" icon={<FilePdfIcon />} />
      </AttachmentList>
      <MessageText>Write a brief from my notes.</MessageText>
    </Message>
  );
}
