import { ScrollArea } from "@brifl/react";

const changes = ["Goal", "Audience", "Budget", "Deadline", "Channels", "Colors", "Logo", "Pictures", "Tone", "Links"];

export default function ScrollAreaDemo() {
  return (
    <ScrollArea aria-label="Parts of the brief" className="h-60 w-full max-w-70 rounded-xl border border-border text-sm">
      <ul className="divide-y divide-border px-4">
        {changes.map((name) => (
          <li key={name} className="py-3">
            {name}
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
}
