import { Button, toast, Toaster } from "@brifl/react";

<>
  <Button onClick={() => toast.success("Saved")}>Save</Button>
  {/* Once in the whole app */}
  <Toaster />
</>
