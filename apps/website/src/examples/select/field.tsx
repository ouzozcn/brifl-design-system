import {
  Button,
  Field,
  FieldError,
  FieldLabel,
  Form,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@brifl/react";

const permissions = { view: "Can view", edit: "Can edit" };

export default function PermissionForm() {
  return (
    <Form className="w-full max-w-sm">
      <Field name="permission">
        <FieldLabel>Permission</FieldLabel>
        <Select items={permissions} required>
          <SelectTrigger placeholder="Select an option" />
          <SelectContent>
            <SelectItem value="view">Can view</SelectItem>
            <SelectItem value="edit">Can edit</SelectItem>
          </SelectContent>
        </Select>
        <FieldError match="valueMissing">Choose a permission</FieldError>
      </Field>
      <Button type="submit" className="self-start">
        Save
      </Button>
    </Form>
  );
}
