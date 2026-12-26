import { Button, Divider } from "@brifl/react";

export default function DividerDemo() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-4">
      <Button>Sign in</Button>
      <Divider label="or" />
      <Button variant="secondary">Create an account</Button>
    </div>
  );
}
