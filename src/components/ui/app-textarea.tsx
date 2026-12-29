
import {
  Textarea,
  type TextareaProps,
} from "@mantine/core";

export type AppTextareaProps = TextareaProps;

export function AppTextarea({
  radius = "md",
  size = "md",
  minRows = 3,
  autosize = true,
  ...props
}: AppTextareaProps) {
  return (
    <Textarea
      radius={radius}
      size={size}
      minRows={minRows}
      autosize={autosize}
      {...props}
    />
  );
}
