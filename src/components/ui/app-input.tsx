import {
  TextInput,
  type TextInputProps,
} from "@mantine/core";

export type AppInputProps = TextInputProps;

export function AppInput({
  radius = "md",
  size = "md",
  ...props
}: AppInputProps) {
  return (
    <TextInput
      radius={radius}
      size={size}
      {...props}
    />
  );
}
