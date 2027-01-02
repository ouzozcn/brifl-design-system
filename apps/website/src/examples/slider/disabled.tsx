import { Slider } from "@brifl/react";

export default function SliderDisabled() {
  return <Slider className="max-w-125" aria-label="Volume" disabled defaultValue={50} />;
}
