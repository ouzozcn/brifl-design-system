import {
  Avatar,
  Comment,
  CommentActions,
  CommentReplies,
  CommentReplyButton,
  CommentReplyForm,
  CommentText,
  IconButton,
} from "@brifl/react";
import { PaperclipIcon } from "@phosphor-icons/react";
import { useState } from "react";

export default function CommentReply() {
  const [replies, setReplies] = useState(["I can do it today."]);
  const [writing, setWriting] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <Comment
      className="max-w-150"
      avatar={<Avatar name="Clara Schmidt" color="amber" />}
      author="Clara Schmidt"
      detail="User Experience Designer"
      time="30 mins ago"
    >
      <CommentText>Who can check the numbers?</CommentText>
      <CommentActions>
        <CommentReplyButton count={replies.length} aria-expanded={writing} onClick={() => setWriting(!writing)} />
      </CommentActions>
      {writing && (
        <CommentReplyForm
          placeholder="Reply to Clara Schmidt"
          onReply={(text) => {
            setReplies([...replies, text]);
            setWriting(false);
            setOpen(true);
          }}
          tools={
            <IconButton type="button" size="sm" variant="text" aria-label="Attach a file" className="text-placeholder">
              <PaperclipIcon className="size-6!" />
            </IconButton>
          }
        />
      )}
      <CommentReplies open={open} onOpenChange={setOpen}>
        {replies.map((reply, index) => (
          <Comment key={index} avatar={<Avatar name="Ulke Regal" color="navy" />} author="Ulke Regal">
            <CommentText>
              <a href="#clara">Clara Schmidt</a> {reply}
            </CommentText>
          </Comment>
        ))}
      </CommentReplies>
    </Comment>
  );
}
