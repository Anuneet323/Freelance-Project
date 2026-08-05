import React from "react";
import { dataService } from "@/lib/dataService";
import ExperienceManager from "@/components/ExperienceManager";

export const revalidate = 0;

export default async function AdminExperiencePage() {
  const experiences = await dataService.getExperiences();
  const settings = await dataService.getSettings();

  return (
    <div className="bg-zinc-900/10 border border-zinc-900 p-6 md:p-8">
      <ExperienceManager 
        initialExperiences={JSON.parse(JSON.stringify(experiences))} 
        initialSettings={JSON.parse(JSON.stringify(settings))}
      />
    </div>
  );
}
