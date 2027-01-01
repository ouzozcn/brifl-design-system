import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardMedia,
  CardTitle,
} from "@brifl/react";
import { DeviceMobileIcon } from "@phosphor-icons/react";

export default function CardDemo() {
  return (
    <Card className="w-full max-w-80">
      <CardMedia className="bg-brifl-secondary-10 text-brifl-ink">
        <DeviceMobileIcon />
      </CardMedia>
      <CardContent>
        <CardTitle>Mobile App Design</CardTitle>
        <CardDescription>Tell the team what the app should do, and for whom.</CardDescription>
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
