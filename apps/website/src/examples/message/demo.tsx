import { IconButton, Message, MessageActions, MessageText } from "@brifl/react";
import { ArrowClockwiseIcon, CopyIcon } from "@phosphor-icons/react";

export default function MessageDemo() {
  return (
    <div className="flex w-full max-w-150 flex-col gap-6">
      <Message from="user">
        <MessageText>When can we launch?</MessageText>
      </Message>
      <Message from="assistant">
        <MessageText>
          In the second week of March, if the design is approved by 20 January.
        </MessageText>
        <MessageActions>
          <IconButton size="sm" variant="text" aria-label="Copy">
            <CopyIcon />
          </IconButton>
          <IconButton size="sm" variant="text" aria-label="Try again">
            <ArrowClockwiseIcon />
          </IconButton>
        </MessageActions>
      </Message>
    </div>
  );
}
