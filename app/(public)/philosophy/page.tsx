import React from "react";
import Image from "next/image";
import { dataService } from "@/lib/dataService";

export const revalidate = 0;

export default async function PhilosophyPage() {
  const settings = await dataService.getSettings();

  return (
    <div className="pb-24">
      {/* Editorial Header */}
      <section className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-32 space-y-12">
        <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted-foreground">Philosophy</span>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
          <h1 className="md:col-span-8 font-serif text-4xl md:text-7xl font-light leading-tight">
            {settings.philosophyTitle || "An Architecture of Enduring Resonance"}
          </h1>
          <div className="md:col-span-4 md:pt-4">
            <p className="text-sm font-light text-muted-foreground leading-relaxed">
              We design buildings that belong. Each project explores the deep links between local geography, raw materiality, and the natural light rhythms of the site.
            </p>
          </div>
        </div>
      </section>

      {/* Main Philosophy Narrative Cover Image */}
      <section className="relative h-[60vh] md:h-[70vh] w-full bg-zinc-200">
        <Image
          src={settings.philosophyImage || "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80"}
          alt="Architectural space concept"
          fill
          priority
          className="object-cover"
        />
      </section>

      {/* Long Narrative Text Columns */}
      <section className="mx-auto max-w-5xl px-6 md:px-12 py-16 md:py-24 space-y-16">
        <div className="border-l border-foreground/30 pl-6 md:pl-10">
          <p className="font-serif text-xl md:text-3xl font-light leading-relaxed text-foreground">
            {settings.philosophyText || "Our philosophy centers on three core principles: context, materiality, and human experience. We do not impose forms; we listen to the landscape, the historical footprint, and the tectonic opportunities of the site."}
          </p>
        </div>
      </section>

      {/* Detailed Philosophy Pillars / Sections */}
      {settings.philosophySections && settings.philosophySections.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 md:px-12 space-y-24 md:space-y-36">
          {settings.philosophySections.map((section: any, idx: number) => (
            <div 
              key={section.id || section._id || idx}
              className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center ${idx % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >
              {/* Image Grid Column */}
              <div className={`md:col-span-6 relative aspect-[4/3] bg-zinc-100 ${idx % 2 === 1 ? "md:order-last" : ""}`}>
                <Image
                  src={section.image || "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80"}
                  alt={section.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Text Grid Column */}
              <div className="md:col-span-6 space-y-6">
                <span className="font-serif italic text-lg text-muted-foreground">0{idx + 1}.</span>
                <h2 className="font-serif text-3xl md:text-4xl font-light">{section.title}</h2>
                <p className="text-base font-light text-muted-foreground leading-relaxed">
                  {section.text}
                </p>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
