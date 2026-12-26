import { CodeIcon, ComputerIcon, IphoneIcon } from "@brifl/icons";
import { Card, CardContent, CardDescription, CardMedia, CardTitle } from "@brifl/react";

export default function BriefCards() {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      <Card className="w-55">
        <CardMedia className="bg-brifl-secondary-10">
          <IphoneIcon />
        </CardMedia>
        <CardContent>
          <CardTitle>Mobile App Design</CardTitle>
          <CardDescription>5 Responses</CardDescription>
        </CardContent>
      </Card>
      <Card className="w-55">
        <CardMedia className="bg-brifl-secondary-4">
          <ComputerIcon />
        </CardMedia>
        <CardContent>
          <CardTitle>Web UI Brief</CardTitle>
          <CardDescription>No Response</CardDescription>
        </CardContent>
      </Card>
      <Card className="w-55">
        <CardMedia className="bg-brifl-secondary-9">
          <CodeIcon />
        </CardMedia>
        <CardContent>
          <CardTitle>Front-end Brief</CardTitle>
          <CardDescription>102 Responses</CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
