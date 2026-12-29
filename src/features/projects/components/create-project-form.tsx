
"use client";

import { useState } from "react";
import { Stack } from "@mantine/core";

import { AppInput } from "@/components/ui/app-input";
import { AppTextarea } from "@/components/ui/app-textarea";
import { AppFormActions } from "@/components/forms/app-form-actions";
import { AppCard } from "@/components/ui/app-card";

export function CreateProjectForm() {
    const [loading, setLoading] = useState(false);

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setLoading(true);

        // Temporary simulation. Replace with an API call later.
        setTimeout(() => {
            setLoading(false);
            alert("Project created successfully!");
        }, 1000);
    }

    function handleCancel() {
        alert("Form cancelled");
    }

    return (
        <form onSubmit={handleSubmit}>

            <Stack>
                <AppCard>
                    <AppInput
                        label="Project Name"
                        placeholder="Enter project name"
                        required
                    />

                    <AppTextarea
                        label="Description"
                        placeholder="Describe your project"
                    />

                    <AppFormActions
                        submitLabel="Create Project"
                        cancelLabel="Cancel"
                        onCancel={handleCancel}
                        loading={loading}
                    />
                </AppCard>
            </Stack>

        </form>
    );
}
