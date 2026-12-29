
"use client";

import { Button, Stack, Text } from "@mantine/core";
import { useLocalStorage } from "@mantine/hooks";

export function Sidebar() {
  const [collapsed, setCollapsed] = useLocalStorage({
    key: "worksphere-sidebar-collapsed",
    defaultValue: false,
  });

  return (
    <Stack p="md">
      <Button
        onClick={() => setCollapsed((current) => !current)}
      >
        {collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
      </Button>

      <Text size="sm">
        Sidebar is {collapsed ? "collapsed" : "expanded"}
      </Text>
    </Stack>
  );
}
