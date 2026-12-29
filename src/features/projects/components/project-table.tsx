
"use client";

import { Badge } from "@mantine/core";
import {
  DataTable,
  type DataTableColumn,
} from "@/components/data-display/data-table";

type Project = {
  id: number;
  name: string;
  status: "active" | "completed" | "on_hold";
  owner: string;
};

const projects: Project[] = [
  {
    id: 1,
    name: "WorkSphere",
    status: "active",
    owner: "Faisal",
  },
  {
    id: 2,
    name: "ATELIER",
    status: "completed",
    owner: "Faisal",
  },
];

const columns: DataTableColumn<Project>[] = [
  {
    key: "name",
    title: "Project Name",
  },
  {
    key: "owner",
    title: "Owner",
  },
  {
    key: "status",
    title: "Status",
    render: (project) => (
      <Badge
        color={
          project.status === "active"
            ? "green"
            : project.status === "completed"
              ? "blue"
              : "yellow"
        }
      >
        {project.status}
      </Badge>
    ),
  },
];

export function ProjectTable() {
  return (
    <DataTable
      data={projects}
      columns={columns}
      getRowId={(project) => project.id}
    />
  );
}
