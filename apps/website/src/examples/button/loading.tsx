import { Button } from "@brifl/react";
import { useState } from "react";

export default function LoadingButton() {
  const [loading, setLoading] = useState(false);

  function save() {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  }

  return (
    <Button loading={loading} onClick={save}>
      Save brief
    </Button>
  );
}
