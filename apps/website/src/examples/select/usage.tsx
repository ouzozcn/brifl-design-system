import { Select, SelectContent, SelectItem, SelectTrigger } from "@brifl/react";

<Select items={{ view: "Can view", edit: "Can edit" }}>
  <SelectTrigger aria-label="Permission" placeholder="Select an option" />
  <SelectContent>
    <SelectItem value="view">Can view</SelectItem>
    <SelectItem value="edit">Can edit</SelectItem>
  </SelectContent>
</Select>
