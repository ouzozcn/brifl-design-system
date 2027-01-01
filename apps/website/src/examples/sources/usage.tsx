import { Citation, MessageText, Source, SourceList } from "@brifl/react";

<>
  <MessageText>
    <p>
      The launch is in March.
      <Citation number={1} title="Kick-off notes.pdf" href="/files/notes" origin="Page 2">
        “March at the latest.”
      </Citation>
    </p>
  </MessageText>
  <SourceList>
    <Source title="Kick-off notes.pdf" href="/files/notes" origin="Page 2" />
  </SourceList>
</>
