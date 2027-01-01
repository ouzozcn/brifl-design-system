import { Source, SourceList } from "@brifl/react";

export default function SourcesPlain() {
  return (
    <SourceList className="max-w-150" title="Based on">
      <Source title="Your kick-off call" origin="9 December, 32 minutes" />
      <Source title="The last 3 app projects" origin="Private to your team" />
    </SourceList>
  );
}
