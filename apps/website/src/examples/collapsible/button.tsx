import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger, List, ListItem, ListItemContent, ListItemTitle } from "@brifl/react";
import { useState } from "react";

export default function CollapsibleButton() {
  const [open, setOpen] = useState(false);
  return (
    <Collapsible className="max-w-80" open={open} onOpenChange={setOpen}>
      <List>
        <ListItem>
          <ListItemContent>
            <ListItemTitle>Spring campaign</ListItemTitle>
          </ListItemContent>
        </ListItem>
      </List>
      <CollapsibleContent>
        <List>
          {["New logo", "Team photos"].map((name) => (
            <ListItem key={name}>
              <ListItemContent>
                <ListItemTitle>{name}</ListItemTitle>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
      </CollapsibleContent>
      <CollapsibleTrigger
        className="mt-3 w-full"
        render={<Button variant="secondary">{open ? "Show less" : "Show 2 more"}</Button>}
      />
    </Collapsible>
  );
}
