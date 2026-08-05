"use client";

import React from "react";
import MediaManager from "./MediaManager";
import { X } from "lucide-react";

interface MediaSelectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  title?: string;
}

export default function MediaSelectModal({ 
  isOpen, 
  onClose, 
  onSelect,
  title = "Select Media Asset"
}: MediaSelectModalProps) {
  if (!isOpen) return null;

  const handleSelect = (url: string) => {
    onSelect(url);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-5xl h-[85vh] flex flex-col bg-zinc-900 border border-zinc-800 text-zinc-100 shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-950/40">
          <h3 className="font-serif text-lg font-light text-zinc-200 tracking-wide">
            {title}
          </h3>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body / Scrollable Media grid */}
        <div className="flex-1 p-6 overflow-y-auto">
          <MediaManager selectMode={true} onSelect={handleSelect} />
        </div>
      </div>
    </div>
  );
}
