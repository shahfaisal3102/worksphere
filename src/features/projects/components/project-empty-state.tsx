
"use client";

import { useState } from "react";
import { IconFolderPlus } from "@tabler/icons-react";

import { AppEmptyState } from "@/components/data-display/app-empty-state";

export function ProjectEmptyState() {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <AppEmptyState
      icon={<IconFolderPlus size={48} stroke={1.5} color="gray" />}
      title="No projects found"
      description="You haven't created any projects yet. Start by creating your first project."
      actionLabel="Create Project"
      onAction={() => setShowMessage(true)}
    />
  );
}
