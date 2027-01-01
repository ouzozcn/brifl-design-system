import { Message, MessageText } from "@brifl/react";

export default function MessageStreaming() {
  return (
    <div className="flex w-full max-w-150 flex-col gap-6">
      <Message from="assistant" streaming>
        <MessageText />
      </Message>
      <Message from="assistant" streaming>
        <MessageText>
          <p>In the second week of</p>
        </MessageText>
      </Message>
    </div>
  );
}
