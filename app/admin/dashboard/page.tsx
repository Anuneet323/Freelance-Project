import React from "react";
import Link from "next/link";
import { dataService } from "@/lib/dataService";
import { 
  Briefcase, 
  FileText, 
  ImageIcon, 
  ArrowUpRight, 
  PlusCircle, 
  ExternalLink 
} from "lucide-react";

export const revalidate = 0;

export default async function AdminDashboardOverview() {
  const projects = await dataService.getProjects();
  const articles = await dataService.getArticles();
  const experiences = await dataService.getExperiences();
  const skills = await dataService.getSkills();

  const publishedProjects = projects.filter((p: any) => p.published).length;
  const publishedArticles = articles.filter((a: any) => a.published).length;

  const quickActions = [
    { name: "New Project", href: "/admin/dashboard/projects?action=new", icon: PlusCircle },
    { name: "Write Essay", href: "/admin/dashboard/writing?action=new", icon: PlusCircle },
    { name: "Media Upload", href: "/admin/dashboard/media", icon: ImageIcon },
    { name: "View Live Site", href: "/", icon: ExternalLink, external: true },
  ];

  return (
    <div className="space-y-12">
      {/* Welcome Board */}
      <section className="space-y-3">
        <span className="text-[10px] tracking-[0.25em] uppercase text-zinc-500 font-light">Overview</span>
        <h1 className="font-serif text-4xl md:text-5xl font-light tracking-wide text-zinc-100">
          Welcome back, Architect
        </h1>
        <p className="text-sm font-light text-zinc-400 max-w-2xl leading-relaxed">
          Manage your narrative, structure uploads, custom drawings, writing logs, and career timeline. All updates compile instantly to the public editorial interface.
        </p>
      </section>

      {/* Analytics Summary */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="border border-zinc-900 bg-zinc-950 p-6 space-y-4">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="text-xs uppercase tracking-wider font-light">Total Projects</span>
            <Briefcase className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-3xl font-light font-serif text-zinc-100">{projects.length}</h3>
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-light">
              {publishedProjects} Published &bull; {projects.length - publishedProjects} Drafts
            </p>
          </div>
        </div>

        <div className="border border-zinc-900 bg-zinc-950 p-6 space-y-4">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="text-xs uppercase tracking-wider font-light">Journal Essays</span>
            <FileText className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-3xl font-light font-serif text-zinc-100">{articles.length}</h3>
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-light">
              {publishedArticles} Published &bull; {articles.length - publishedArticles} Drafts
            </p>
          </div>
        </div>

        <div className="border border-zinc-900 bg-zinc-950 p-6 space-y-4">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="text-xs uppercase tracking-wider font-light">Timeline Positions</span>
            <Briefcase className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-3xl font-light font-serif text-zinc-100">{experiences.length}</h3>
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-light">
              Qualifications & Studio roles
            </p>
          </div>
        </div>

        <div className="border border-zinc-900 bg-zinc-950 p-6 space-y-4">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="text-xs uppercase tracking-wider font-light">Skill Taxonomies</span>
            <FileText className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-3xl font-light font-serif text-zinc-100">{skills.length}</h3>
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-light">
              Categories of expertise
            </p>
          </div>
        </div>
      </section>

      {/* Grid: Actions & Recent Updates */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Quick Actions Shortcuts */}
        <section className="lg:col-span-4 border border-zinc-900 p-6 bg-zinc-950/20 space-y-6">
          <h2 className="font-serif text-xl font-light tracking-wide text-zinc-300 border-b border-zinc-900 pb-3">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return action.external ? (
                <a
                  key={action.name}
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-zinc-900 hover:border-zinc-800 bg-zinc-950 px-4 py-3.5 text-xs tracking-wider uppercase font-light text-zinc-400 hover:text-zinc-100 transition-all duration-300"
                >
                  <span className="flex items-center space-x-3">
                    <Icon className="h-4 w-4 text-zinc-500" />
                    <span>{action.name}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-600" />
                </a>
              ) : (
                <Link
                  key={action.name}
                  href={action.href}
                  className="flex items-center justify-between border border-zinc-900 hover:border-zinc-800 bg-zinc-950 px-4 py-3.5 text-xs tracking-wider uppercase font-light text-zinc-400 hover:text-zinc-100 transition-all duration-300"
                >
                  <span className="flex items-center space-x-3">
                    <Icon className="h-4 w-4 text-zinc-500" />
                    <span>{action.name}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-600" />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Recent Items Activity Panel */}
        <section className="lg:col-span-8 border border-zinc-900 p-6 bg-zinc-950/20 space-y-6">
          <h2 className="font-serif text-xl font-light tracking-wide text-zinc-300 border-b border-zinc-900 pb-3">
            Recent Content Updates
          </h2>
          
          <div className="space-y-6">
            {/* Recent Project details */}
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-zinc-500">Recent Projects</h3>
              {projects.length > 0 ? (
                <ul className="divide-y divide-zinc-900/60 font-light text-sm">
                  {projects.slice(0, 3).map((p: any) => (
                    <li key={p.id || p._id} className="flex justify-between items-center py-2.5">
                      <Link href={`/admin/dashboard/projects?edit=${p.id || p._id}`} className="hover:underline text-zinc-300 hover:text-zinc-100">
                        {p.title}
                      </Link>
                      <span className="text-xs text-zinc-500">{p.details?.year} &bull; {p.details?.status}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-zinc-600 italic">No projects found.</p>
              )}
            </div>

            {/* Recent Essay details */}
            <div className="space-y-3 pt-4 border-t border-zinc-900/60">
              <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-zinc-500">Recent Essays</h3>
              {articles.length > 0 ? (
                <ul className="divide-y divide-zinc-900/60 font-light text-sm">
                  {articles.slice(0, 3).map((a: any) => (
                    <li key={a.id || a._id} className="flex justify-between items-center py-2.5">
                      <Link href={`/admin/dashboard/writing?edit=${a.id || a._id}`} className="hover:underline text-zinc-300 hover:text-zinc-100">
                        {a.title}
                      </Link>
                      <span className="text-xs text-zinc-500">
                        {new Date(a.publishedAt || a.createdAt).toLocaleDateString()}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-zinc-600 italic">No essays found.</p>
              )}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
