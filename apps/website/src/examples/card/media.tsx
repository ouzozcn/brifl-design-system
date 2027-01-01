import { Card, CardContent, CardDescription, CardMedia, CardTitle } from "@brifl/react";
import { CodeIcon, DesktopIcon, DeviceMobileIcon } from "@phosphor-icons/react";

export default function BriefCards() {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      <Card className="w-55">
        <CardMedia className="bg-brifl-secondary-10 text-brifl-ink">
          <DeviceMobileIcon />
        </CardMedia>
        <CardContent>
          <CardTitle>Mobile App Design</CardTitle>
          <CardDescription>5 Responses</CardDescription>
        </CardContent>
      </Card>
      <Card className="w-55">
        <CardMedia className="bg-brifl-secondary-4 text-brifl-ink">
          <DesktopIcon />
        </CardMedia>
        <CardContent>
          <CardTitle>Web UI Brief</CardTitle>
          <CardDescription>No Response</CardDescription>
        </CardContent>
      </Card>
      <Card className="w-55">
        <CardMedia className="bg-brifl-secondary-9 text-brifl-ink">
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
