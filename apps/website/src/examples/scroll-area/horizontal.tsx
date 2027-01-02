import { ScrollArea, Tag } from "@brifl/react";

const topics = ["Branding", "Websites", "Illustration", "Packaging", "Photography", "Animation", "Social media"];

export default function ScrollAreaHorizontal() {
  return (
    <ScrollArea orientation="horizontal" aria-label="Topics" className="w-full max-w-80">
      <div className="flex w-max gap-2 pb-4">
        {topics.map((topic) => (
          <Tag key={topic}>{topic}</Tag>
        ))}
      </div>
    </ScrollArea>
  );
}
