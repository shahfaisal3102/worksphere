
"use client";

import { useState } from "react";
import { Stack, Text } from "@mantine/core";

import { AppCard } from "@/components/ui/app-card";
import { AppDatePicker } from "@/components/ui/app-date-picker";

export function ProjectScheduleForm() {
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);

  return (
    <AppCard
      title="Project Schedule"
      description="Set your project timeline."
    >
      <Stack mt="md">
        <AppDatePicker
          label="Project Start Date"
          placeholder="Select start date"
          value={startDate}
          onChange={setStartDate}
          valueFormat="DD MMM YYYY"
        />

        <AppDatePicker
          label="Project End Date"
          placeholder="Select end date"
          value={endDate}
          onChange={setEndDate}
          minDate={startDate ?? undefined}
          valueFormat="DD MMM YYYY"
        />

        <Text size="sm" c="dimmed">
          Start: {startDate ?? "Not selected"}
        </Text>

        <Text size="sm" c="dimmed">
          End: {endDate ?? "Not selected"}
        </Text>
      </Stack>
    </AppCard>
  );
}
