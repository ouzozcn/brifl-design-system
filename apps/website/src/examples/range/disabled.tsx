import { Range } from "@brifl/react";

export default function RangeDisabled() {
  return <Range className="max-w-125" aria-label="Volume" disabled defaultValue={50} />;
}
