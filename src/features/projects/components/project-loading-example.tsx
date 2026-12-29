
"use client";

import { useEffect, useState } from "react";

import { AppLoading } from "@/components/ui/app-loading";

export function ProjectLoadingExample() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <AppLoading message="Loading projects..." />
    );
  }

  return <div>Projects loaded successfully!</div>;
}
