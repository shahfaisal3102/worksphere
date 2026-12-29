import { Stack, Title, Text } from "@mantine/core";
import { ProjectSearch } from "@/features/projects/components/project-search";
import { ProjectPagination } from "@/features/projects/components/project-pagination";
import { CreateProjectModal } from "@/features/projects/components/create-project-modal";
import { ProjectActionMenu } from "@/features/projects/components/project-action-menu";

export default function ProjectsPage() {
  return (
    <Stack gap="lg" p="lg">
      <div>
        <Title order={2}>Projects</Title>
        <Text size="sm" c="dimmed">
          Manage and track all your projects.
        </Text>
      </div>

      <ProjectSearch />

      <h1>Projects</h1>
      <ProjectPagination />
      <CreateProjectModal/>
      <ProjectActionMenu />
    </Stack>
  );
}