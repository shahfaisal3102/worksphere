
import { Group, Stack, Text } from "@mantine/core";
import { IconCalendar } from "@tabler/icons-react";

import { AppCard } from "@/components/ui/app-card";
import { AppBadge } from "@/components/ui/app-badge";
import { AppAvatar } from "@/components/ui/app-avatar";

type ProjectCardProps = {
  name: string;
  description: string;
  status: "active" | "completed" | "on_hold";
  dueDate: string;
  members: string[];
};

const statusConfig = {
  active: { label: "Active", color: "green" },
  completed: { label: "Completed", color: "blue" },
  on_hold: { label: "On Hold", color: "yellow" },
} as const;

export function ProjectCard({
  name,
  description,
  status,
  dueDate,
  members,
}: ProjectCardProps) {
  const config = statusConfig[status];

  return (
    <AppCard>
      <Stack gap="md">
        <Group justify="space-between">
          <Text fw={600}>{name}</Text>
          <AppBadge color={config.color}>
            {config.label}
          </AppBadge>
        </Group>

        <Text size="sm" c="dimmed">
          {description}
        </Text>

        <Group justify="space-between">
          <Group gap={6}>
            <IconCalendar size={16} />
            <Text size="xs">{dueDate}</Text>
          </Group>

          <Group gap={-8}>
            {members.map((member) => (
              <AppAvatar
                key={member}
                name={member}
                size="sm"
              />
            ))}
          </Group>
        </Group>
      </Stack>
    </AppCard>
  );
}
