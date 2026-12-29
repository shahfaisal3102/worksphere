
import {
  Table,
  type TableProps,
} from "@mantine/core";

export type AppTableProps = TableProps;

export function AppTable({
  striped = true,
  highlightOnHover = true,
  withTableBorder = true,
  withColumnBorders = false,
  ...props
}: AppTableProps) {
  return (
    <Table
      striped={striped}
      highlightOnHover={highlightOnHover}
      withTableBorder={withTableBorder}
      withColumnBorders={withColumnBorders}
      {...props}
    />
  );
}
