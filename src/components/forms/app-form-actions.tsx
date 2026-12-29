
import { Group, Button, type ButtonProps } from "@mantine/core";

type AppFormActionsProps = {
  submitLabel?: string;
  cancelLabel?: string;
  submitProps?: ButtonProps;
  cancelProps?: ButtonProps;
  onCancel?: () => void;
  loading?: boolean;
  disabled?: boolean;
};

export function AppFormActions({
  submitLabel = "Save",
  cancelLabel = "Cancel",
  submitProps,
  cancelProps,
  onCancel,
  loading = false,
  disabled = false,
}: AppFormActionsProps) {
  return (
    <Group justify="flex-end" mt="md">
      {onCancel && (
        <Button
          variant="default"
          onClick={onCancel}
          disabled={loading}
          {...cancelProps}
        >
          {cancelLabel}
        </Button>
      )}

      <Button
        type="submit"
        loading={loading}
        disabled={disabled}
        {...submitProps}
      >
        {submitLabel}
      </Button>
    </Group>
  );
}
