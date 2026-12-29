
"use client";

import { useEffect, useState } from "react";
import { Stack, Text, TextInput } from "@mantine/core";
import { useDebounce } from "@/hooks/use-debounce";

const projects = [
  "WorkSphere",
  "ATELIER",
  "CRM Application",
  "E-commerce Website",
];

export function ProjectSearch() {
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 300);

  const filteredProjects = projects.filter((project) =>
    project.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  useEffect(() => {
    console.log("Search executed:", debouncedSearch);
  }, [debouncedSearch]);

  return (
    <Stack>
      <TextInput
        label="Search projects"
        placeholder="Enter project name..."
        value={search}
        onChange={(event) => setSearch(event.currentTarget.value)}
      />

      <Text size="sm" c="dimmed">
        Matching projects: {filteredProjects.length}
      </Text>

      {filteredProjects.map((project) => (
        <Text key={project}>{project}</Text>
      ))}
    </Stack>
  );
}
