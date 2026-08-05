import React from "react";
import MediaManager from "@/components/MediaManager";

export const revalidate = 0;

export default function AdminMediaPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5 border-b border-zinc-900 pb-4">
        <span className="text-[10px] tracking-[0.25em] uppercase text-zinc-500 font-light">Asset Vault</span>
        <h1 className="font-serif text-3xl font-light text-zinc-100">Media Library</h1>
        <p className="text-xs font-light text-zinc-400">
          Upload and manage structural drawings, final photography, and PDF blueprints. Copies of direct links can be pasted into any markdown fields.
        </p>
      </div>

      <div className="bg-zinc-900/10 border border-zinc-900 p-6">
        <MediaManager />
      </div>
    </div>
  );
}
