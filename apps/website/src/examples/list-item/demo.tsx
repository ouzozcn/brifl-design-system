import {
  Button,
  IconButton,
  List,
  ListItem,
  ListItemActions,
  ListItemContent,
  ListItemDescription,
  ListItemMedia,
  ListItemTitle,
} from "@brifl/react";
import { CalendarBlankIcon, StarIcon } from "@phosphor-icons/react";
import { useState } from "react";

export default function ListItemDemo() {
  const [favorite, setFavorite] = useState(false);

  return (
    <List className="max-w-160">
      <ListItem className="max-sm:flex-wrap">
        <ListItemMedia className="size-12 bg-brifl-secondary-10 text-brifl-ink">
          <CalendarBlankIcon />
        </ListItemMedia>
        <ListItemContent>
          <ListItemTitle>Calendar</ListItemTitle>
          <ListItemDescription>Adds the deadline of every brief to your calendar.</ListItemDescription>
        </ListItemContent>
        <ListItemActions className="max-sm:basis-full max-sm:justify-end">
          <IconButton
            variant="text"
            aria-label="Favorite Calendar"
            aria-pressed={favorite}
            onClick={() => setFavorite(!favorite)}
          >
            <StarIcon weight={favorite ? "fill" : "regular"} className={favorite ? "text-brifl-amber" : undefined} />
          </IconButton>
          <Button aria-label="Connect Calendar">Connect</Button>
        </ListItemActions>
      </ListItem>
    </List>
  );
}
