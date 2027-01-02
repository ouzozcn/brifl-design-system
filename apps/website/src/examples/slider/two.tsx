import { Slider } from "@brifl/react";
import { useState } from "react";

export default function PriceRange() {
  const [price, setPrice] = useState<readonly number[]>([200, 700]);
  return (
    <div className="w-full max-w-125">
      <Slider
        aria-label="Price"
        thumbLabels={["Lowest price", "Highest price"]}
        value={price}
        onValueChange={setPrice}
        max={1000}
        step={50}
      />
      <p className="mt-4 text-center tabular-nums">
        €{price[0]} to €{price[1]}
      </p>
    </div>
  );
}
