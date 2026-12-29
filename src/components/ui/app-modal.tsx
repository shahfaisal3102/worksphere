
"use client";

import {
  Modal,
  type ModalProps,
} from "@mantine/core";

export type AppModalProps = ModalProps;

export function AppModal({
  centered = true,
  radius = "md",
  size = "md",
  ...props
}: AppModalProps) {
  return (
    <Modal
      centered={centered}
      radius={radius}
      size={size}
      {...props}
    />
  );
}
