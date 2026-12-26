import { NumberInput } from "@brifl/react";

export default function Numbers() {
  return (
    <div className="flex flex-wrap gap-4">
      <NumberInput aria-label="People" defaultValue={12} min={1} max={99} />
      <NumberInput
        aria-label="Budget"
        defaultValue={1200}
        step={50}
        format={{ style: "currency", currency: "EUR", maximumFractionDigits: 0 }}
      />
      <NumberInput aria-label="Pages" defaultValue={8} disabled />
    </div>
  );
}
