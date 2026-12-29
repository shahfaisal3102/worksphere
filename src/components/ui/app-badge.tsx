
import {
  Badge,
  type BadgeProps,
} from "@mantine/core";

export type AppBadgeProps = BadgeProps;

export function AppBadge({
  variant = "light",
  radius = "sm",
  size = "md",
  ...props
}: AppBadgeProps) {
  return (
    <Badge
      variant={variant}
      radius={radius}
      size={size}
      {...props}
    />
  );
}
