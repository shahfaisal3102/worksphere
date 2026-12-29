
import {
  Card,
  Group,
  Stack,
  Text,
  ThemeIcon,
  type CardProps,
} from "@mantine/core";
import type { ReactNode } from "react";

type AppStatCardProps = CardProps & {
  title: string;
  value: string | number;
  icon?: ReactNode;
  description?: string;
  color?: string;
};

export function AppStatCard({
  title,
  value,
  icon,
  description,
  color = "blue",
  ...props
}: AppStatCardProps) {
  return (
    <Card
      padding="lg"
      radius="md"
      withBorder
      {...props}
    >
      <Group justify="space-between" align="flex-start">
        <Stack gap={4}>
          <Text size="sm" c="dimmed" fw={500}>
            {title}
          </Text>

          <Text size="xl" fw={700}>
            {value}
          </Text>
        </Stack>

        {icon && (
          <ThemeIcon
            color={color}
            variant="light"
            size="xl"
            radius="md"
          >
            {icon}
          </ThemeIcon>
        )}
      </Group>

      {description && (
        <Text size="xs" c="dimmed" mt="md">
          {description}
        </Text>
      )}
    </Card>
  );
}
