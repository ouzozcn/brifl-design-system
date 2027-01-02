import { Toggle } from "@brifl/react";

export default function DisabledToggle() {
  return (
    <div className="flex gap-4">
      <Toggle disabled>Show grid</Toggle>
      <Toggle disabled defaultPressed>
        Show rulers
      </Toggle>
    </div>
  );
}
