import { Banner } from "@brifl/react";
import { useState } from "react";

export default function BannerDemo() {
  const [open, setOpen] = useState(true);
  return (
    open && (
      <Banner status="success" className="max-w-150" onClose={() => setOpen(false)}>
        Your brief has been sent
      </Banner>
    )
  );
}
