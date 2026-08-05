"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { saveArticleAction, deleteArticleAction } from "@/actions/articles";
import MediaSelectModal from "./MediaSelectModal";
import { 
  Plus, 
  Edit, 
  Trash2, 
  FileText, 
  Save, 
  Eye, 
  EyeOff, 
  Loader2 
} from "lucide-react";

interface ArticleData {
  _id?: string;
  id?: string;
  title: string;
  slug: string;
  coverImage: string;
  content: string;
  tags: string[];
  readTime?: string;
  published: boolean;
  publishedAt?: string;
  createdAt?: string;
}

const DEFAULT_ARTICLE: ArticleData = {
  title: "",
  slug: "",
  coverImage: "",
  content: "",
  tags: [],
  readTime: "",
  published: true,
};

export default function WritingManager({ initialArticles }: { initialArticles: ArticleData[] }) {
  const router = useRouter();
  const [articles, setArticles] = useState<ArticleData[]>(initialArticles);
  const [isEditing, setIsEditing] = useState(false);
  const [currentArticle, setCurrentArticle] = useState<ArticleData>(DEFAULT_ARTICLE);
  const [saving, setSaving] = useState(false);
  const [previewTab, setPreviewTab] = useState<"write" | "preview">("write");

  // Media Selector modal
  const [mediaOpen, setMediaOpen] = useState(false);

  // Tag inputs
  const [newTag, setNewTag] = useState("");

  const handleEditClick = (article: ArticleData) => {
    setCurrentArticle(article);
    setIsEditing(true);
  };

  const handleNewClick = () => {
    setCurrentArticle(DEFAULT_ARTICLE);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setCurrentArticle(DEFAULT_ARTICLE);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCurrentArticle((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setCurrentArticle((prev) => ({ ...prev, [name]: checked }));
  };

  // Tags Management
  const addTag = () => {
    if (!newTag.trim()) return;
    if (currentArticle.tags.includes(newTag.trim())) return;
    setCurrentArticle((prev) => ({
      ...prev,
      tags: [...prev.tags, newTag.trim()],
    }));
    setNewTag("");
  };

  const removeTag = (tag: string) => {
    setCurrentArticle((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }));
  };

  const handleMediaSelect = (url: string) => {
    setCurrentArticle((prev) => ({ ...prev, coverImage: url }));
  };

  const handleSaveSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentArticle.title || !currentArticle.coverImage || !currentArticle.content) {
      alert("Please fill in the title, cover image, and essay content.");
      return;
    }

    setSaving(true);
    try {
      const res = await saveArticleAction(currentArticle);
      if (res.success && res.article) {
        const savedArt = res.article;
        setArticles((prev) => {
          const id = savedArt.id || savedArt._id;
          const exists = prev.some((a) => a.id === id || a._id === id);
          if (exists) {
            return prev.map((a) => (a.id === id || a._id === id ? savedArt : a));
          } else {
            return [...prev, savedArt];
          }
        });
        setIsEditing(false);
        router.refresh();
      } else {
        alert(`Save failed: ${res.error}`);
      }
    } catch (err: any) {
      alert(`Save error: ${err.message}`);
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this essay?")) return;

    try {
      const res = await deleteArticleAction(id);
      if (res.success) {
        setArticles((prev) => prev.filter((a) => a.id !== id && a._id !== id));
        router.refresh();
      } else {
        alert("Failed to delete essay.");
      }
    } catch (err: any) {
      alert("Error deleting essay.");
    }
  };

  if (isEditing) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
          <h2 className="font-serif text-2xl font-light text-zinc-100">
            {currentArticle.id || currentArticle._id ? "Edit Journal Essay" : "Write New Essay"}
          </h2>
          <button
            onClick={handleCancel}
            className="px-4 py-2 border border-zinc-800 text-zinc-400 hover:text-zinc-100 text-xs tracking-wider uppercase font-light"
          >
            Cancel
          </button>
        </div>

        {/* Article Editor Form */}
        <form onSubmit={handleSaveSubmit} className="space-y-8 max-w-5xl font-light">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Essay Title *</label>
              <input
                type="text"
                name="title"
                required
                value={currentArticle.title}
                onChange={handleFormChange}
                placeholder="The Architecture of Shadows"
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-200"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">URL Slug (leave empty for auto-generate)</label>
              <input
                type="text"
                name="slug"
                value={currentArticle.slug}
                onChange={handleFormChange}
                placeholder="the-architecture-of-shadows"
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
              />
            </div>
          </div>

          {/* Cover image picker */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Cover Image URL *</label>
            <div className="flex gap-4">
              <input
                type="text"
                name="coverImage"
                required
                value={currentArticle.coverImage}
                onChange={handleFormChange}
                placeholder="Select image from library..."
                className="flex-1 bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
              />
              <button
                type="button"
                onClick={() => setMediaOpen(true)}
                className="bg-zinc-800 border border-zinc-750 hover:bg-zinc-700 px-4 text-xs tracking-wider uppercase font-light text-zinc-200"
              >
                Choose Image
              </button>
            </div>
          </div>

          {/* Read time and tags */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Read Time (leave empty for auto-calc)</label>
              <input
                type="text"
                name="readTime"
                value={currentArticle.readTime}
                onChange={handleFormChange}
                placeholder="e.g. 5 min read"
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Add Tag</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="e.g. Philosophy, Materials"
                  className="flex-1 bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="bg-zinc-800 hover:bg-zinc-700 px-4 text-xs tracking-wider uppercase font-light text-zinc-200"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {currentArticle.tags.map((tag) => (
                  <span key={tag} className="bg-zinc-900 border border-zinc-850 px-2.5 py-1 text-xs text-zinc-400 flex items-center space-x-1.5">
                    <span>{tag}</span>
                    <button type="button" onClick={() => removeTag(tag)} className="text-zinc-600 hover:text-zinc-400 font-bold">&times;</button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Toggle write / HTML preview */}
          <div className="space-y-3">
            <div className="flex border-b border-zinc-900 gap-2">
              <button
                type="button"
                onClick={() => setPreviewTab("write")}
                className={`px-4 py-2 text-xs tracking-widest uppercase font-light border-b-2 ${
                  previewTab === "write" ? "border-zinc-100 text-zinc-100" : "border-transparent text-zinc-500"
                }`}
              >
                Write (HTML/Text)
              </button>
              
              <button
                type="button"
                onClick={() => setPreviewTab("preview")}
                className={`px-4 py-2 text-xs tracking-widest uppercase font-light border-b-2 ${
                  previewTab === "preview" ? "border-zinc-100 text-zinc-100" : "border-transparent text-zinc-500"
                }`}
              >
                Live Preview
              </button>
            </div>

            {previewTab === "write" ? (
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Essay Content (HTML supported) *</label>
                <textarea
                  name="content"
                  required
                  rows={15}
                  value={currentArticle.content}
                  onChange={handleFormChange}
                  placeholder="<p>Write your architectural logs here. Wrap paragraphs in <p> tags...</p>"
                  className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-3 px-4 text-sm outline-none text-zinc-300 font-mono resize-y"
                />
              </div>
            ) : (
              <div className="border border-zinc-900 p-6 bg-zinc-950 min-h-[300px]">
                <div 
                  className="prose max-w-none text-zinc-300 font-light"
                  dangerouslySetInnerHTML={{ __html: currentArticle.content || "<p className='italic text-zinc-600'>Nothing to preview yet.</p>" }}
                />
              </div>
            )}
          </div>

          {/* Visibility Checkbox */}
          <div className="pt-2">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                name="published"
                checked={currentArticle.published}
                onChange={handleCheckboxChange}
                className="h-4 w-4 bg-zinc-950 border border-zinc-800 accent-zinc-100"
              />
              <span className="text-xs uppercase tracking-wider text-zinc-300 font-light">Publish immediately to live site</span>
            </label>
          </div>

          {/* Save buttons */}
          <div className="pt-6 border-t border-zinc-900 flex items-center gap-4">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center space-x-2 bg-zinc-100 text-zinc-950 px-6 py-3 text-xs tracking-wider uppercase font-medium hover:bg-zinc-300 transition-colors duration-300 disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              <span>{saving ? "Saving Essay..." : "Save Essay"}</span>
            </button>
            
            <button
              type="button"
              onClick={handleCancel}
              className="px-6 py-3 border border-zinc-800 text-zinc-400 hover:text-zinc-100 text-xs tracking-wider uppercase font-light"
            >
              Cancel
            </button>
          </div>

        </form>

        <MediaSelectModal
          isOpen={mediaOpen}
          onClose={() => setMediaOpen(false)}
          onSelect={handleMediaSelect}
          title="Choose Cover Image for Essay"
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
        <div className="space-y-1">
          <span className="text-[10px] tracking-[0.25em] uppercase text-zinc-500 font-light">Journal Logs</span>
          <h1 className="font-serif text-3xl font-light text-zinc-100">Writing & Essays CMS</h1>
        </div>
        <button
          onClick={handleNewClick}
          className="inline-flex items-center space-x-2 bg-zinc-100 text-zinc-950 px-5 py-2.5 text-xs tracking-wider uppercase font-medium hover:bg-zinc-300 transition-colors duration-300"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>New Essay</span>
        </button>
      </div>

      {/* List views */}
      {articles.length > 0 ? (
        <div className="border border-zinc-900 bg-zinc-950/20 overflow-hidden">
          <table className="w-full text-left border-collapse text-xs font-light tracking-wide uppercase text-zinc-400">
            <thead>
              <tr className="border-b border-zinc-900 bg-zinc-950/40 text-zinc-500 font-medium">
                <th className="p-4">Cover</th>
                <th className="p-4">Title</th>
                <th className="p-4">Tags</th>
                <th className="p-4">Read Time</th>
                <th className="p-4">Date</th>
                <th className="p-4">Visibility</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900/60">
              {articles.map((art) => {
                const formattedDate = new Date(art.publishedAt || art.createdAt!).toLocaleDateString();
                return (
                  <tr key={art.id || art._id} className="hover:bg-zinc-900/10 transition-colors">
                    <td className="p-4 w-24">
                      <div className="relative aspect-square w-12 border border-zinc-900 bg-zinc-950 overflow-hidden">
                        <img
                          src={art.coverImage}
                          alt={art.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </td>

                    <td className="p-4 font-normal text-zinc-200">
                      <div className="space-y-0.5">
                        <h4 className="font-serif text-sm tracking-wide normal-case">{art.title}</h4>
                        <span className="text-[10px] text-zinc-500 font-mono tracking-normal normal-case">
                          /writing/{art.slug}
                        </span>
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {art.tags.map((tag) => (
                          <span key={tag} className="bg-zinc-900 text-zinc-500 border border-zinc-850 px-1.5 py-0.5 text-[9px] rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="p-4">{art.readTime}</td>

                    <td className="p-4 text-zinc-500">{formattedDate}</td>

                    <td className="p-4">
                      <div className="flex items-center space-x-1.5 font-semibold text-[9px]">
                        <span className={`h-1.5 w-1.5 rounded-full ${art.published ? "bg-green-500" : "bg-zinc-650"}`} />
                        <span>{art.published ? "Published" : "Draft"}</span>
                      </div>
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => handleEditClick(art)}
                          title="Edit Essay"
                          className="p-2 border border-zinc-900 hover:border-zinc-700 bg-zinc-950 text-zinc-400 hover:text-zinc-200 rounded transition-colors"
                        >
                          <Edit className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete((art.id || art._id)!.toString())}
                          title="Delete Essay"
                          className="p-2 border border-zinc-900 hover:border-red-900/60 bg-zinc-950 text-zinc-500 hover:text-red-400 rounded transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-24 border border-dashed border-zinc-800 text-zinc-500 space-y-3">
          <FileText className="mx-auto h-8 w-8 text-zinc-600" />
          <h3 className="text-sm tracking-wider uppercase font-light">No essays in database</h3>
          <p className="text-xs text-zinc-650 font-light max-w-xs mx-auto">
            Click &quot;New Essay&quot; to write and compile articles to the live journal.
          </p>
        </div>
      )}
    </div>
  );
}
