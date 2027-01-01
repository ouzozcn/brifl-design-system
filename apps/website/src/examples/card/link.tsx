import { Card, CardContent, CardDescription, CardTitle } from "@brifl/react";

export default function CardLink() {
  return (
    <Card className="w-full max-w-80" render={<a href="https://tailwindcss.com" />}>
      <CardContent>
        <CardTitle>Tailwind CSS</CardTitle>
        <CardDescription>The styling behind every brifl UI component.</CardDescription>
      </CardContent>
    </Card>
  );
}
