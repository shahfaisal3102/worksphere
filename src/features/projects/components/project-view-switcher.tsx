
"use client";

import {
  Button,
  Card,
  Grid,
  Group,
  SimpleGrid,
  Stack,
  Text,
} from "@mantine/core";

import { useToggle } from "@mantine/hooks";

const projects = [
  { id: 1, name: "WorkSphere", status: "Active" },
  { id: 2, name: "ATELIER", status: "Completed" },
  { id: 3, name: "CRM Application", status: "Active" },
];

export function ProjectViewSwitcher() {
  const [view, toggleView] = useToggle([
    "grid",
    "list",
  ] as const);

  return (
    <Stack>
      <Group justify="flex-end">
        <Button
          variant={view === "grid" ? "filled" : "default"}
          onClick={() => toggleView("grid")}
        >
          Grid
        </Button>

        <Button
          variant={view === "list" ? "filled" : "default"}
          onClick={() => toggleView("list")}
        >
          List
        </Button>
      </Group>

      {view === "grid" ? (
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}>
          {projects.map((project) => (
            <Card key={project.id} withBorder>
              <Text fw={600}>{project.name}</Text>
              <Text size="sm" c="dimmed">
                {project.status}
              </Text>
            </Card>
          ))}
        </SimpleGrid>
      ) : (
        <Stack>
          {projects.map((project) => (
            <Card key={project.id} withBorder>
              <Group justify="space-between">
                <Text fw={600}>{project.name}</Text>
                <Text size="sm" c="dimmed">
                  {project.status}
                </Text>
              </Group>
            </Card>
          ))}
        </Stack>
      )}
    </Stack>
  );
}

