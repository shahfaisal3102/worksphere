
"use client";

import type { ReactNode } from "react";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { appTheme } from "@/lib/theme";

type AppProvidersProps = {
  children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <MantineProvider defaultColorScheme="light" theme={appTheme}>
      <Notifications position="top-right" />
      {children}
    </MantineProvider>
  );
}
