
import { SimpleGrid, Text } from "@mantine/core";

import { AppButton } from "@/components/ui/app-button";
import { AppCard } from "@/components/ui/app-card";
import { AppInput } from "@/components/ui/app-input";
import { AppBadge } from "@/components/ui/app-badge";
import { SelectPlayground } from "@/components/forms/select-playground";
import { TaskTable } from "@/features/tasks/components/task-table";
import { CreateProjectModal } from "@/features/projects/components/create-project-modal";
import { ProjectDescriptionForm } from "@/features/projects/components/project-description-form";
import { TaskChecklist } from "@/features/tasks/components/task-checklist";
import { ProjectActions } from "@/features/projects/components/project-actions";
import { ProjectScheduleForm } from "@/features/projects/components/project-schedule-form";
import { ProjectMembersForm } from "@/features/projects/components/project-members-form";
import { ProjectFormExample } from "@/features/projects/components/project-form-example";
import { CreateProjectForm } from "@/features/projects/components/create-project-form";
import { TeamMembers } from "@/features/teams/components/team-members";
import { DashboardStats } from "@/features/dashboard/components/dashboard-stats";
import { ProjectEmptyState } from "@/features/projects/components/project-empty-state";
import { TaskPagination } from "@/features/tasks/components/task-pagination";
import { DeleteProjectAction } from "@/features/projects/components/delete-project-action";
import { ProjectLoadingExample } from "@/features/projects/components/project-loading-example";
import { ProjectCard } from "@/features/projects/components/project-card";
import { ProjectDetailsTabs } from "@/features/projects/components/project-details-tabs";
import { ProjectTable } from "@/features/projects/components/project-table";


export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-3xl space-y-6">

        <h1 className="text-3xl font-bold text-gray-900">
          Welcome to WorkSphere
        </h1>

        {/* <AppCard
          title="Create Project"
          description="Enter your project information."
        >
          <div className="mt-5 space-y-4">

            <AppInput
              label="Project Name"
              placeholder="Enter project name"
              required
            />

            <AppInput
              label="Project Description"
              placeholder="Enter project description"
              description="Briefly describe your project."
            />

            <AppInput
              label="Project Code"
              placeholder="Enter project code"
              error="Project code is required"
            />

            <AppInput
              label="Disabled Input"
              placeholder="This field is disabled"
              disabled
            />

            <AppButton>
              Create Project
            </AppButton>

          </div>
        </AppCard>

        <AppCard title="Input Size Examples">
          <div className="space-y-4">
            <AppInput
              label="Small Input"
              placeholder="Small"
              size="xs"
            />

            <AppInput
              label="Medium Input"
              placeholder="Medium"
              size="md"
            />

            <AppInput
              label="Large Input"
              placeholder="Large"
              size="lg"
            />
          </div>
        </AppCard>

        <AppCard title="Buttons Examples">
          <div className="flex flex-wrap gap-3">
            <AppButton>Primary Button</AppButton>
            <AppButton variant="outline">Outline Button</AppButton>
            <AppButton color="gray">Secondary Button</AppButton>
            <AppButton color="red">Destructive Button</AppButton>
            <AppButton disabled>Disabled Button</AppButton>
          </div>
        </AppCard>
        <AppCard
          title="Project Status"
          description="Different project workflow statuses."
        >
          <div className="mt-5 flex flex-wrap gap-3">
            <AppBadge color="green">
              Completed
            </AppBadge>

            <AppBadge color="blue">
              In Progress
            </AppBadge>

            <AppBadge color="yellow">
              On Hold
            </AppBadge>

            <AppBadge color="gray">
              Not Started
            </AppBadge>
          </div>
        </AppCard>

        <AppCard title="Task Priorities">
          <div className="flex flex-wrap gap-3">
            <AppBadge color="red">Urgent</AppBadge>
            <AppBadge color="orange">High</AppBadge>
            <AppBadge color="blue">Medium</AppBadge>
            <AppBadge color="gray">Low</AppBadge>
          </div>
        </AppCard>

        <AppCard title="Badge Variants">
          <div className="flex flex-wrap gap-3">
            <AppBadge variant="filled" color="blue">
              Filled
            </AppBadge>

            <AppBadge variant="light" color="blue">
              Light
            </AppBadge>

            <AppBadge variant="outline" color="blue">
              Outline
            </AppBadge>

            <AppBadge variant="dot" color="green">
              Active
            </AppBadge>
          </div>
        </AppCard>
        <div className="mx-auto max-w-3xl space-y-6">
          <h1 className="text-3xl font-bold text-gray-900">
            WorkSphere UI Components
          </h1>

          <SelectPlayground />
        </div>

        <AppCard title="Task Table">
          <div className="mt-5">
            <TaskTable />
          </div>
        </AppCard>

        <CreateProjectModal />
        <ProjectDescriptionForm />
        <TaskChecklist />
        <ProjectActions /> */}
        {/* <ProjectScheduleForm/>
        <ProjectMembersForm />
        <ProjectFormExample />
        <CreateProjectForm/> */}
        <TeamMembers />
        <DashboardStats />
        {/* <ProjectEmptyState /> */}
        <TaskPagination />
        <DeleteProjectAction />
        <ProjectLoadingExample />
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}>
          <ProjectCard
            name="WorkSphere"
            description="Project and team management platform."
            status="active"
            dueDate="20 Dec 2026"
            members={["Faisal Khan", "Ahmed Ali", "Sara Sharma"]}
          />

          <ProjectCard
            name="ATELIER"
            description="Luxury fashion e-commerce platform."
            status="on_hold"
            dueDate="25 Dec 2026"
            members={["Faisal Khan", "Rahul Verma"]}
          />
        </SimpleGrid>

        <ProjectDetailsTabs />
        <ProjectTable />


      </div>
    </main>
  );
}
