
"use client";

import { useState } from "react";
import { Button } from "@mantine/core";

import { AppConfirmDialog } from "@/components/ui/app-confirm-dialog";

export function DeleteProjectAction() {
  const [opened, setOpened] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleDelete() {
    setLoading(true);

    // Temporary simulation of an API request.
    setTimeout(() => {
      setLoading(false);
      setOpened(false);
      alert("Project deleted successfully!");
    }, 1000);
  }

  return (
    <>
      <Button color="red" onClick={() => setOpened(true)}>
        Delete Project
      </Button>

      <AppConfirmDialog
        opened={opened}
        onClose={() => setOpened(false)}
        onConfirm={handleDelete}
        title="Delete Project"
        message="Are you sure you want to delete this project? This action cannot be undone."
        confirmLabel="Delete"
        confirmColor="red"
        loading={loading}
      />
    </>
  );
}
