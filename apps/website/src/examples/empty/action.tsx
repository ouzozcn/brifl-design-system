import { Button, Empty } from "@brifl/react";

export default function EmptyAction() {
  return (
    <Empty variant="no-access" action={<Button size="sm">Request access</Button>}>
      You do not have access to this form
    </Empty>
  );
}
