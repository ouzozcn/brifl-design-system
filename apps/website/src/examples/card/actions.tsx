import { Button, Card, CardContent, CardDescription, CardFooter, CardTitle } from "@brifl/react";

export default function CardWithActions() {
  return (
    <Card className="max-w-80">
      <CardContent>
        <CardTitle>Creative campaign brief</CardTitle>
        <CardDescription>Tell the team what the campaign should achieve, and for whom.</CardDescription>
      </CardContent>
      <CardFooter>
        <Button size="sm">Open</Button>
        <Button size="sm" variant="text">
          Share
        </Button>
      </CardFooter>
    </Card>
  );
}
