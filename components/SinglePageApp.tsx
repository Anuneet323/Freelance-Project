"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import FadeIn from "./FadeIn";
import { Download, X, MapPin, Mail, Phone, Calendar, ArrowRight } from "lucide-react";
import ProjectLightbox from "./ProjectLightbox";

interface ProjectDetails {
  location?: string;
  year?: string;
  client?: string;
  siteArea?: string;
  builtArea?: string;
  status?: string;
  buildingType?: string;
}

interface ProjectData {
  _id?: string;
  id?: string;
  title: string;
  slug: string;
  coverImage: string;
  images: string[];
  description: string;
  details: ProjectDetails;
  concept?: string;
  process?: string;
  materials?: string[];
  journey?: string;
  drawings?: string[];
  pdfUrl?: string;
  featured: boolean;
  published: boolean;
}

interface ExperienceData {
  id?: string;
  _id?: string;
  company: string;
  role: string;
  duration: string;
  description: string;
  awards: string[];
}

interface SkillData {
  id?: string;
  _id?: string;
  category: string;
  items: string[];
}

interface SettingsData {
  heroImage: string;
  heroTitle: string;
  heroSubtitle: string;
  introText: string;
  aboutText: string;
  aboutImage: string;
  experienceImage?: string;
  skillsImage?: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  resumePdfUrl: string;
  portfolioPdfUrl: string;
  socials?: {
    instagram?: string;
    linkedin?: string;
    behance?: string;
  };
}

interface SinglePageAppProps {
  settings: SettingsData;
  projects: ProjectData[];
  experiences: ExperienceData[];
  skills: SkillData[];
}

export default function SinglePageApp({ settings, projects, experiences, skills }: SinglePageAppProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (imagesList: string[], index: number) => {
    setLightboxImages(imagesList);
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  // Keyboard navigation for project modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock body scroll when project modal is open to ensure smooth scrolling in the modal
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <div className="space-y-24 md:space-y-36 pb-24">
      {/* 1. HERO SECTION */}
      <section className="relative h-[90vh] w-full overflow-hidden bg-zinc-950 flex flex-col justify-end">
        <motion.div
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.65 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={settings.heroImage || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"}
            alt="Architectural Space Hero"
            fill
            priority
            className="object-cover brightness-75 transition-transform duration-1000 hover:scale-105"
          />
        </motion.div>
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-24 bg-gradient-to-t from-black/80 via-transparent to-transparent">
          <div className="max-w-4xl space-y-6">
            <FadeIn delay={0.2} distance={40}>
              <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight text-white font-light leading-tight">
                {settings.heroTitle || "Form. Light. Space."}
              </h1>
            </FadeIn>
            <FadeIn delay={0.4} distance={30}>
              <p className="max-w-xl text-lg md:text-xl font-light text-zinc-200 tracking-wide leading-relaxed">
                {settings.heroSubtitle || "We design timeless architectural structures that blend context, materiality, and human experience."}
              </p>
            </FadeIn>
            <FadeIn delay={0.6} distance={20}>
              <div className="pt-4">
                <a
                  href="#projects"
                  className="inline-flex items-center space-x-3 border border-white px-6 py-3 text-sm tracking-[0.2em] uppercase font-light text-white hover:bg-white hover:text-black transition-all duration-300 rounded-full"
                >
                  <span>Explore Work</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 2. ABOUT THE ARCHITECT SECTION (Inside a luxury white block) */}
      <section id="about" className="mx-auto max-w-7xl px-6 md:px-12 scroll-mt-24">
        <FadeIn direction="up" distance={30}>
          <div className="bg-card border border-border/40 p-8 md:p-16 rounded-[2.5rem] shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Text Column */}
              <div className="lg:col-span-7 space-y-6">
                <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#964d34] block">About the Architect</span>
                <h2 className="font-serif text-3xl md:text-5xl leading-tight font-light text-foreground">
                  {settings.introText || "An award-winning architecture and design practice creating environments of enduring clarity."}
                </h2>
                <p className="text-base md:text-lg font-light text-muted-foreground leading-relaxed">
                  {settings.aboutText || "Founded on the belief that architecture shapes our everyday lives, our practice focuses on clean lines, local materials, and sustainable concepts. We believe in building projects that belong to their context and age gracefully over time."}
                </p>
              </div>

              {/* Image Column */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border/40 shadow-lg bg-zinc-200">
                  <Image
                    src={settings.aboutImage || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"}
                    alt="Sarmishtha Singh Chauhan Profile"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* 3. FEATURED PROJECTS SECTION (Inside a luxury white block) */}
      <section id="projects" className="mx-auto max-w-7xl px-6 md:px-12 scroll-mt-24">
        <FadeIn direction="up" distance={30}>
          <div className="bg-card border border-border/40 p-8 md:p-16 rounded-[2.5rem] shadow-sm hover:shadow-md transition-shadow duration-300 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-6">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#964d34]">Portfolio</span>
                <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground">Featured Projects</h2>
              </div>
              <span className="text-xs text-muted-foreground uppercase tracking-widest font-light">
                Click Card to View Gallery
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
              {projects.map((project, index) => (
                <FadeIn 
                  key={project.id || project._id} 
                  delay={(index % 2) * 0.15}
                  direction="up"
                  distance={35}
                >
                  <div 
                    onClick={() => setSelectedProject(project)}
                    className="space-y-4 cursor-pointer group"
                  >
                    <div className="group block overflow-hidden bg-zinc-100 dark:bg-zinc-900 aspect-[16/10] relative border border-border/20 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                      <Image
                        src={project.coverImage}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="bg-background/90 text-foreground border border-border text-xs px-4 py-2 rounded-full uppercase tracking-wider font-medium shadow-lg backdrop-blur-sm">
                          View Project
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-start pt-1">
                      <div className="space-y-1">
                        <h3 className="font-serif text-2xl font-light text-foreground group-hover:text-accent group-hover:translate-x-1.5 transition-all duration-300">
                          {project.title}
                        </h3>
                        <p className="text-xs tracking-wider text-muted-foreground uppercase font-light group-hover:translate-x-1 transition-transform duration-300">
                          {project.details?.location} &bull; {project.details?.buildingType}
                        </p>
                      </div>
                      <span className="font-serif text-lg font-light text-muted-foreground group-hover:-translate-x-1 transition-transform duration-300">
                        {project.details?.year}
                      </span>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      {/* 4. EXPERIENCE & AWARDS SECTION (Timeline left, Image right) */}
      {/* 4. EXPERIENCE & AWARDS SECTION (Inside a luxury white block) */}
      <section id="experience" className="mx-auto max-w-7xl px-6 md:px-12 scroll-mt-24">
        <FadeIn direction="up" distance={30}>
          <div className="bg-card border border-border/40 p-8 md:p-16 rounded-[2.5rem] shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Timeline Column */}
              <div className="lg:col-span-7 space-y-12">
                <div className="space-y-4">
                  <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#964d34] block">Qualifications</span>
                  <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground">Experience & Awards</h2>
                  <p className="text-base text-muted-foreground font-light leading-relaxed">
                    Professional history, project leadership roles, and recognition earned globally.
                  </p>
                </div>

                <div className="space-y-12 relative border-l border-border/40 pl-6 md:pl-8 ml-2">
                  {experiences.map((exp, index) => (
                    <FadeIn 
                      key={exp.id || exp._id}
                      delay={index * 0.12}
                      direction="left"
                      distance={25}
                    >
                      <div className="relative">
                        {/* Circle Dot Marker */}
                        <span className="absolute -left-[31px] md:-left-[39px] top-1.5 h-4 w-4 rounded-full border border-background bg-foreground flex items-center justify-center">
                          <span className="h-1.5 w-1.5 rounded-full bg-background" />
                        </span>
                        
                        <div className="space-y-3">
                          <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-1">
                            <div>
                              <h3 className="font-serif text-2xl font-light text-foreground">{exp.role}</h3>
                              <span className="text-sm tracking-wide text-muted-foreground font-light">{exp.company}</span>
                            </div>
                            <span className="text-sm font-serif italic text-muted-foreground shrink-0">{exp.duration}</span>
                          </div>
                          
                          <p className="text-base font-light text-muted-foreground leading-relaxed">
                            {exp.description}
                          </p>
                          
                          {exp.awards && exp.awards.length > 0 && (
                            <div className="flex flex-wrap gap-2 pt-1">
                              {exp.awards.map((award, idx) => (
                                <span key={idx} className="bg-foreground/5 text-foreground text-xs px-3 py-1 font-light tracking-wide rounded-full border border-border/20">
                                  {award}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>

              {/* Awards Support Graphic Column */}
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-border/20 shadow-xl bg-zinc-200">
                  <Image
                    src={settings.experienceImage || "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80"}
                    alt="Sarmishtha Singh Chauhan Awards Profile"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* 5. TECHNICAL SKILLS SECTION (Inside a luxury white block) */}
      <section id="skills" className="mx-auto max-w-7xl px-6 md:px-12 scroll-mt-24">
        <FadeIn direction="up" distance={30}>
          <div className="bg-card border border-border/40 p-8 md:p-16 rounded-[2.5rem] shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Content Column (Left - lg:col-span-7) */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-4">
                  <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#964d34] block">Capabilities</span>
                  <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground">Architectural Skills</h2>
                  <p className="text-base text-muted-foreground font-light leading-relaxed">
                    Structured core competencies, parametric detailing tools, and construction documentation software systems.
                  </p>
                </div>
                
                {/* Skills Categories Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {skills.map((category) => (
                    <div key={category.id || category._id} className="space-y-3 bg-background/50 border border-border/30 p-5 rounded-2xl shadow-sm">
                      <h3 className="font-serif text-lg border-b border-border/60 pb-1.5 font-light text-foreground">{category.category}</h3>
                      <ul className="space-y-1.5 text-sm font-light text-muted-foreground tracking-wide">
                        {category.items?.map((item, idx) => (
                          <li key={idx} className="flex items-center space-x-2">
                            <span className="h-1.5 w-1.5 bg-foreground opacity-30 rounded-full" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image Column (Right - lg:col-span-5) */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border/40 shadow-lg bg-zinc-200">
                  <Image
                    src={settings.skillsImage || "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80"}
                    alt="Sarmishtha Singh Chauhan Skills Profile"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

            </div>
          </div>
        </FadeIn>
      </section>

      {/* 6. COHESIVE MINIMALIST CONTACT & FOOTER BLOCK */}
      <section id="contact" className="mx-auto max-w-7xl px-6 md:px-12 scroll-mt-24 pb-16 md:pb-24">
        <FadeIn direction="up" distance={30}>
          <div className="bg-card border border-border/40 p-8 md:p-16 rounded-[2.5rem] shadow-sm hover:shadow-md transition-shadow duration-300 space-y-12">
            
            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column (lg:col-span-7) - Inquiries & Action */}
              <div className="lg:col-span-7 space-y-6">
                <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#964d34] block">Inquiries</span>
                <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground">Get in Touch</h2>
                <p className="text-base font-light text-muted-foreground leading-relaxed">
                  Have an inquiry, collaborative proposal, or architectural commission? Connect via email or follow our journey on design portals.
                </p>
                <div className="space-y-4 pt-2">
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={`mailto:${settings.contactEmail}`}
                      className="inline-flex items-center space-x-3 border border-foreground bg-foreground text-background px-6 py-3.5 text-xs tracking-[0.2em] uppercase font-light hover:bg-foreground/90 transition-all duration-300 rounded-full"
                    >
                      <span>Write to Sarmishtha</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>

                    {settings.portfolioPdfUrl && (
                      <a
                        href={settings.portfolioPdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 border border-border px-5 py-3.5 text-xs tracking-[0.2em] uppercase font-light hover:bg-foreground hover:text-background hover:border-foreground rounded-full transition-all duration-300"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Portfolio</span>
                      </a>
                    )}

                    {settings.resumePdfUrl && (
                      <a
                        href={settings.resumePdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 border border-border px-5 py-3.5 text-xs tracking-[0.2em] uppercase font-light hover:bg-foreground hover:text-background hover:border-foreground rounded-full transition-all duration-300"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Resume</span>
                      </a>
                    )}
                  </div>
                  
                  {/* Inline Socials */}
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-widest font-semibold pt-2 text-muted-foreground">
                    <span className="text-[10px] tracking-wider text-muted-foreground/60 normal-case font-light">Follow:</span>
                    {settings.socials?.instagram && (
                      <a href={settings.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors hover:underline">
                        Instagram
                      </a>
                    )}
                    {settings.socials?.linkedin && (
                      <a href={settings.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors hover:underline">
                        LinkedIn
                      </a>
                    )}
                    {settings.socials?.behance && (
                      <a href={settings.socials.behance} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors hover:underline">
                        Behance
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column (lg:col-span-5) - Brand Coordinates */}
              <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-border/40 lg:pl-12">
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="flex items-center space-x-4 group w-fit cursor-pointer text-left focus:outline-none rounded-full"
                >
                  <div className="w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center font-serif text-base font-semibold tracking-wider transition-transform duration-500 group-hover:rotate-[360deg] border border-border shadow-sm shrink-0">
                    SC
                  </div>
                  <div className="flex flex-col">
                    <span className="font-serif text-lg tracking-wide font-normal text-foreground leading-tight">
                      Sarmishtha Singh Chauhan
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground font-light mt-0.5">
                      Architectural Portfolio
                    </span>
                  </div>
                </button>
                
                <div className="space-y-3 text-sm font-light text-muted-foreground">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#964d34] font-semibold block mb-1">Email</span>
                      <a href={`mailto:${settings.contactEmail}`} className="hover:underline text-foreground block truncate">
                        {settings.contactEmail || "info@sarmishthasingh.com"}
                      </a>
                    </div>
                    {settings.contactPhone && (
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#964d34] font-semibold block mb-1">Phone</span>
                        <span className="text-foreground block">{settings.contactPhone}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>

            {/* Copyright Info Footer */}
            <div className="border-t border-border/40 pt-8 flex flex-col items-center justify-between md:flex-row space-y-4 md:space-y-0 text-[10px] md:text-xs text-muted-foreground font-light tracking-wide w-full">
              <div className="flex flex-wrap items-center gap-x-2">
                <span>&copy; {new Date().getFullYear()} Sarmishtha Singh Chauhan. All rights reserved.</span>
                <span className="text-muted-foreground/30">|</span>
                <Link href="/admin/dashboard" className="hover:text-foreground transition-colors hover:underline">
                  Admin Panel
                </Link>
              </div>
              <span className="uppercase">
                Tectonic Integrity &bull; Editorial Precision
              </span>
            </div>

          </div>
        </FadeIn>
      </section>

      {/* 7. FULL-SCREEN PROJECT MODAL (True Single-Page Application) */}
      {selectedProject && (
        <div 
          data-lenis-prevent
          className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-xl p-4 md:p-8 lg:p-12 animate-fade-in"
        >
          
          {/* Modal Content container */}
          <div className="relative w-full max-w-6xl mx-auto bg-background border border-border/40 rounded-3xl shadow-2xl overflow-hidden my-8 md:my-16 animate-slide-up flex flex-col">
            
            {/* Close Trigger (Absolute on card corner for mobile safety) */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 z-50 w-10 h-10 rounded-full bg-background/85 hover:bg-background text-foreground flex items-center justify-center border border-border/40 shadow-lg hover:scale-105 transition-all backdrop-blur-sm"
              aria-label="Close details"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Cover Image Banner */}
            <div className="relative w-full aspect-[16/9] md:aspect-[21/8] bg-zinc-950 overflow-hidden border-b border-border/40">
              <Image
                src={selectedProject.coverImage}
                alt={selectedProject.title}
                fill
                priority
                className="object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 max-w-4xl space-y-2 text-white">
                <span className="text-xs uppercase tracking-[0.25em] font-medium text-amber-500 font-semibold block">
                  {selectedProject.details?.buildingType} &bull; {selectedProject.details?.location}
                </span>
                <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light leading-tight">
                  {selectedProject.title}
                </h2>
              </div>
            </div>

            {/* Modal Header description */}
            <div className="px-8 md:px-16 pt-8 md:pt-16 pb-0 bg-background">
              <p className="text-base md:text-lg text-muted-foreground font-light leading-relaxed max-w-4xl border-l-2 border-accent/30 pl-6">
                {selectedProject.description}
              </p>
            </div>

            {/* Modal Specs & Description Columns */}
            <div className="px-8 md:px-16 py-8 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 bg-background">
              
              {/* Detailed Specs list */}
              <div className="lg:col-span-4 border border-border p-6 bg-card rounded-2xl space-y-6 self-start text-sm font-light">
                <h3 className="font-serif text-xl border-b border-border pb-2 text-foreground font-light">Specifications</h3>
                <dl className="space-y-4">
                  {selectedProject.details?.client && (
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-muted-foreground">Client</dt>
                      <dd className="font-medium text-foreground">{selectedProject.details.client}</dd>
                    </div>
                  )}
                  {selectedProject.details?.year && (
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-muted-foreground">Year</dt>
                      <dd className="font-medium text-foreground">{selectedProject.details.year}</dd>
                    </div>
                  )}
                  {selectedProject.details?.builtArea && (
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-muted-foreground">Area</dt>
                      <dd className="font-medium text-foreground">{selectedProject.details.builtArea}</dd>
                    </div>
                  )}
                  {selectedProject.details?.status && (
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-muted-foreground">Status</dt>
                      <dd className="font-medium text-foreground">{selectedProject.details.status}</dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Narratives Column */}
              <div className="lg:col-span-8 space-y-8 text-base font-light text-muted-foreground leading-relaxed">
                {selectedProject.concept && (
                  <div className="space-y-3">
                    <h4 className="font-serif text-lg text-foreground font-light uppercase tracking-wider">Concept & Architecture</h4>
                    <p>{selectedProject.concept}</p>
                  </div>
                )}
                {selectedProject.process && (
                  <div className="space-y-3">
                    <h4 className="font-serif text-lg text-foreground font-light uppercase tracking-wider">Design Process</h4>
                    <p>{selectedProject.process}</p>
                  </div>
                )}
                
                {selectedProject.materials && selectedProject.materials.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-serif text-lg text-foreground font-light uppercase tracking-wider">Materials Palette</h4>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {selectedProject.materials.map((mat, idx) => (
                        <span key={idx} className="bg-foreground/5 text-foreground text-xs px-3 py-1 font-light tracking-wide rounded-full border border-border/20">
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Modal Image Gallery */}
            {selectedProject.images && selectedProject.images.length > 0 && (
              <div className="bg-zinc-950 p-8 md:p-16 space-y-8 border-t border-border/40">
                <div className="flex justify-between items-end border-b border-zinc-900 pb-4">
                  <h3 className="font-serif text-2xl font-light text-zinc-300">
                    Visual Gallery
                  </h3>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-light">
                    Click Image to Expand
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  {selectedProject.images.map((img, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => openLightbox(selectedProject.images, idx)}
                      className={`relative aspect-[16/10] bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-900 cursor-pointer group/img ${
                        idx === 0 ? "md:col-span-2 aspect-[21/9]" : ""
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${selectedProject.title} View ${idx + 1}`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover/img:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="bg-zinc-900/90 text-zinc-100 border border-zinc-800 text-xs px-4 py-2 rounded-full uppercase tracking-wider font-light shadow-lg backdrop-blur-sm">
                          Zoom View
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Modal Drawings / Blueprints Section */}
            {selectedProject.drawings && selectedProject.drawings.length > 0 && (
              <div className="bg-zinc-950 p-8 md:p-16 space-y-8 border-t border-zinc-900/60">
                <div className="flex justify-between items-end border-b border-zinc-900 pb-4">
                  <h3 className="font-serif text-2xl font-light text-zinc-300">
                    Technical Drawings & Details
                  </h3>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-light">
                    Click Drawing to Expand
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  {selectedProject.drawings.map((dwg, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => openLightbox(selectedProject.drawings!, idx)}
                      className="relative aspect-[4/3] bg-zinc-900/40 rounded-2xl overflow-hidden border border-zinc-900/80 p-4 cursor-pointer group/dwg"
                    >
                      <Image
                        src={dwg}
                        alt={`${selectedProject.title} Blueprint ${idx + 1}`}
                        fill
                        className="object-contain p-2 opacity-85 transition-all duration-300 group-hover/dwg:scale-[1.02] group-hover/dwg:opacity-100"
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/dwg:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="bg-zinc-900/90 text-zinc-100 border border-zinc-800 text-xs px-4 py-2 rounded-full uppercase tracking-wider font-light shadow-lg backdrop-blur-sm">
                          Zoom View
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {isLightboxOpen && (
        <ProjectLightbox
          images={lightboxImages}
          isOpen={isLightboxOpen}
          initialIndex={lightboxIndex}
          onClose={() => setIsLightboxOpen(false)}
        />
      )}

    </div>
  );
}
