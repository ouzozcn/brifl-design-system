import { Button } from "@brifl/react";
import type { CSSProperties } from "react";

const teal = {
  "--primary": "#0f766e",
  "--primary-hover": "#115e59",
  "--primary-active-border": "#14b8a6",
} as CSSProperties;

export default function TealArea() {
  return (
    <div style={teal}>
      <Button>Create Brief</Button>
    </div>
  );
}
