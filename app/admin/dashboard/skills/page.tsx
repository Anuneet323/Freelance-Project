import React from "react";
import { dataService } from "@/lib/dataService";
import SkillsManager from "@/components/SkillsManager";

export const revalidate = 0;

export default async function AdminSkillsPage() {
  const skills = await dataService.getSkills();
  const settings = await dataService.getSettings();

  return (
    <div className="bg-zinc-900/10 border border-zinc-900 p-6 md:p-8">
      <SkillsManager 
        initialSkills={JSON.parse(JSON.stringify(skills))} 
        initialSettings={JSON.parse(JSON.stringify(settings))}
      />
    </div>
  );
}
