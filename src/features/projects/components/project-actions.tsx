
"use client";

import { Group, ActionIcon } from "@mantine/core";
import { IconEdit, IconTrash, IconEye } from "@tabler/icons-react";

import { AppTooltip } from "@/components/ui/app-tooltip";

export function ProjectActions() {
  return (
    <Group gap="sm">
      <AppTooltip label="View project">
        <ActionIcon variant="light" color="blue">
          <IconEye size={18} />
        </ActionIcon>
      </AppTooltip>

      <AppTooltip label="Edit project">
        <ActionIcon variant="light" color="green">
          <IconEdit size={18} />
        </ActionIcon>
      </AppTooltip>

      <AppTooltip label="Delete project">
        <ActionIcon variant="light" color="red">
          <IconTrash size={18} />
        </ActionIcon>
      </AppTooltip>
    </Group>
  );
}
