"use client";

import { useState } from "react";
import { Badge, Button, Group, Stack, Text } from "@mantine/core";
import { usePrevious } from "@mantine/hooks";

type TaskStatus = "Pending" | "In Progress" | "Completed";

export function TaskStatusTracker() {
  const [status, setStatus] = useState<TaskStatus>("Pending");

  const previousStatus = usePrevious(status);

  const getColor = (value: TaskStatus) => {
    switch (value) {
      case "Pending":
        return "yellow";
      case "In Progress":
        return "blue";
      case "Completed":
        return "green";
    }
  };

  return (
    <Stack>
      <Group>
        <Text fw={600}>Current Status:</Text>
        <Badge color={getColor(status)}>{status}</Badge>
      </Group>

      <Group>
        <Text fw={600}>Previous Status:</Text>
        <Badge color="gray">
          {previousStatus ?? "No previous status"}
        </Badge>
      </Group>

      <Group>
        <Button
          onClick={() => setStatus("Pending")}
          disabled={status === "Pending"}
        >
          Pending
        </Button>

        <Button
          onClick={() => setStatus("In Progress")}
          disabled={status === "In Progress"}
        >
          In Progress
        </Button>

        <Button
          onClick={() => setStatus("Completed")}
          disabled={status === "Completed"}
        >
          Completed
        </Button>
      </Group>
    </Stack>
  );
}
