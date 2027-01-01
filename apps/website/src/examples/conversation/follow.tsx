import { Button, Conversation, Message, MessageText } from "@brifl/react";
import { useEffect, useState } from "react";

const words =
  "The notes describe a booking app for small studios. People choose a day, pick a free hour and pay a deposit. The studio gets a message, and can move the booking with one tap. Anna Berg wants it on iOS and Android, before the spring season. She also asks for a calendar that several people can share, and for reminders on the day before.".split(
    " ",
  );

export default function ConversationFollow() {
  const [count, setCount] = useState(words.length);
  const streaming = count < words.length;

  useEffect(() => {
    if (!streaming) return;
    const timer = setTimeout(() => setCount(count + 1), 80);
    return () => clearTimeout(timer);
  }, [count, streaming]);

  return (
    <div className="flex h-72 w-full max-w-100 flex-col gap-3">
      <Conversation className="rounded-xl border border-border">
        <Message from="user">
          <MessageText>Sum up my kick-off notes.</MessageText>
        </Message>
        <Message from="assistant" streaming={streaming}>
          <MessageText>{count > 0 && <p>{words.slice(0, count).join(" ")}</p>}</MessageText>
        </Message>
      </Conversation>
      <Button size="sm" variant="secondary" className="self-start" disabled={streaming} onClick={() => setCount(0)}>
        Reply again
      </Button>
    </div>
  );
}
