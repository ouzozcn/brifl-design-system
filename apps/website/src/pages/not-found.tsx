import { Link } from "react-router";

import { siteButton } from "../layout/site-button";

export function NotFoundPage() {
  return (
    <div className="m-auto flex flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="font-brifl text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="text-quiet">There is no page at this address.</p>
      <Link to="/components" className={siteButton}>
        See all components
      </Link>
    </div>
  );
}
