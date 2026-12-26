import { Button } from "@brifl/react";
import { Link } from "react-router";

import { PageHeader } from "../layout/page-parts";

export function NotFoundPage() {
  return (
    <>
      <PageHeader title="Page not found" description="There is no page at this address." />
      <Button render={<Link to="/" />} nativeButton={false} role="link" className="self-start">
        Go to the overview
      </Button>
    </>
  );
}
