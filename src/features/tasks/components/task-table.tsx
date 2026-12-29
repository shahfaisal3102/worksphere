
import { Table } from "@mantine/core";

import { AppTable } from "@/components/ui/app-table";
import { AppBadge } from "@/components/ui/app-badge";

type Task = {
  id: number;
  title: string;
  assignee: string;
  status: "in_progress" | "completed" | "pending";
};

const tasks: Task[] = [
  {
    id: 1,
    title: "Design dashboard",
    assignee: "Faisal",
    status: "in_progress",
  },
  {
    id: 2,
    title: "Create API",
    assignee: "Ahmed",
    status: "completed",
  },
  {
    id: 3,
    title: "Fix authentication",
    assignee: "Sara",
    status: "pending",
  },
];

const statusConfig = {
  in_progress: {
    label: "In Progress",
    color: "blue",
  },
  completed: {
    label: "Completed",
    color: "green",
  },
  pending: {
    label: "Pending",
    color: "yellow",
  },
} as const;

export function TaskTable() {
  return (
    <AppTable withColumnBorders={true} striped={true} highlightOnHover={true}>
      <thead>
        <tr>
          <th>Task</th>
          <th>Assignee</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {tasks.map((task) => (
          <tr key={task.id}>
            <td>{task.title}</td>
            <td>{task.assignee}</td>
            <td>
              <AppBadge color={statusConfig[task.status].color}>
                {statusConfig[task.status].label}
              </AppBadge>
            </td>
          </tr>
        ))}
      </tbody>
    </AppTable>
  );
}
