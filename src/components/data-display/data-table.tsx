
import type { ReactNode } from "react";
import { Table, Text } from "@mantine/core";

export type DataTableColumn<T> = {
    key: keyof T;
    title: string;
    render?: (record: T) => ReactNode;
};

type DataTableProps<T> = {
    data: T[];
    columns: DataTableColumn<T>[];
    getRowId: (record: T) => string | number;
};

export function DataTable<T>({
    data,
    columns,
    getRowId,
}: DataTableProps<T>) {
    return (
        <Table
            striped
            highlightOnHover
            withTableBorder
            withColumnBorders={false}
            c="dark.9"
            bg="white"
        >
            <Table.Thead>
                <Table.Tr>
                    {columns.map((column) => (
                        <Table.Th key={String(column.key)}>
                            {column.title}
                        </Table.Th>
                    ))}
                </Table.Tr>
            </Table.Thead>

            <Table.Tbody>
                {data.map((record) => (
                    <Table.Tr key={getRowId(record)}>
                        {columns.map((column) => (
                            <Table.Td key={String(column.key)}>
                                {column.render
                                    ? column.render(record)
                                    : String(record[column.key] ?? "")}
                            </Table.Td>
                        ))}
                    </Table.Tr>
                ))}

                {data.length === 0 && (
                    <Table.Tr>
                        <Table.Td colSpan={columns.length}>
                            <Text ta="center" c="dimmed" py="md">
                                No records found
                            </Text>
                        </Table.Td>
                    </Table.Tr>
                )}
            </Table.Tbody>
        </Table>
    );
}
