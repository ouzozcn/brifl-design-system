import { Conversation, Message, MessageText } from "@brifl/react";

export default function ConversationDemo() {
  return (
    <Conversation className="h-72 max-w-150 rounded-xl border border-border">
      <Message from="user">
        <MessageText>When can we launch?</MessageText>
      </Message>
      <Message from="assistant">
        <MessageText>In the second week of March, if the design is approved by 20 January.</MessageText>
      </Message>
      <Message from="user">
        <MessageText>What could delay it?</MessageText>
      </Message>
      <Message from="assistant">
        <MessageText>
          <p>Two things:</p>
          <ul>
            <li>The client has not named a contact for the review.</li>
            <li>Both app stores can take a week to approve a new app.</li>
          </ul>
        </MessageText>
      </Message>
    </Conversation>
  );
}
