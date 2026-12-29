
import type { ReactNode } from "react";
import { Stack, Text } from "@mantine/core";

type AppFormFieldProps = {
  label: string;
  description?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
};

export function AppFormField({
  label,
  description,
  error,
  required = false,
  children,
}: AppFormFieldProps) {
  return (
    <Stack gap={6}>
      <Text size="sm" fw={500}>
        {label}
        {required && (
          <Text component="span" c="red" ml={4}>
            *
          </Text>
        )}
      </Text>

      {description && (
        <Text size="xs" c="dimmed">
          {description}
        </Text>
      )}

      {children}

      {error && (
        <Text size="xs" c="red">
          {error}
        </Text>
      )}
    </Stack>
  );
}
