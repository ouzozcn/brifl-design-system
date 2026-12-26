import { Button, Tag } from "@brifl/react";
import { useState } from "react";

const allTools = ["Figma", "Tailwind CSS", "React"];

export default function RemovableTags() {
  const [tools, setTools] = useState(allTools);

  return (
    <div className="flex min-h-9 flex-wrap items-center gap-2">
      {tools.map((tool) => (
        <Tag key={tool} onRemove={() => setTools(tools.filter((other) => other !== tool))}>
          {tool}
        </Tag>
      ))}
      {tools.length < allTools.length && (
        <Button size="sm" variant="text" onClick={() => setTools(allTools)}>
          Reset
        </Button>
      )}
    </div>
  );
}
