
"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Paper,
  Stack,
  Text,
} from "@mantine/core";
import { useClickOutside } from "@mantine/hooks";

export function ProjectActionMenu() {
  const [opened, setOpened] = useState(false);

  const ref = useClickOutside<HTMLDivElement>(() => {
    setOpened(false);
  });

  return (
    <Box ref={ref} pos="relative" w="fit-content">
      <Button onClick={() => setOpened((current) => !current)}>
        Project Actions
      </Button>

      {opened && (
        <Paper
          shadow="md"
          withBorder
          p="sm"
          pos="absolute"
          top="100%"
          left={0}
          mt={5}
          w={200}
          style={{ zIndex: 10 }}
        >
          <Stack gap="xs">
            <Text
              size="sm"
              onClick={() => setOpened(false)}
              style={{ cursor: "pointer" }}
            >
              Edit Project
            </Text>

            <Text
              size="sm"
              onClick={() => setOpened(false)}
              style={{ cursor: "pointer" }}
            >
              Duplicate Project
            </Text>

            <Text
              size="sm"
              c="red"
              onClick={() => setOpened(false)}
              style={{ cursor: "pointer" }}
            >
              Delete Project
            </Text>
          </Stack>
        </Paper>
      )}
    </Box>
  );
}
