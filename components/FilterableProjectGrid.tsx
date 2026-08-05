"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface ProjectProps {
  _id: string;
  id?: string;
  title: string;
  slug: string;
  coverImage: string;
  details?: {
    location?: string;
    year?: string;
    buildingType?: string;
    status?: string;
  };
}

const CATEGORIES = ["All", "Residential", "Commercial", "Hospitality", "Interior", "Landscape", "Urban Design"];

export default function FilterableProjectGrid({ projects }: { projects: ProjectProps[] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(
        (p) => p.details?.buildingType?.toLowerCase() === selectedCategory.toLowerCase()
      );

  return (
    <div className="space-y-12">
      {/* Category Filter list */}
      <div className="flex flex-wrap items-center gap-3 border-b border-border pb-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 text-xs tracking-[0.2em] uppercase transition-all duration-300 font-light border ${
              selectedCategory === cat
                ? "bg-foreground text-background border-foreground"
                : "border-border/40 text-muted-foreground hover:text-foreground hover:border-border"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {filteredProjects.map((project) => (
            <div key={project.id || project._id} className="space-y-4 group">
              <Link
                href={`/projects/${project.slug}`}
                className="block aspect-[4/3] relative overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-border/20"
              >
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              
              <div className="flex justify-between items-start pt-1">
                <div className="space-y-1">
                  <span className="text-[10px] tracking-[0.2em] uppercase font-light text-muted-foreground">
                    {project.details?.buildingType}
                  </span>
                  <h3 className="font-serif text-xl font-light leading-snug">
                    <Link href={`/projects/${project.slug}`} className="hover:underline">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-muted-foreground font-light">
                    {project.details?.location} &bull; {project.details?.status}
                  </p>
                </div>
                <span className="font-serif text-sm text-muted-foreground pt-1">
                  {project.details?.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border border-dashed border-border/40">
          <p className="text-sm font-light text-muted-foreground uppercase tracking-widest">
            No projects found in this category
          </p>
        </div>
      )}
    </div>
  );
}
