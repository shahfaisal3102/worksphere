
"use client";

import { useState } from "react";
import { Stack, Text } from "@mantine/core";

import { AppCard } from "@/components/ui/app-card";
import { AppSelect } from "@/components/ui/app-select";

const priorities = [
  { value: "urgent", label: "Urgent" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

const statuses = [
  { value: "not_started", label: "Not Started" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "on_hold", label: "On Hold" },
];

export function SelectPlayground() {
  const [priority, setPriority] = useState<string | null>("medium");

  const [status, setStatus] = useState<string | null>(null);

  return (
    <Stack gap="lg">
      <AppCard
        title="Task Configuration"
        description="Select task priority and status."
      >
        <Stack mt="md" gap="md">
          <AppSelect
            label="Task Priority"
            placeholder="Select priority"
            data={priorities}
            value={priority}
            onChange={setPriority}
            searchable
            clearable
          />

          <AppSelect
            label="Task Status"
            placeholder="Select status"
            data={statuses}
            value={status}
            onChange={setStatus}
            clearable
          />
        </Stack>
      </AppCard>

      <AppCard title="Selected Values">
        <Text size="sm">
          Priority: {priority ?? "Not selected"}
        </Text>

        <Text size="sm">
          Status: {status ?? "Not selected"}
        </Text>
      </AppCard>
    </Stack>
  );
}
