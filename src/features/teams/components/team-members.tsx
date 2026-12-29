
import { Group, Stack, Text } from "@mantine/core";

import { AppAvatar } from "@/components/ui/app-avatar";
import { AppCard } from "@/components/ui/app-card";
import { AppBadge } from "@/components/ui/app-badge";

const members = [
  {
    id: 1,
    name: "Faisal Khan",
    role: "Project Manager",
    color: "blue",
  },
  {
    id: 2,
    name: "Ahmed Ali",
    role: "Frontend Developer",
    color: "green",
  },
  {
    id: 3,
    name: "Sara Sharma",
    role: "UI Designer",
    color: "grape",
  },
];

export function TeamMembers() {
  return (
    <AppCard
      title="Team Members"
      description="People working on this project."
    >
      <Stack mt="md" gap="md">
        {members.map((member) => (
          <Group key={member.id}>
            <AppAvatar
              name={member.name}
              color={member.color}
              size="lg"
            />

            <Stack gap={2} style={{ flex: 1 }}>
              <Text size="sm" fw={600}>
                {member.name}
              </Text>

              <Text size="xs" c="dimmed">
                {member.role}
              </Text>
            </Stack>

            <AppBadge color={member.color}>
              Active
            </AppBadge>
          </Group>
        ))}
      </Stack>
    </AppCard>
  );
}
