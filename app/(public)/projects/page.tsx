import React from "react";
import { dataService } from "@/lib/dataService";
import FilterableProjectGrid from "@/components/FilterableProjectGrid";

export const revalidate = 0;

export default async function ProjectsPage() {
  const allProjects = await dataService.getProjects();
  const publishedProjects = allProjects.filter((p: any) => p.published);

  return (
    <div className="pb-24">
      {/* Editorial Header */}
      <section className="mx-auto max-w-7xl px-6 md:px-12 py-16 md:py-24 space-y-4">
        <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted-foreground">Catalog</span>
        <h1 className="font-serif text-4xl md:text-6xl font-light">Architectural Works</h1>
        <p className="max-w-xl text-sm md:text-base font-light text-muted-foreground leading-relaxed">
          Explore our collection of residences, cultural sanctuaries, master plans, and concepts that prioritize structural sincerity and sensory space.
        </p>
      </section>

      {/* Filterable Catalog Section */}
      <section className="mx-auto max-w-7xl px-6 md:px-12">
        <FilterableProjectGrid projects={JSON.parse(JSON.stringify(publishedProjects))} />
      </section>
    </div>
  );
}
