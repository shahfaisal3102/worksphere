
import {
  Tooltip,
  type TooltipProps,
} from "@mantine/core";

export type AppTooltipProps = TooltipProps;

export function AppTooltip({
  position = "top",
  withArrow = true,
  openDelay = 300,
  closeDelay = 100,
  ...props
}: AppTooltipProps) {
  return (
    <Tooltip
      position={position}
      withArrow={withArrow}
      openDelay={openDelay}
      closeDelay={closeDelay}
      {...props}
    />
  );
}
