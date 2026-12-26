import { Button } from "@brifl/react";

export default function LinkButton() {
  return (
    <Button
      variant="secondary"
      nativeButton={false}
      role="link"
      render={<a href="https://base-ui.com" />}
    >
      Open Base UI
    </Button>
  );
}
