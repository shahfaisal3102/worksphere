
import {
  Pagination,
  type PaginationProps,
} from "@mantine/core";

export type AppPaginationProps = PaginationProps;

export function AppPagination({
  value,
  onChange,
  total,
  siblings = 1,
  boundaries = 1,
  withEdges = true,
  ...props
}: AppPaginationProps) {
  return (
    <Pagination
      value={value}
      onChange={onChange}
      total={total}
      siblings={siblings}
      boundaries={boundaries}
      withEdges={withEdges}
      {...props}
    />
  );
}
