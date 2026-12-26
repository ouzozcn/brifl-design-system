import { Rating } from "@brifl/react";

export default function RatingStates() {
  return (
    <div className="flex flex-col gap-4">
      <Rating aria-label="Average" readOnly defaultValue={4} />
      <Rating aria-label="Your rating" disabled defaultValue={3} />
    </div>
  );
}
