
import {
  Select,
  type SelectProps,
} from "@mantine/core";

export type AppSelectProps = SelectProps;

export function AppSelect({
  radius = "md",
  size = "md",
  ...props
}: AppSelectProps) {
  return (
    <Select
      radius={radius}
      size={size}
      {...props}
    />
  );
}
