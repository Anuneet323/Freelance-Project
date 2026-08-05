"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  uploadMediaAction, 
  deleteMediaAction, 
  listMediaAction 
} from "@/actions/media";
import { 
  Upload, 
  Trash2, 
  Copy, 
  Check, 
  FileText, 
  Loader2, 
  Search,
  ExternalLink
} from "lucide-react";

interface MediaManagerProps {
  onSelect?: (url: string) => void;
  selectMode?: boolean;
}

export default function MediaManager({ onSelect, selectMode = false }: MediaManagerProps) {
  const [media, setMedia] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState("");
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchMedia = async () => {
    setLoading(true);
    try {
      const res = await listMediaAction();
      if (res.success && res.media) {
        setMedia(res.media);
      }
    } catch (e) {
      console.error("Failed to load media:", e);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    
    // Upload files sequentially or all in parallel
    for (let i = 0; i < files.length; i++) {
      const formData = new FormData();
      formData.append("file", files[i]);
      try {
        const res = await uploadMediaAction(formData);
        if (res.success && res.url) {
          setMedia((prev) => [res.url!, ...prev]);
        } else {
          alert(`Upload failed: ${res.error}`);
        }
      } catch (err: any) {
        alert(`Error uploading file: ${err.message}`);
      }
    }
    
    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDelete = async (url: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Are you sure you want to permanently delete this file?")) return;

    try {
      const res = await deleteMediaAction(url);
      if (res.success) {
        setMedia((prev) => prev.filter((item) => item !== url));
      } else {
        alert("Failed to delete file.");
      }
    } catch (err: any) {
      alert("Error deleting file.");
    }
  };

  const handleCopyUrl = (url: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  const handleItemClick = (url: string) => {
    if (selectMode && onSelect) {
      onSelect(url);
    }
  };

  // Filter media based on search query
  const filteredMedia = media.filter((url) => {
    const filename = url.split("/").pop() || "";
    return filename.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="space-y-6">
      {/* Search & Upload Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-zinc-900 pb-6">
        
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search media files..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-zinc-900/40 border border-zinc-800 focus:border-zinc-700 pl-10 pr-4 py-2.5 text-xs tracking-wider uppercase outline-none font-light text-zinc-300"
          />
        </div>

        {/* Upload Button */}
        <div>
          <input
            type="file"
            multiple
            accept="image/*,video/*,application/pdf"
            onChange={handleUpload}
            ref={fileInputRef}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center space-x-2 bg-zinc-100 text-zinc-950 px-5 py-2.5 text-xs tracking-wider uppercase font-medium hover:bg-zinc-300 transition-colors duration-300 disabled:opacity-50"
          >
            {uploading ? (
              <>
                <Loader2 className="h-4.5 w-4.5 animate-spin" />
                <span>Uploading...</span>
              </>
            ) : (
              <>
                <Upload className="h-4.5 w-4.5" />
                <span>Upload Assets</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Media Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 text-zinc-500 space-y-2">
          <Loader2 className="h-8 w-8 animate-spin" />
          <span className="text-xs uppercase tracking-widest font-light">Loading assets...</span>
        </div>
      ) : filteredMedia.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredMedia.map((url, idx) => {
            const isPdf = url.toLowerCase().endsWith(".pdf") || url.includes("raw/upload") || url.includes(".pdf?");
            const filename = url.split("/").pop()?.split("_").slice(1).join("_") || url.split("/").pop() || "file";

            return (
              <div 
                key={idx}
                onClick={() => handleItemClick(url)}
                className={`group relative aspect-square border border-zinc-900 bg-zinc-950/40 hover:border-zinc-700 cursor-pointer overflow-hidden transition-all duration-300 select-none flex flex-col items-center justify-center p-2 ${
                  selectMode ? "ring-2 ring-transparent hover:ring-zinc-400" : ""
                }`}
              >
                {/* Media representation */}
                {isPdf ? (
                  <div className="flex flex-col items-center justify-center space-y-2 text-zinc-500 w-full h-full">
                    <FileText className="h-10 w-10 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
                    <span className="text-[9px] tracking-wider uppercase font-light text-zinc-500 truncate max-w-full text-center px-2">
                      {filename.slice(0, 15)}...
                    </span>
                  </div>
                ) : (
                  <div className="relative w-full h-full">
                    {/* Render Image */}
                    <img
                      src={url}
                      alt={filename}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>
                )}

                {/* Overlays / Hover Controls */}
                <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-2 space-y-2 z-10">
                  <span className="text-[8px] text-zinc-400 truncate tracking-wide font-light">
                    {filename}
                  </span>
                  <div className="flex items-center space-x-1.5 justify-end">
                    {/* Copy URL */}
                    <button
                      onClick={(e) => handleCopyUrl(url, e)}
                      title="Copy URL"
                      className="p-1.5 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded transition-colors"
                    >
                      {copiedUrl === url ? (
                        <Check className="h-3.5 w-3.5 text-green-500" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                    {/* Open in tab */}
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      title="Open in new tab"
                      className="p-1.5 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    {/* Delete */}
                    <button
                      onClick={(e) => handleDelete(url, e)}
                      title="Delete asset"
                      className="p-1.5 bg-zinc-900 border border-zinc-850 text-zinc-500 hover:text-red-400 hover:bg-red-950/20 rounded transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Action hint overlay for selection mode */}
                {selectMode && (
                  <div className="absolute top-2 left-2 bg-zinc-950/80 border border-zinc-800 px-1.5 py-0.5 text-[8px] uppercase tracking-wider text-zinc-400 opacity-80 font-semibold group-hover:opacity-100">
                    Select
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-24 border border-dashed border-zinc-800 text-zinc-500 space-y-3">
          <Upload className="mx-auto h-8 w-8 text-zinc-600" />
          <h3 className="text-sm tracking-wider uppercase font-light">No media assets found</h3>
          <p className="text-xs text-zinc-600 font-light max-w-xs mx-auto">
            Upload images, PDFs, or drawings to populate the Media Library.
          </p>
        </div>
      )}
    </div>
  );
}
