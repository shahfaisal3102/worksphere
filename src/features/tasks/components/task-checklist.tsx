
"use client";

import { useState } from "react";
import { Stack, Text } from "@mantine/core";

import { AppCard } from "@/components/ui/app-card";
import { AppCheckbox } from "@/components/ui/app-checkbox";

const initialTasks = [
  { id: 1, title: "Create project structure", completed: true },
  { id: 2, title: "Configure authentication", completed: false },
  { id: 3, title: "Build dashboard UI", completed: false },
  { id: 4, title: "Implement task management", completed: false },
];

export function TaskChecklist() {
  const [tasks, setTasks] = useState(initialTasks);

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  function toggleTask(id: number) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  return (
    <AppCard
      title="Project Checklist"
      description="Track your project setup progress."
    >
      <Stack mt="md" gap="sm">
        {tasks.map((task) => (
          <AppCheckbox
            key={task.id}
            label={task.title}
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
          />
        ))}

        <Text size="sm" c="dimmed">
          Completed: {completedCount}/{tasks.length}
        </Text>
      </Stack>
    </AppCard>
  );
}
