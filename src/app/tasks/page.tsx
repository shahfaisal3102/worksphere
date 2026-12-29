import { Stack, Title } from "@mantine/core";
import { TaskStatusTracker } from "@/features/tasks/components/task-status-tracker";

export default function TasksPage() {
  return (
    <Stack p="lg">
      <Title order={2}>Task Status Tracker</Title>
      <TaskStatusTracker />
    </Stack>
  );
}