"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxProps {
  images: string[];
  isOpen: boolean;
  initialIndex: number;
  onClose: () => void;
}

export default function ProjectLightbox({ images, isOpen, initialIndex, onClose }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  // Handle keyboard events (ESC, Left, Right)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, currentIndex]);

  if (!isOpen) return null;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 text-white">
      {/* Top Bar / Controls */}
      <div className="absolute top-0 inset-x-0 h-20 flex items-center justify-between px-6 md:px-12 z-[110]">
        <span className="text-xs font-light tracking-[0.25em] uppercase text-zinc-400">
          Image {currentIndex + 1} of {images.length}
        </span>
        <button 
          onClick={onClose}
          className="p-3 text-zinc-400 hover:text-white transition-colors duration-300 rounded-full hover:bg-white/10"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      {/* Main Image View */}
      <div className="relative w-full h-full flex items-center justify-center p-4 md:p-12 select-none">
        {/* Navigation Buttons */}
        <button
          onClick={handlePrev}
          className="absolute left-4 md:left-8 p-3 bg-black/40 hover:bg-white/10 text-white rounded-full z-[125] transition-all duration-300"
        >
          <ChevronLeft className="h-8 w-8" />
        </button>

        <div className="relative w-full h-[70vh] md:h-[80vh] flex items-center justify-center">
          <Image
            src={images[currentIndex]}
            alt={`Gallery item ${currentIndex + 1}`}
            fill
            className="object-contain"
            sizes="100vw"
            priority
          />
        </div>

        <button
          onClick={handleNext}
          className="absolute right-4 md:right-8 p-3 bg-black/40 hover:bg-white/10 text-white rounded-full z-[125] transition-all duration-300"
        >
          <ChevronRight className="h-8 w-8" />
        </button>
      </div>
    </div>
  );
}
