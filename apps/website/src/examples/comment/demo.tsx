import {
  Avatar,
  Comment,
  CommentActions,
  CommentLikeButton,
  CommentReplyButton,
  CommentText,
} from "@brifl/react";
import { useState } from "react";

export default function CommentDemo() {
  const [liked, setLiked] = useState(false);
  return (
    <Comment
      className="max-w-150"
      avatar={<Avatar name="Clara Schmidt" color="amber" />}
      author="Clara Schmidt"
      detail="User Experience Designer"
      time="30 mins ago"
    >
      <CommentText>
        The second page is easier to read now. Could we move the budget to the top, so that people see it first?
      </CommentText>
      <CommentActions>
        <CommentLikeButton count={liked ? 5 : 4} pressed={liked} onPressedChange={setLiked} />
        <CommentReplyButton count={2} />
      </CommentActions>
    </Comment>
  );
}
