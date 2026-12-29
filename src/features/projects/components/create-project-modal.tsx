
"use client";

import {
  Button,
  Group,
  Stack,
  TextInput,
} from "@mantine/core";

import { AppModal } from "@/components/ui/app-modal";
import { useDisclosure } from "@mantine/hooks";

export function CreateProjectModal() {
  const [opened, { open, close }] = useDisclosure(false);

  const handleSubmit = () => {
    console.log("Project created");
    close();
  };

  return (
    <>
      <Button onClick={open}>
        Create Project
      </Button>

      <AppModal
        opened={opened}
        onClose={close}
        title="Create New Project"
      >
        <Stack>
          <TextInput
            label="Project Name"
            placeholder="Enter project name"
            required
          />

          <TextInput
            label="Description"
            placeholder="Enter description"
          />

          <Group justify="flex-end">
            <Button variant="default" onClick={close}>
              Cancel
            </Button>

            <Button onClick={handleSubmit}>
              Create Project
            </Button>
          </Group>
        </Stack>
      </AppModal>
    </>
  );
}
