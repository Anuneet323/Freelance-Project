import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { dataService } from "@/lib/dataService";
import ProjectGallery from "@/components/ProjectGallery";
import { ArrowLeft, Download, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const revalidate = 0;

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await dataService.getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.seo?.title || `${project.title} | Sarmishtha Singh Chauhan`,
    description: project.seo?.description || project.description,
    keywords: project.seo?.keywords || [],
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await dataService.getProjectBySlug(slug);
  if (!project || !project.published) {
    notFound();
  }

  // Find related projects (of similar building type or just others)
  const allProjects = await dataService.getProjects();
  const relatedProjects = allProjects
    .filter(
      (p: any) =>
        p.published &&
        (p.id || p._id).toString() !== (project.id || project._id).toString()
    )
    .sort((a: any, b: any) => {
      // Prioritize projects of the same building type
      if (a.details?.buildingType === project.details?.buildingType) return -1;
      if (b.details?.buildingType === project.details?.buildingType) return 1;
      return 0;
    })
    .slice(0, 3);

  return (
    <div className="pb-24 space-y-16 md:space-y-24">
      {/* Fullscreen Hero Cover Image */}
      <section className="relative h-[80vh] w-full bg-zinc-950">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          priority
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-12 left-6 right-6 md:left-24 max-w-4xl text-white space-y-4">
          <Link
            href="/projects"
            className="inline-flex items-center space-x-2 text-xs tracking-[0.2em] uppercase font-light text-zinc-300 hover:text-white transition-colors duration-300"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
            <span>Catalog</span>
          </Link>
          <h1 className="font-serif text-4xl md:text-7xl font-light leading-none">
            {project.title}
          </h1>
        </div>
      </section>

      {/* Project Statistics & Brief description */}
      <section className="mx-auto max-w-7xl px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Specifications Column */}
        <div className="md:col-span-4 border border-border p-8 bg-zinc-50 dark:bg-zinc-950 space-y-6">
          <h2 className="font-serif text-2xl font-light border-b border-border pb-3">Project Details</h2>
          <dl className="space-y-4 text-sm font-light">
            {project.details?.location && (
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Location</dt>
                <dd className="font-medium text-foreground">{project.details.location}</dd>
              </div>
            )}
            {project.details?.year && (
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Year</dt>
                <dd className="font-medium text-foreground">{project.details.year}</dd>
              </div>
            )}
            {project.details?.buildingType && (
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Building Type</dt>
                <dd className="font-medium text-foreground">{project.details.buildingType}</dd>
              </div>
            )}
            {project.details?.client && (
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Client</dt>
                <dd className="font-medium text-foreground">{project.details.client}</dd>
              </div>
            )}
            {project.details?.siteArea && (
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Site Area</dt>
                <dd className="font-medium text-foreground">{project.details.siteArea}</dd>
              </div>
            )}
            {project.details?.builtArea && (
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Built-up Area</dt>
                <dd className="font-medium text-foreground">{project.details.builtArea}</dd>
              </div>
            )}
            {project.details?.status && (
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Status</dt>
                <dd className="font-medium text-foreground">{project.details.status}</dd>
              </div>
            )}
          </dl>
          
          {project.pdfUrl && (
            <div className="pt-4 border-t border-border">
              <a
                href={project.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center space-x-2 bg-foreground text-background py-2.5 text-xs tracking-wider uppercase hover:bg-muted-foreground transition-colors duration-300 font-light"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Project PDF</span>
              </a>
            </div>
          )}
        </div>

        {/* Narrative Columns */}
        <div className="md:col-span-8 space-y-12">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted-foreground">Overview</span>
            <p className="text-lg md:text-xl font-light leading-relaxed text-foreground">
              {project.description}
            </p>
          </div>

          {project.concept && (
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-light text-foreground border-b border-border/40 pb-2">Architectural Concept</h3>
              <p className="text-sm md:text-base font-light text-muted-foreground leading-relaxed whitespace-pre-line">
                {project.concept}
              </p>
            </div>
          )}

          {project.process && (
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-light text-foreground border-b border-border/40 pb-2">Design Process</h3>
              <p className="text-sm md:text-base font-light text-muted-foreground leading-relaxed whitespace-pre-line">
                {project.process}
              </p>
            </div>
          )}

          {project.materials && project.materials.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-light text-foreground border-b border-border/40 pb-2">Material Palette</h3>
              <ul className="flex flex-wrap gap-2 pt-1">
                {project.materials.map((mat: string, idx: number) => (
                  <li key={idx} className="bg-zinc-100 dark:bg-zinc-900 border border-border px-4 py-1.5 text-xs tracking-wide text-muted-foreground font-light">
                    {mat}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.journey && (
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-light text-foreground border-b border-border/40 pb-2">Construction Journey</h3>
              <p className="text-sm md:text-base font-light text-muted-foreground leading-relaxed whitespace-pre-line">
                {project.journey}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Gallery & Drawings */}
      <section className="mx-auto max-w-7xl px-6 md:px-12">
        <ProjectGallery 
          images={project.images || []} 
          drawings={project.drawings || []} 
        />
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 md:px-12 border-t border-border pt-16 space-y-12">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted-foreground">Related</span>
            <h2 className="font-serif text-3xl font-light">Other Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProjects.map((rel: any) => (
              <div key={rel.id || rel._id} className="space-y-4 group">
                <Link
                  href={`/projects/${rel.slug}`}
                  className="block aspect-[4/3] relative overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-border/20"
                >
                  <Image
                    src={rel.coverImage}
                    alt={rel.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </Link>
                <div className="space-y-1">
                  <span className="text-[10px] tracking-[0.2em] uppercase font-light text-muted-foreground">
                    {rel.details?.buildingType}
                  </span>
                  <h3 className="font-serif text-xl font-light leading-snug">
                    <Link href={`/projects/${rel.slug}`} className="hover:underline">
                      {rel.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-muted-foreground font-light">
                    {rel.details?.location} &bull; {rel.details?.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
