
"use client";

import { useState } from "react";
import { Stack, Text } from "@mantine/core";

import { AppCard } from "@/components/ui/app-card";
import { AppTextarea } from "@/components/ui/app-textarea";

export function ProjectDescriptionForm() {
  const [description, setDescription] = useState("");

  return (
    <AppCard
      title="Project Description"
      description="Add details about your project."
    >
      <Stack mt="md">
        <AppTextarea
          label="Description"
          placeholder="Describe your project..."
          value={description}
          onChange={(event) =>
            setDescription(event.currentTarget.value)
          }
          minRows={4}
          maxRows={8}
          maxLength={500}
        />

        <Text size="xs" c="dimmed" ta="right">
          {description.length}/500 characters
        </Text>
      </Stack>
    </AppCard>
  );
}
