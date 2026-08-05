import React from "react";
import { dataService } from "@/lib/dataService";
import WritingManager from "@/components/WritingManager";

export const revalidate = 0;

export default async function AdminWritingPage() {
  const allArticles = await dataService.getArticles();

  return (
    <div className="bg-zinc-900/10 border border-zinc-900 p-6 md:p-8">
      <WritingManager initialArticles={JSON.parse(JSON.stringify(allArticles))} />
    </div>
  );
}
