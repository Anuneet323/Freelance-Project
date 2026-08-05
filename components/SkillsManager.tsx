"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { saveSkillAction, deleteSkillAction } from "@/actions/skills";
import { saveSettingsAction } from "@/actions/settings";
import MediaSelectModal from "./MediaSelectModal";
import { 
  Plus, 
  Edit, 
  Trash2, 
  Award, 
  Save, 
  Loader2,
  Image as ImageIcon
} from "lucide-react";

interface SkillData {
  _id?: string;
  id?: string;
  category: string;
  items: string[];
  order: number;
}

const DEFAULT_SKILL: SkillData = {
  category: "",
  items: [],
  order: 0,
};

export default function SkillsManager({ 
  initialSkills, 
  initialSettings 
}: { 
  initialSkills: SkillData[]; 
  initialSettings: any; 
}) {
  const router = useRouter();
  const [skills, setSkills] = useState<SkillData[]>(initialSkills);
  const [settings, setSettings] = useState(initialSettings);
  const [isEditing, setIsEditing] = useState(false);
  const [currentSkill, setCurrentSkill] = useState<SkillData>(DEFAULT_SKILL);
  const [saving, setSaving] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);

  // Sub item controls
  const [newSubItem, setNewSubItem] = useState("");

  const handleEditClick = (skill: SkillData) => {
    setCurrentSkill(skill);
    setIsEditing(true);
  };

  const handleNewClick = () => {
    setCurrentSkill({
      ...DEFAULT_SKILL,
      order: skills.length + 1,
    });
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setCurrentSkill(DEFAULT_SKILL);
  };

  const handleMediaSelect = async (url: string) => {
    const updatedSettings = { ...settings, skillsImage: url };
    setSettings(updatedSettings);
    setMediaOpen(false);
    
    try {
      const res = await saveSettingsAction(updatedSettings);
      if (res.success) {
        alert("Skills Section Profile Image saved successfully.");
        router.refresh();
      } else {
        alert(`Failed to save image: ${res.error}`);
      }
    } catch (err: any) {
      alert(`Error saving image: ${err.message}`);
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCurrentSkill((prev) => ({ ...prev, [name]: value }));
  };

  const addSubItem = () => {
    if (!newSubItem.trim()) return;
    if (currentSkill.items.includes(newSubItem.trim())) return;
    setCurrentSkill((prev) => ({
      ...prev,
      items: [...prev.items, newSubItem.trim()],
    }));
    setNewSubItem("");
  };

  const removeSubItem = (item: string) => {
    setCurrentSkill((prev) => ({
      ...prev,
      items: prev.items.filter((i) => i !== item),
    }));
  };

  const handleSaveSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentSkill.category) {
      alert("Please fill in the category name.");
      return;
    }

    setSaving(true);
    try {
      const res = await saveSkillAction(currentSkill);
      if (res.success && res.skill) {
        const savedSkill = res.skill;
        setSkills((prev) => {
          const id = savedSkill.id || savedSkill._id;
          const exists = prev.some((s) => s.id === id || s._id === id);
          if (exists) {
            return prev.map((s) => (s.id === id || s._id === id ? savedSkill : s));
          } else {
            return [...prev, savedSkill];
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
    if (!confirm("Are you sure you want to permanently delete this skill category?")) return;

    try {
      const res = await deleteSkillAction(id);
      if (res.success) {
        setSkills((prev) => prev.filter((s) => s.id !== id && s._id !== id));
        router.refresh();
      } else {
        alert("Failed to delete skill category.");
      }
    } catch (err: any) {
      alert("Error deleting skill category.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
        <div className="space-y-1">
          <span className="text-[10px] tracking-[0.25em] uppercase text-zinc-500 font-light">Tectonic Qualifications</span>
          <h1 className="font-serif text-3xl font-light text-zinc-100">Skills & Categories CMS</h1>
        </div>
        {!isEditing && (
          <button
            onClick={handleNewClick}
            className="inline-flex items-center space-x-2 bg-zinc-100 text-zinc-950 px-5 py-2.5 text-xs tracking-wider uppercase font-medium hover:bg-zinc-300 transition-colors duration-300"
          >
            <Plus className="h-4.5 w-4.5" />
            <span>Add Category</span>
          </button>
        )}
      </div>

      {!isEditing && (
        <div className="bg-zinc-950 border border-zinc-900 p-6 space-y-4 rounded-xl shadow-sm">
          <h3 className="font-serif text-lg text-zinc-300 border-b border-zinc-900 pb-2 flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-zinc-500" />
            Skills Section Profile Image
          </h3>
          <p className="text-xs text-zinc-500 font-light leading-relaxed">
            Upload or select a photo (e.g. parametric details screenshots, models, drawings) to display in the capabilities section.
          </p>
          <div className="flex gap-4">
            <input
              type="text"
              value={settings.skillsImage || ""}
              readOnly
              placeholder="Select profile image..."
              className="flex-1 bg-zinc-900 border border-zinc-800 py-2.5 px-3 text-xs outline-none text-zinc-400"
            />
            <button
              type="button"
              onClick={() => setMediaOpen(true)}
              className="bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 px-4 py-2.5 text-xs tracking-wider uppercase font-light text-zinc-200"
            >
              Choose Image
            </button>
          </div>
        </div>
      )}

      {isEditing ? (
        <form onSubmit={handleSaveSubmit} className="space-y-6 max-w-2xl font-light">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Category Name *</label>
            <input
              type="text"
              name="category"
              required
              value={currentSkill.category}
              onChange={handleFormChange}
              placeholder="e.g. BIM & Modeling, Core Practice"
              className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-200"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Add Skill Item</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newSubItem}
                onChange={(e) => setNewSubItem(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSubItem())}
                placeholder="e.g. Revit, Rhino, Hand Sketching"
                className="flex-1 bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
              />
              <button
                type="button"
                onClick={addSubItem}
                className="bg-zinc-800 hover:bg-zinc-700 px-4 text-xs tracking-wider uppercase font-light text-zinc-200"
              >
                Add
              </button>
            </div>
            
            {currentSkill.items.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {currentSkill.items.map((item) => (
                  <span key={item} className="bg-zinc-900 border border-zinc-850 px-2.5 py-1 text-xs text-zinc-400 flex items-center space-x-1.5">
                    <span>{item}</span>
                    <button type="button" onClick={() => removeSubItem(item)} className="text-zinc-600 hover:text-zinc-400 font-bold">&times;</button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 flex items-center gap-4">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center space-x-2 bg-zinc-100 text-zinc-950 px-5 py-2.5 text-xs tracking-wider uppercase font-medium hover:bg-zinc-300 transition-colors duration-300 disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              <span>{saving ? "Saving..." : "Save Category"}</span>
            </button>
            
            <button
              type="button"
              onClick={handleCancel}
              className="px-5 py-2.5 border border-zinc-800 text-zinc-400 hover:text-zinc-100 text-xs tracking-wider uppercase font-light"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : skills.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-light">
          {skills.map((skill) => (
            <div key={skill.id || skill._id} className="border border-zinc-900 bg-zinc-950/20 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                  <h3 className="font-serif text-lg text-zinc-200">{skill.category}</h3>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => handleEditClick(skill)}
                      className="p-1 hover:text-zinc-100 text-zinc-500"
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete((skill.id || skill._id)!.toString())}
                      className="p-1 hover:text-red-400 text-zinc-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                
                <ul className="space-y-1.5 text-xs text-zinc-400 tracking-wider">
                  {skill.items?.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <span className="h-1 w-1 bg-zinc-500 rounded-full" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 border border-dashed border-zinc-800 text-zinc-500 space-y-3">
          <Award className="mx-auto h-8 w-8 text-zinc-600" />
          <h3 className="text-sm tracking-wider uppercase font-light">No skill categories found</h3>
          <p className="text-xs text-zinc-650 font-light max-w-xs mx-auto">
            Click &quot;Add Category&quot; to begin building your professional skill portfolios.
          </p>
        </div>
      )}
      {mediaOpen && (
        <MediaSelectModal
          isOpen={mediaOpen}
          onClose={() => setMediaOpen(false)}
          onSelect={handleMediaSelect}
        />
      )}
    </div>
  );
}
