
import {
  Center,
  Loader,
  Stack,
  Text,
  type LoaderProps,
} from "@mantine/core";

type AppLoadingProps = {
  message?: string;
  size?: LoaderProps["size"];
  color?: string;
  fullScreen?: boolean;
};

export function AppLoading({
  message = "Loading...",
  size = "lg",
  color = "blue",
  fullScreen = false,
}: AppLoadingProps) {
  return (
    <Center
      mih={fullScreen ? "100vh" : 120}
      w="100%"
    >
      <Stack align="center" gap="sm">
        <Loader size={size} color={color} />

        <Text size="sm" c="dimmed">
          {message}
        </Text>
      </Stack>
    </Center>
  );
}
