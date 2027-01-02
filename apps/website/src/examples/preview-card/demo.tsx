import { Avatar, PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@brifl/react";

export default function PreviewCardDemo() {
  return (
    <p className="text-sm">
      The brief is by{" "}
      <PreviewCard>
        <PreviewCardTrigger href="#clara">Clara Schmidt</PreviewCardTrigger>
        <PreviewCardContent className="flex gap-3">
          <Avatar name="Clara Schmidt" aria-hidden />
          <div>
            <p className="font-medium">Clara Schmidt</p>
            <p className="text-muted-foreground">Designer in Berlin. Draws logos and posters.</p>
          </div>
        </PreviewCardContent>
      </PreviewCard>
      .
    </p>
  );
}
