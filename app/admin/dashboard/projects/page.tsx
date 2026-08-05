import React from "react";
import { dataService } from "@/lib/dataService";
import ProjectsManager from "@/components/ProjectsManager";

export const revalidate = 0;

export default async function AdminProjectsPage() {
  const allProjects = await dataService.getProjects();

  return (
    <div className="bg-zinc-900/10 border border-zinc-900 p-6 md:p-8">
      <ProjectsManager initialProjects={JSON.parse(JSON.stringify(allProjects))} />
    </div>
  );
}
