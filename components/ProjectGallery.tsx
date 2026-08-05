"use client";

import React, { useState } from "react";
import Image from "next/image";
import ProjectLightbox from "./ProjectLightbox";

interface GalleryProps {
  images: string[];
  drawings?: string[];
}

export default function ProjectGallery({ images, drawings = [] }: GalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [initialIndex, setInitialIndex] = useState(0);

  const allMedia = [...images, ...drawings];

  const openLightbox = (index: number) => {
    setInitialIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="space-y-16">
      {/* Photo Gallery Grid */}
      {images.length > 0 && (
        <div className="space-y-6">
          <h2 className="font-serif text-3xl font-light border-b border-border pb-3">Final Photography</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {images.map((img, idx) => (
              <div 
                key={idx} 
                onClick={() => openLightbox(idx)}
                className="relative aspect-[4/3] md:aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-border/20 cursor-zoom-in group"
              >
                <Image
                  src={img}
                  alt={`Project image ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-w-768px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-xs tracking-widest uppercase font-light">Enlarge</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Drawings Grid */}
      {drawings.length > 0 && (
        <div className="space-y-6">
          <h2 className="font-serif text-3xl font-light border-b border-border pb-3">Plans & Architectural Drawings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {drawings.map((dwg, idx) => (
              <div 
                key={idx} 
                onClick={() => openLightbox(images.length + idx)}
                className="relative aspect-[16/10] overflow-hidden bg-zinc-50 dark:bg-zinc-950 border border-border/40 p-4 cursor-zoom-in group"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={dwg}
                    alt={`Architectural drawing ${idx + 1}`}
                    fill
                    className="object-contain transition-transform duration-700 ease-out group-hover:scale-102"
                    sizes="(max-w-768px) 100vw, 50vw"
                  />
                </div>
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-xs tracking-wider uppercase font-light text-zinc-600 bg-white/90 px-3 py-1 border border-border">
                    Open Drawing
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox Rendering */}
      <ProjectLightbox
        images={allMedia}
        isOpen={lightboxOpen}
        initialIndex={initialIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}
