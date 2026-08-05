import React from "react";
import { dataService } from "@/lib/dataService";
import SinglePageApp from "@/components/SinglePageApp";

export const revalidate = 0; // Ensure dynamic data updates instantly

export default async function HomePage() {
  const settings = await dataService.getSettings();
  const allProjects = await dataService.getProjects();
  const experiences = await dataService.getExperiences();
  const skills = await dataService.getSkills();

  // Filter published projects to serve as catalog items
  const publishedProjects = allProjects.filter((p: any) => p.published);

  return (
    <SinglePageApp
      settings={JSON.parse(JSON.stringify(settings))}
      projects={JSON.parse(JSON.stringify(publishedProjects))}
      experiences={JSON.parse(JSON.stringify(experiences))}
      skills={JSON.parse(JSON.stringify(skills))}
    />
  );
}
