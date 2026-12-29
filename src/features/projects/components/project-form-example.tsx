
"use client";

import { Stack } from "@mantine/core";

import { AppCard } from "@/components/ui/app-card";
import { AppInput } from "@/components/ui/app-input";
import { AppTextarea } from "@/components/ui/app-textarea";
import { AppFormField } from "@/components/forms/app-form-field";

export function ProjectFormExample() {
  return (
    <AppCard title="Create Project">
      <Stack mt="md">
        <AppFormField
          label="Project Name"
          description="Enter a unique project name."
          required
        >
          <AppInput placeholder="e.g. WorkSphere" />
        </AppFormField>

        <AppFormField
          label="Project Description"
          description="Explain the purpose of your project."
        >
          <AppTextarea placeholder="Describe your project..." />
        </AppFormField>

        <AppFormField
          label="Project Code"
          required
          error="Project code is required."
        >
          <AppInput placeholder="e.g. WS-001" />
        </AppFormField>
      </Stack>
    </AppCard>
  );
}
