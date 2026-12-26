import { Pagination } from "@brifl/react";

export default function PaginationLinks() {
  return <Pagination count={5} page={2} getHref={(page) => `#page-${page}`} />;
}
