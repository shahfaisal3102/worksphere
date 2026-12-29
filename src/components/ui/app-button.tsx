import { Button, type ButtonProps, } from "@mantine/core";

export type AppButtonProps = ButtonProps & {
  // Add custom properties here later if required
};

export function AppButton({
  children,
  ...props
}: AppButtonProps) {
  return (
    <Button
      radius="md"
      {...props}
    >
      {children}
    </Button>
  );
}
