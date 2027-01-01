import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  IconButton,
  List,
  ListItem,
  ListItemActions,
  ListItemContent,
  ListItemMedia,
  ListItemTitle,
} from "@brifl/react";
import {
  CheckSquareIcon,
  DotsThreeIcon,
  HandWavingIcon,
  RadioButtonIcon,
  TextAaIcon,
  TextAlignLeftIcon,
} from "@phosphor-icons/react";
import { useState } from "react";

const questions = [
  { title: "Welcome screen", icon: <HandWavingIcon />, color: "bg-primary text-primary-foreground" },
  { title: "What problem are we solving?", icon: <TextAlignLeftIcon />, color: "bg-brifl-orange text-brifl-ink" },
  { title: "What should we deliver for this campaign?", icon: <CheckSquareIcon />, color: "bg-brifl-secondary-4 text-brifl-ink" },
  { title: "Where will most people see this campaign?", icon: <RadioButtonIcon />, color: "bg-brifl-secondary-6 text-brifl-ink" },
  { title: "Which typeface style do you prefer?", icon: <TextAaIcon />, color: "bg-brifl-yellow text-brifl-ink" },
];

export default function QuestionList() {
  const [selected, setSelected] = useState("Which typeface style do you prefer?");

  return (
    <List aria-label="Questions" className="max-w-85">
      {questions.map(({ title, icon, color }) => (
        <ListItem key={title} selected={title === selected}>
          <ListItemMedia className={color}>{icon}</ListItemMedia>
          <ListItemContent>
            <ListItemTitle render={<button type="button" onClick={() => setSelected(title)} />}>{title}</ListItemTitle>
          </ListItemContent>
          {title === selected && (
            <ListItemActions>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <IconButton size="sm" variant="text" aria-label="More actions">
                      <DotsThreeIcon />
                    </IconButton>
                  }
                />
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Duplicate</DropdownMenuItem>
                  <DropdownMenuItem>Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </ListItemActions>
          )}
        </ListItem>
      ))}
    </List>
  );
}
