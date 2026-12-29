
import {
  Checkbox,
  type CheckboxProps,
} from "@mantine/core";

export type AppCheckboxProps = CheckboxProps;

export function AppCheckbox({
  color = "blue",
  radius = "sm",
  size = "md",
  ...props
}: AppCheckboxProps) {
  return (
    <Checkbox
      color={color}
      radius={radius}
      size={size}
      {...props}
    />
  );
}
