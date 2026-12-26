import { Pagination, PaginationJumper } from "@brifl/react";

export default function PaginationJump() {
  return (
    <Pagination count={20}>
      <PaginationJumper />
    </Pagination>
  );
}
