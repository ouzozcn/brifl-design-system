import { Citation, Message, MessageText, Source, SourceList } from "@brifl/react";

export default function SourcesDemo() {
  return (
    <Message from="assistant" className="max-w-150">
      <MessageText>
        <p>
          The launch is in March.
          <Citation number={1} title="Kick-off notes.pdf" href="#notes" origin="Your file, page 2">
            “We want to be live before the spring season, so March at the latest.”
          </Citation>{" "}
          A later date would miss the busy months.
          <Citation number={2} title="How studios plan their year" href="#survey" origin="studio-survey.example">
            “Seven in ten close for two weeks or more in summer.”
          </Citation>
        </p>
      </MessageText>
      <SourceList>
        <Source title="Kick-off notes.pdf" href="#notes" origin="Your file, page 2" />
        <Source title="How studios plan their year" href="#survey" origin="studio-survey.example" />
      </SourceList>
    </Message>
  );
}
