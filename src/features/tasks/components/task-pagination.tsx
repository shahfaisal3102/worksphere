
"use client";

import { useState } from "react";
import { Stack, Text } from "@mantine/core";

import { AppCard } from "@/components/ui/app-card";
import { AppPagination } from "@/components/data-display/app-pagination";

const tasks = Array.from({ length: 45 }, (_, index) => ({
  id: index + 1,
  title: `Task ${index + 1}`,
}));

const PAGE_SIZE = 10;

export function TaskPagination() {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(tasks.length / PAGE_SIZE);

  const startIndex = (page - 1) * PAGE_SIZE;

  const currentTasks = tasks.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  return (
    <AppCard
      title="Task List"
      description="Browse tasks using pagination."
    >
      <Stack mt="md">
        {currentTasks.map((task) => (
          <Text key={task.id} size="sm">
            {task.id}. {task.title}
          </Text>
        ))}

        <Text size="xs" c="dimmed">
          Page {page} of {totalPages}
        </Text>

        <AppPagination
          total={totalPages}
          value={page}
          onChange={setPage}
        />
      </Stack>
    </AppCard>
  );
}
