
import { SimpleGrid } from "@mantine/core";
import {
  IconFolder,
  IconChecklist,
  IconUsers,
  IconClock,
} from "@tabler/icons-react";

import { AppStatCard } from "@/components/data-display/app-stat-card";

const stats = [
  {
    title: "Total Projects",
    value: 24,
    description: "Across all workspaces",
    icon: <IconFolder size={20} />,
    color: "blue",
  },
  {
    title: "Active Tasks",
    value: 86,
    description: "Currently in progress",
    icon: <IconChecklist size={20} />,
    color: "green",
  },
  {
    title: "Team Members",
    value: 18,
    description: "Across all teams",
    icon: <IconUsers size={20} />,
    color: "grape",
  },
  {
    title: "Overdue Tasks",
    value: 7,
    description: "Require attention",
    icon: <IconClock size={20} />,
    color: "red",
  },
];

export function DashboardStats() {
  return (
    <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }}>
      {stats.map((stat) => (
        <AppStatCard
          key={stat.title}
          {...stat}
        />
      ))}
    </SimpleGrid>
  );
}
