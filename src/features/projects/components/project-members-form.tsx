
"use client";

import { useState } from "react";
import { Stack, Text } from "@mantine/core";

import { AppCard } from "@/components/ui/app-card";
import { AppMultiSelect } from "@/components/ui/app-multi-select";

const teamMembers = [
  { value: "1", label: "Faisal Khan" },
  { value: "2", label: "Ahmed Ali" },
  { value: "3", label: "Sara Sharma" },
  { value: "4", label: "Rahul Verma" },
  { value: "5", label: "Ayesha Khan" },
];

export function ProjectMembersForm() {
  const [members, setMembers] = useState<string[]>([]);

  return (
    <AppCard
      title="Project Members"
      description="Assign team members to this project."
    >
      <Stack mt="md">
        <AppMultiSelect
          label="Team Members"
          placeholder="Select team members"
          data={teamMembers}
          value={members}
          onChange={setMembers}
          maxValues={4}
        />

        <Text size="sm" c="dimmed">
          Selected members: {members.length}
        </Text>

        <Text size="xs" c="dimmed">
          IDs: {members.join(", ") || "No members selected"}
        </Text>
      </Stack>
    </AppCard>
  );
}
