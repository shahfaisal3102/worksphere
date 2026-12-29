
"use client";

import { Tabs, Text, Stack } from "@mantine/core";

import { AppCard } from "@/components/ui/app-card";

export function ProjectDetailsTabs() {
  return (
    <AppCard title="Project Details">
      <Tabs defaultValue="overview">
        <Tabs.List>
          <Tabs.Tab value="overview">
            Overview
          </Tabs.Tab>

          <Tabs.Tab value="tasks">
            Tasks
          </Tabs.Tab>

          <Tabs.Tab value="members">
            Members
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="overview" pt="md">
          <Stack gap="xs">
            <Text fw={600}>WorkSphere Development</Text>
            <Text size="sm" c="dimmed">
              Manage projects, teams and tasks in one place.
            </Text>
          </Stack>
        </Tabs.Panel>

        <Tabs.Panel value="tasks" pt="md">
          <Text size="sm">
            Your project tasks will appear here.
          </Text>
        </Tabs.Panel>

        <Tabs.Panel value="members" pt="md">
          <Text size="sm">
            Your project members will appear here.
          </Text>
        </Tabs.Panel>
      </Tabs>
    </AppCard>
  );
}
