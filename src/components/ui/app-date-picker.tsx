
import {
  DatePickerInput,
  type DatePickerInputProps,
} from "@mantine/dates";

export type AppDatePickerProps = DatePickerInputProps;

export function AppDatePicker({
  radius = "md",
  size = "md",
  clearable = true,
  ...props
}: AppDatePickerProps) {
  return (
    <DatePickerInput
      radius={radius}
      size={size}
      clearable={clearable}
      {...props}
    />
  );
}
