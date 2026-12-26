import { Pagination, PaginationPageSize } from "@brifl/react";

export default function PaginationSize() {
  return (
    <Pagination count={5}>
      <PaginationPageSize defaultValue={20} />
    </Pagination>
  );
}
