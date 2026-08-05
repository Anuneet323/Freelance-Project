"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { 
  saveProjectAction, 
  deleteProjectAction, 
  reorderProjectsAction 
} from "@/actions/projects";
import MediaSelectModal from "./MediaSelectModal";
import { 
  Plus, 
  Edit, 
  Trash2, 
  ArrowUp, 
  ArrowDown, 
  Image as ImageIcon, 
  FileText, 
  Save, 
  X, 
  Check, 
  Loader2,
  ListOrdered,
  Briefcase
} from "lucide-react";

interface ProjectDetails {
  location?: string;
  year?: string;
  client?: string;
  siteArea?: string;
  builtArea?: string;
  status?: string;
  buildingType?: string;
  area?: string;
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
  materials: string[];
  journey?: string;
  drawings: string[];
  pdfUrl?: string;
  featured: boolean;
  published: boolean;
  order: number;
}

const DEFAULT_PROJECT: ProjectData = {
  title: "",
  slug: "",
  coverImage: "",
  images: [],
  description: "",
  details: {
    location: "",
    year: new Date().getFullYear().toString(),
    client: "",
    siteArea: "",
    builtArea: "",
    status: "Completed",
    buildingType: "Residential",
    area: "",
  },
  concept: "",
  process: "",
  materials: [],
  journey: "",
  drawings: [],
  pdfUrl: "",
  featured: false,
  published: true,
  order: 0,
};

const BUILDING_TYPES = ["Residential", "Commercial", "Hospitality", "Interior", "Landscape", "Urban Design"];
const PROJECT_STATUSES = ["Completed", "Ongoing", "Concept"];

export default function ProjectsManager({ initialProjects }: { initialProjects: ProjectData[] }) {
  const router = useRouter();
  const [projects, setProjects] = useState<ProjectData[]>(initialProjects);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProject, setCurrentProject] = useState<ProjectData>(DEFAULT_PROJECT);
  const [saving, setSaving] = useState(false);

  // Media selector modal controls
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [mediaTarget, setMediaTarget] = useState<"cover" | "gallery" | "drawings" | null>(null);

  // Material Tag controls
  const [newMaterial, setNewMaterial] = useState("");

  const handleEditClick = (project: ProjectData) => {
    setCurrentProject(project);
    setIsEditing(true);
  };

  const handleNewClick = () => {
    setCurrentProject({
      ...DEFAULT_PROJECT,
      order: projects.length + 1,
    });
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setCurrentProject(DEFAULT_PROJECT);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name.startsWith("details.")) {
      const field = name.split(".")[1];
      setCurrentProject((prev) => ({
        ...prev,
        details: {
          ...prev.details,
          [field]: value,
        },
      }));
    } else {
      setCurrentProject((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setCurrentProject((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  // Material Tags Actions
  const addMaterialTag = () => {
    if (!newMaterial.trim()) return;
    if (currentProject.materials.includes(newMaterial.trim())) return;
    setCurrentProject((prev) => ({
      ...prev,
      materials: [...prev.materials, newMaterial.trim()],
    }));
    setNewMaterial("");
  };

  const removeMaterialTag = (tag: string) => {
    setCurrentProject((prev) => ({
      ...prev,
      materials: prev.materials.filter((m) => m !== tag),
    }));
  };

  // Media selector trigger
  const openMediaSelector = (target: "cover" | "gallery" | "drawings") => {
    setMediaTarget(target);
    setMediaModalOpen(true);
  };

  const handleMediaSelect = (url: string) => {
    if (mediaTarget === "cover") {
      setCurrentProject((prev) => ({ ...prev, coverImage: url }));
    } else if (mediaTarget === "gallery") {
      setCurrentProject((prev) => ({ ...prev, images: [...prev.images, url] }));
    } else if (mediaTarget === "drawings") {
      setCurrentProject((prev) => ({ ...prev, drawings: [...prev.drawings, url] }));
    }
    setMediaTarget(null);
  };

  const removeGalleryImage = (index: number) => {
    setCurrentProject((prev) => ({
      ...prev,
      images: prev.images.filter((_, idx) => idx !== index),
    }));
  };

  const removeDrawingImage = (index: number) => {
    setCurrentProject((prev) => ({
      ...prev,
      drawings: prev.drawings.filter((_, idx) => idx !== index),
    }));
  };

  // Reorder gallery items (satisfying reordering bonus)
  const moveGalleryImage = (index: number, direction: "left" | "right") => {
    const images = [...currentProject.images];
    if (direction === "left" && index > 0) {
      const temp = images[index];
      images[index] = images[index - 1];
      images[index - 1] = temp;
    } else if (direction === "right" && index < images.length - 1) {
      const temp = images[index];
      images[index] = images[index + 1];
      images[index + 1] = temp;
    }
    setCurrentProject((prev) => ({ ...prev, images }));
  };

  const handleSaveSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProject.title || !currentProject.coverImage || !currentProject.description) {
      alert("Please fill in the title, cover image, and description.");
      return;
    }

    setSaving(true);
    
    // Fallback: populate area from builtArea for index filtering if needed
    if (!currentProject.details.area && currentProject.details.builtArea) {
      currentProject.details.area = currentProject.details.builtArea;
    }

    try {
      const res = await saveProjectAction(currentProject);
      if (res.success && res.project) {
        // Update local list
        const savedProj = res.project;
        setProjects((prev) => {
          const id = savedProj.id || savedProj._id;
          const exists = prev.some((p) => p.id === id || p._id === id);
          if (exists) {
            return prev.map((p) => (p.id === id || p._id === id ? savedProj : p));
          } else {
            return [...prev, savedProj];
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
    if (!confirm("Are you sure you want to permanently delete this project?")) return;

    try {
      const res = await deleteProjectAction(id);
      if (res.success) {
        setProjects((prev) => prev.filter((p) => p.id !== id && p._id !== id));
        router.refresh();
      } else {
        alert("Failed to delete project.");
      }
    } catch (err: any) {
      alert("Error deleting project.");
    }
  };

  // Move projects up/down in the main order list
  const handleMoveOrder = async (index: number, direction: "up" | "down") => {
    const list = [...projects];
    if (direction === "up" && index > 0) {
      const temp = list[index];
      list[index] = list[index - 1];
      list[index - 1] = temp;
    } else if (direction === "down" && index < list.length - 1) {
      const temp = list[index];
      list[index] = list[index + 1];
      list[index + 1] = temp;
    } else {
      return;
    }

    // Recalculate order numbers based on indexes
    const updatedList = list.map((item, idx) => ({
      ...item,
      order: idx + 1,
    }));
    
    setProjects(updatedList);

    try {
      // Sync list order database
      const orderPayload = updatedList.map((item) => ({
        id: (item.id || item._id)!.toString(),
        order: item.order,
      }));
      await reorderProjectsAction(orderPayload);
      router.refresh();
    } catch (err) {
      console.error("Order update failed:", err);
    }
  };

  if (isEditing) {
    return (
      <div className="space-y-6">
        {/* Form header */}
        <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
          <h2 className="font-serif text-2xl font-light text-zinc-100">
            {currentProject.id || currentProject._id ? "Edit Project" : "New Project"}
          </h2>
          <button
            onClick={handleCancel}
            className="px-4 py-2 border border-zinc-800 text-zinc-400 hover:text-zinc-100 text-xs tracking-wider uppercase font-light"
          >
            Cancel
          </button>
        </div>

        {/* Edit Form */}
        <form onSubmit={handleSaveSubmit} className="space-y-8 max-w-5xl font-light">
          
          {/* Main info row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Project Title *</label>
              <input
                type="text"
                name="title"
                required
                value={currentProject.title}
                onChange={handleFormChange}
                placeholder="The Hinoki Pavilion"
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-200"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">URL Slug (leave empty for auto-generate)</label>
              <input
                type="text"
                name="slug"
                value={currentProject.slug}
                onChange={handleFormChange}
                placeholder="the-hinoki-pavilion"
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
                value={currentProject.coverImage}
                onChange={handleFormChange}
                placeholder="Select from Media Library..."
                className="flex-1 bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
              />
              <button
                type="button"
                onClick={() => openMediaSelector("cover")}
                className="bg-zinc-800 border border-zinc-750 hover:bg-zinc-700 px-4 text-xs tracking-wider uppercase font-light text-zinc-200"
              >
                Choose Image
              </button>
            </div>
            {currentProject.coverImage && (
              <div className="relative aspect-[16/6] max-w-md bg-zinc-950 border border-zinc-800 overflow-hidden">
                <img
                  src={currentProject.coverImage}
                  alt="Cover preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Metadata details row */}
          <div className="border border-zinc-900 bg-zinc-950/40 p-6 space-y-6">
            <h3 className="font-serif text-lg text-zinc-300 border-b border-zinc-900 pb-2">Specification Metrics</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Location</label>
                <input
                  type="text"
                  name="details.location"
                  value={currentProject.details.location}
                  onChange={handleFormChange}
                  placeholder="Kyoto, Japan"
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-zinc-700 py-2 px-3 text-sm outline-none text-zinc-300"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Year Completed</label>
                <input
                  type="text"
                  name="details.year"
                  value={currentProject.details.year}
                  onChange={handleFormChange}
                  placeholder="2024"
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-zinc-700 py-2 px-3 text-sm outline-none text-zinc-300"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Building Type</label>
                <select
                  name="details.buildingType"
                  value={currentProject.details.buildingType}
                  onChange={handleFormChange}
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-zinc-700 py-2 px-3 text-sm outline-none text-zinc-300"
                >
                  {BUILDING_TYPES.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Project Status</label>
                <select
                  name="details.status"
                  value={currentProject.details.status}
                  onChange={handleFormChange}
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-zinc-700 py-2 px-3 text-sm outline-none text-zinc-300"
                >
                  {PROJECT_STATUSES.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Client</label>
                <input
                  type="text"
                  name="details.client"
                  value={currentProject.details.client}
                  onChange={handleFormChange}
                  placeholder="Privately held"
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-zinc-700 py-2 px-3 text-sm outline-none text-zinc-300"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Site Area</label>
                <input
                  type="text"
                  name="details.siteArea"
                  value={currentProject.details.siteArea}
                  onChange={handleFormChange}
                  placeholder="600 sqm"
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-zinc-700 py-2 px-3 text-sm outline-none text-zinc-300"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Built-up Area</label>
                <input
                  type="text"
                  name="details.builtArea"
                  value={currentProject.details.builtArea}
                  onChange={handleFormChange}
                  placeholder="350 sqm"
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-zinc-700 py-2 px-3 text-sm outline-none text-zinc-300"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Blueprint PDF Link</label>
                <input
                  type="text"
                  name="pdfUrl"
                  value={currentProject.pdfUrl}
                  onChange={handleFormChange}
                  placeholder="e.g. /uploads/blueprint.pdf"
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-zinc-700 py-2 px-3 text-sm outline-none text-zinc-300"
                />
              </div>
            </div>
          </div>

          {/* Description & Narratives */}
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Overview Summary *</label>
              <textarea
                name="description"
                required
                rows={3}
                value={currentProject.description}
                onChange={handleFormChange}
                placeholder="Short editorial summary of the project structure..."
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2 px-3 text-sm outline-none text-zinc-300 resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Architectural Concept Narrative</label>
              <textarea
                name="concept"
                rows={5}
                value={currentProject.concept}
                onChange={handleFormChange}
                placeholder="Tectonic and spatial concept notes..."
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2 px-3 text-sm outline-none text-zinc-300"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Design Process & Methodology</label>
              <textarea
                name="process"
                rows={4}
                value={currentProject.process}
                onChange={handleFormChange}
                placeholder="Drawings analysis, digital mockups, structural planning notes..."
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2 px-3 text-sm outline-none text-zinc-300"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Construction Journey Notes</label>
              <textarea
                name="journey"
                rows={4}
                value={currentProject.journey}
                onChange={handleFormChange}
                placeholder="Chronological notes on building foundation, carpenters carpentry wood framing, concrete pours..."
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2 px-3 text-sm outline-none text-zinc-300"
              />
            </div>
          </div>

          {/* Material Tag List */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">Material Palette Tags</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newMaterial}
                onChange={(e) => setNewMaterial(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addMaterialTag())}
                placeholder="Cedar wood, structural slate..."
                className="bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2 px-3 text-sm outline-none text-zinc-300 max-w-xs"
              />
              <button
                type="button"
                onClick={addMaterialTag}
                className="bg-zinc-800 hover:bg-zinc-700 px-4 text-xs tracking-wider uppercase font-light text-zinc-200"
              >
                Add
              </button>
            </div>
            {currentProject.materials.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {currentProject.materials.map((tag) => (
                  <span key={tag} className="bg-zinc-900 border border-zinc-800 px-3 py-1 text-xs text-zinc-400 font-light flex items-center space-x-2">
                    <span>{tag}</span>
                    <button 
                      type="button"
                      onClick={() => removeMaterialTag(tag)}
                      className="text-zinc-600 hover:text-zinc-400 font-bold"
                    >
                      &times;
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Photo Gallery Selector Grid */}
          <div className="space-y-4 border border-zinc-900 bg-zinc-950/40 p-6">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
              <h3 className="font-serif text-lg text-zinc-300">Photo Gallery</h3>
              <button
                type="button"
                onClick={() => openMediaSelector("gallery")}
                className="inline-flex items-center space-x-2 text-xs tracking-wider uppercase font-light text-zinc-400 hover:text-zinc-100"
              >
                <Plus className="h-4 w-4" />
                <span>Add Gallery Image</span>
              </button>
            </div>

            {currentProject.images.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4 pt-2">
                {currentProject.images.map((img, idx) => (
                  <div key={idx} className="group relative aspect-square border border-zinc-850 overflow-hidden bg-zinc-900">
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover opacity-75" />
                    
                    {/* Hover tools (including reordering left/right) */}
                    <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-2">
                      <div className="flex justify-between w-full">
                        <button
                          type="button"
                          onClick={() => moveGalleryImage(idx, "left")}
                          disabled={idx === 0}
                          className="p-1 hover:bg-zinc-800 rounded disabled:opacity-30"
                        >
                          &larr;
                        </button>
                        <button
                          type="button"
                          onClick={() => moveGalleryImage(idx, "right")}
                          disabled={idx === currentProject.images.length - 1}
                          className="p-1 hover:bg-zinc-800 rounded disabled:opacity-30"
                        >
                          &rarr;
                        </button>
                      </div>
                      
                      <button
                        type="button"
                        onClick={() => removeGalleryImage(idx)}
                        className="w-full text-center py-1 text-[10px] tracking-wider uppercase text-red-400 bg-red-950/30 border border-red-900/60"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-zinc-500 italic">No gallery images added yet.</p>
            )}
          </div>

          {/* Blueprint Drawings Selector Grid */}
          <div className="space-y-4 border border-zinc-900 bg-zinc-950/40 p-6">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
              <h3 className="font-serif text-lg text-zinc-300">Technical Drawings</h3>
              <button
                type="button"
                onClick={() => openMediaSelector("drawings")}
                className="inline-flex items-center space-x-2 text-xs tracking-wider uppercase font-light text-zinc-400 hover:text-zinc-100"
              >
                <Plus className="h-4 w-4" />
                <span>Add Drawing</span>
              </button>
            </div>

            {currentProject.drawings.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4 pt-2">
                {currentProject.drawings.map((img, idx) => (
                  <div key={idx} className="group relative aspect-square border border-zinc-850 overflow-hidden bg-zinc-900">
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover opacity-75" />
                    
                    <button
                      type="button"
                      onClick={() => removeDrawingImage(idx)}
                      className="absolute inset-x-0 bottom-0 bg-red-950/80 border-t border-red-900 py-1 text-center text-[10px] tracking-wider uppercase text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-zinc-500 italic">No technical drawings added yet.</p>
            )}
          </div>

          {/* Meta configurations (featured, published) */}
          <div className="flex gap-8 border-t border-zinc-900 pt-6">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                name="featured"
                checked={currentProject.featured}
                onChange={handleCheckboxChange}
                className="h-4 w-4 bg-zinc-950 border border-zinc-800 accent-zinc-100"
              />
              <span className="text-xs uppercase tracking-wider text-zinc-300">Feature on Homepage</span>
            </label>

            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                name="published"
                checked={currentProject.published}
                onChange={handleCheckboxChange}
                className="h-4 w-4 bg-zinc-950 border border-zinc-800 accent-zinc-100"
              />
              <span className="text-xs uppercase tracking-wider text-zinc-300">Publish immediately</span>
            </label>
          </div>

          {/* Form Actions */}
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
              <span>{saving ? "Saving Changes..." : "Save Project"}</span>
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

        {/* Media Select Modal rendering */}
        <MediaSelectModal
          isOpen={mediaModalOpen}
          onClose={() => setMediaModalOpen(false)}
          onSelect={handleMediaSelect}
          title={
            mediaTarget === "cover" 
              ? "Select Project Cover Image" 
              : mediaTarget === "gallery" 
              ? "Add Image to Photo Gallery" 
              : "Add Architectural Drawing"
          }
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
        <div className="space-y-1">
          <span className="text-[10px] tracking-[0.25em] uppercase text-zinc-500 font-light">Structure Database</span>
          <h1 className="font-serif text-3xl font-light text-zinc-100">Project Catalog CMS</h1>
        </div>
        <button
          onClick={handleNewClick}
          className="inline-flex items-center space-x-2 bg-zinc-100 text-zinc-950 px-5 py-2.5 text-xs tracking-wider uppercase font-medium hover:bg-zinc-300 transition-colors duration-300"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>New Project</span>
        </button>
      </div>

      {/* Projects Table */}
      {projects.length > 0 ? (
        <div className="border border-zinc-900 bg-zinc-950/20 overflow-hidden">
          <table className="w-full text-left border-collapse text-xs font-light tracking-wide uppercase text-zinc-400">
            <thead>
              <tr className="border-b border-zinc-900 bg-zinc-950/40 text-zinc-500 font-medium">
                <th className="p-4 w-12 text-center">Sort</th>
                <th className="p-4">Cover</th>
                <th className="p-4">Title</th>
                <th className="p-4">Type</th>
                <th className="p-4">Year</th>
                <th className="p-4">Status</th>
                <th className="p-4">Visibility</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900/60">
              {projects.map((project, idx) => (
                <tr key={project.id || project._id} className="hover:bg-zinc-900/10 transition-colors">
                  {/* Sorting Buttons */}
                  <td className="p-4 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <button
                        onClick={() => handleMoveOrder(idx, "up")}
                        disabled={idx === 0}
                        title="Move Up"
                        className="p-1 hover:text-zinc-100 disabled:opacity-20"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleMoveOrder(idx, "down")}
                        disabled={idx === projects.length - 1}
                        title="Move Down"
                        className="p-1 hover:text-zinc-100 disabled:opacity-20"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                  
                  {/* Cover image thumbnail */}
                  <td className="p-4 w-24">
                    <div className="relative aspect-[4/3] w-16 border border-zinc-900 bg-zinc-950 overflow-hidden">
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </td>

                  {/* Title & Slug */}
                  <td className="p-4 font-normal text-zinc-200">
                    <div className="space-y-0.5">
                      <h4 className="font-serif text-sm tracking-wide normal-case">{project.title}</h4>
                      <span className="text-[10px] text-zinc-500 font-mono tracking-normal normal-case">
                        /projects/{project.slug}
                      </span>
                    </div>
                  </td>

                  {/* Building Type */}
                  <td className="p-4">{project.details?.buildingType}</td>

                  {/* Year */}
                  <td className="p-4">{project.details?.year}</td>

                  {/* Status */}
                  <td className="p-4">
                    <span className="bg-zinc-900 text-zinc-400 border border-zinc-850 px-2 py-0.5 text-[9px]">
                      {project.details?.status}
                    </span>
                  </td>

                  {/* Visibility states */}
                  <td className="p-4 space-y-1 text-[9px] font-semibold">
                    <div className="flex items-center space-x-1.5">
                      <span className={`h-1.5 w-1.5 rounded-full ${project.published ? "bg-green-500" : "bg-zinc-600"}`} />
                      <span>{project.published ? "Published" : "Draft"}</span>
                    </div>
                    {project.featured && (
                      <div className="flex items-center space-x-1.5 text-yellow-500">
                        <Check className="h-2 w-2" />
                        <span>Featured</span>
                      </div>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => handleEditClick(project)}
                        title="Edit Project"
                        className="p-2 border border-zinc-900 hover:border-zinc-700 bg-zinc-950 text-zinc-400 hover:text-zinc-200 rounded transition-colors"
                      >
                        <Edit className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete((project.id || project._id)!.toString())}
                        title="Delete Project"
                        className="p-2 border border-zinc-900 hover:border-red-900/60 bg-zinc-950 text-zinc-500 hover:text-red-400 rounded transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-24 border border-dashed border-zinc-800 text-zinc-500 space-y-3">
          <Briefcase className="mx-auto h-8 w-8 text-zinc-600" />
          <h3 className="text-sm tracking-wider uppercase font-light">No projects in database</h3>
          <p className="text-xs text-zinc-650 font-light max-w-xs mx-auto">
            Click &quot;New Project&quot; to begin building your architecture catalog.
          </p>
        </div>
      )}
    </div>
  );
}
