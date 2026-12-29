
"use client";

import { useMemo } from "react";
import {
  Stack,
  Group,
  Text,
  Select,
} from "@mantine/core";

import { AppPagination } from "@/components/data-display/app-pagination";
import { usePagination } from "@/hooks/use-pagination";

const projects = [
  "WorkSphere",
  "ATELIER",
  "CRM Application",
  "E-commerce Website",
  "School Management",
  "Library Management",
  "HR Management",
  "Finance Dashboard",
  "Portfolio Website",
  "Task Manager",
  "Analytics Dashboard",
  "Inventory System",
];

export function ProjectPagination() {
  const {
    currentPage,
    pageSize,
    totalPages,
    startIndex,
    endIndex,
    goToPage,
    changePageSize,
  } = usePagination({
    totalItems: projects.length,
    initialPageSize: 5,
  });

  const currentProjects = useMemo(
    () => projects.slice(startIndex, endIndex),
    [startIndex, endIndex]
  );

  return (
    <Stack gap="md">
      {currentProjects.map((project) => (
        <Text key={project}>{project}</Text>
      ))}

      <Group justify="space-between">
        <Text size="sm" c="dimmed">
          Showing {projects.length === 0 ? 0 : startIndex + 1}
          {"–"}
          {Math.min(endIndex, projects.length)} of {projects.length}
        </Text>

        <Group>
          <Select
            w={100}
            value={String(pageSize)}
            onChange={(value) => {
              if (value) changePageSize(Number(value));
            }}
            data={[
              { value: "5", label: "5 / page" },
              { value: "10", label: "10 / page" },
              { value: "20", label: "20 / page" },
            ]}
          />

          <AppPagination
            value={currentPage}
            onChange={goToPage}
            total={totalPages}
          />
        </Group>
      </Group>
    </Stack>
  );
}
