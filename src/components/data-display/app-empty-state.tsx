
import type { ReactNode } from "react";
import { Stack, Text, Button } from "@mantine/core";

type AppEmptyStateProps = {
  title: string;
  description?: string;
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
};

export function AppEmptyState({
  title,
  description,
  icon,
  actionLabel,
  onAction,
}: AppEmptyStateProps) {
  return (
    <Stack
      align="center"
      justify="center"
      gap="sm"
      py="xl"
    >
      {icon}

      <Text fw={600} size="lg">
        {title}
      </Text>

      {description && (
        <Text size="sm" c="dimmed" ta="center">
          {description}
        </Text>
      )}

      {actionLabel && onAction && (
        <Button onClick={onAction} mt="sm">
          {actionLabel}
        </Button>
      )}
    </Stack>
  );
}
