
import {
  MultiSelect,
  type MultiSelectProps,
} from "@mantine/core";

export type AppMultiSelectProps = MultiSelectProps;

export function AppMultiSelect({
  radius = "md",
  size = "md",
  searchable = true,
  clearable = true,
  ...props
}: AppMultiSelectProps) {
  return (
    <MultiSelect
      radius={radius}
      size={size}
      searchable={searchable}
      clearable={clearable}
      {...props}
    />
  );
}
