import React from "react";
import { dataService } from "@/lib/dataService";
import SettingsManager from "@/components/SettingsManager";

export const revalidate = 0;

export default async function AdminSettingsPage() {
  const settings = await dataService.getSettings();

  return (
    <div className="bg-zinc-900/10 border border-zinc-900 p-6 md:p-8">
      <SettingsManager initialSettings={JSON.parse(JSON.stringify(settings))} />
    </div>
  );
}
