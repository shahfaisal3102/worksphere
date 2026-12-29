
import {
  Avatar,
  type AvatarProps,
} from "@mantine/core";

export type AppAvatarProps = AvatarProps;

export function AppAvatar({
  size = "md",
  radius = "xl",
  color = "initials",
  ...props
}: AppAvatarProps) {
  return (
    <Avatar
      size={size}
      radius={radius}
      color={color}
      {...props}
    />
  );
}
