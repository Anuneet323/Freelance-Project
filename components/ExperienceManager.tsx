"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { saveExperienceAction, deleteExperienceAction } from "@/actions/experience";
import { saveSettingsAction } from "@/actions/settings";
import MediaSelectModal from "./MediaSelectModal";
import { 
  Plus, 
  Edit, 
  Trash2, 
  Calendar, 
  Save, 
  Loader2,
  Image as ImageIcon
} from "lucide-react";

interface ExperienceData {
  _id?: string;
  id?: string;
  company: string;
  role: string;
  duration: string;
  description: string;
  awards: string[];
  order: number;
}

const DEFAULT_EXP: ExperienceData = {
  company: "",
  role: "",
  duration: "",
  description: "",
  awards: [],
  order: 0,
};

export default function ExperienceManager({ 
  initialExperiences, 
  initialSettings 
}: { 
  initialExperiences: ExperienceData[]; 
  initialSettings: any; 
}) {
  const router = useRouter();
  const [experiences, setExperiences] = useState<ExperienceData[]>(initialExperiences);
  const [settings, setSettings] = useState(initialSettings);
  const [isEditing, setIsEditing] = useState(false);
  const [currentExp, setCurrentExp] = useState<ExperienceData>(DEFAULT_EXP);
  const [saving, setSaving] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);

  // Awards tags input
  const [newAward, setNewAward] = useState("");

  const handleEditClick = (exp: ExperienceData) => {
    setCurrentExp(exp);
    setIsEditing(true);
  };

  const handleNewClick = () => {
    setCurrentExp({
      ...DEFAULT_EXP,
      order: experiences.length + 1,
    });
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setCurrentExp(DEFAULT_EXP);
  };

  const handleMediaSelect = async (url: string) => {
    const updatedSettings = { ...settings, experienceImage: url };
    setSettings(updatedSettings);
    setMediaOpen(false);
    
    try {
      const res = await saveSettingsAction(updatedSettings);
      if (res.success) {
        alert("Experience Section Profile Image saved successfully.");
        router.refresh();
      } else {
        alert(`Failed to save image: ${res.error}`);
      }
    } catch (err: any) {
      alert(`Error saving image: ${err.message}`);
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCurrentExp((prev) => ({ ...prev, [name]: value }));
  };

  const addAward = () => {
    if (!newAward.trim()) return;
    if (currentExp.awards.includes(newAward.trim())) return;
    setCurrentExp((prev) => ({
      ...prev,
      awards: [...prev.awards, newAward.trim()],
    }));
    setNewAward("");
  };

  const removeAward = (award: string) => {
    setCurrentExp((prev) => ({
      ...prev,
      awards: prev.awards.filter((a) => a !== award),
    }));
  };

  const handleSaveSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentExp.company || !currentExp.role || !currentExp.duration || !currentExp.description) {
      alert("Please fill in all fields.");
      return;
    }

    setSaving(true);
    try {
      const res = await saveExperienceAction(currentExp);
      if (res.success && res.experience) {
        const savedExp = res.experience;
        setExperiences((prev) => {
          const id = savedExp.id || savedExp._id;
          const exists = prev.some((x) => x.id === id || x._id === id);
          if (exists) {
            return prev.map((x) => (x.id === id || x._id === id ? savedExp : x));
          } else {
            return [...prev, savedExp];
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
    if (!confirm("Are you sure you want to permanently delete this timeline position?")) return;

    try {
      const res = await deleteExperienceAction(id);
      if (res.success) {
        setExperiences((prev) => prev.filter((x) => x.id !== id && x._id !== id));
        router.refresh();
      } else {
        alert("Failed to delete timeline entry.");
      }
    } catch (err: any) {
      alert("Error deleting timeline entry.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
        <div className="space-y-1">
          <span className="text-[10px] tracking-[0.25em] uppercase text-zinc-500 font-light">Tectonic History</span>
          <h1 className="font-serif text-3xl font-light text-zinc-100">Experience & Timeline CMS</h1>
        </div>
        {!isEditing && (
          <button
            onClick={handleNewClick}
            className="inline-flex items-center space-x-2 bg-zinc-100 text-zinc-950 px-5 py-2.5 text-xs tracking-wider uppercase font-medium hover:bg-zinc-300 transition-colors duration-300"
          >
            <Plus className="h-4.5 w-4.5" />
            <span>Add Position</span>
          </button>
        )}
      </div>

      {!isEditing && (
        <div className="bg-zinc-950 border border-zinc-900 p-6 space-y-4 rounded-xl shadow-sm">
          <h3 className="font-serif text-lg text-zinc-300 border-b border-zinc-900 pb-2 flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-zinc-500" />
            Experience Section Profile Image
          </h3>
          <p className="text-xs text-zinc-500 font-light leading-relaxed">
            Upload or select a portrait photo or project details illustration to showcase next to your timeline credentials.
          </p>
          <div className="flex gap-4">
            <input
              type="text"
              value={settings.experienceImage || ""}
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
        <form onSubmit={handleSaveSubmit} className="space-y-6 max-w-3xl font-light">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Company / Studio *</label>
              <input
                type="text"
                name="company"
                required
                value={currentExp.company}
                onChange={handleFormChange}
                placeholder="Olson Kundig"
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-200"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Role / Title *</label>
              <input
                type="text"
                name="role"
                required
                value={currentExp.role}
                onChange={handleFormChange}
                placeholder="Project Architect"
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-200"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Duration *</label>
              <input
                type="text"
                name="duration"
                required
                value={currentExp.duration}
                onChange={handleFormChange}
                placeholder="2018 - 2022"
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-200"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Add Award or Competition Win</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newAward}
                  onChange={(e) => setNewAward(e.target.value)}
                  placeholder="e.g. AIA Honor Award 2021"
                  className="flex-1 bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
                />
                <button
                  type="button"
                  onClick={addAward}
                  className="bg-zinc-800 hover:bg-zinc-700 px-4 text-xs tracking-wider uppercase font-light text-zinc-200"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {currentExp.awards?.map((award) => (
                  <span key={award} className="bg-zinc-900 border border-zinc-850 px-2.5 py-1 text-xs text-zinc-400 flex items-center space-x-1.5">
                    <span>{award}</span>
                    <button type="button" onClick={() => removeAward(award)} className="text-zinc-600 hover:text-zinc-400 font-bold">&times;</button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Description / Achievements *</label>
            <textarea
              name="description"
              required
              rows={4}
              value={currentExp.description}
              onChange={handleFormChange}
              placeholder="Outline your responsibilities, key projects led, and structural integrations completed..."
              className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-350"
            />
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
              <span>{saving ? "Saving..." : "Save Position"}</span>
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
      ) : experiences.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {experiences.map((exp) => (
            <div key={exp.id || exp._id} className="border border-zinc-900 bg-zinc-950/20 p-6 flex flex-col sm:flex-row justify-between gap-6 items-start font-light">
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-serif text-xl text-zinc-200">{exp.role}</h3>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono italic">{exp.duration}</span>
                </div>
                <h4 className="text-xs uppercase tracking-wider text-zinc-400 font-semibold">{exp.company}</h4>
                <p className="text-xs text-zinc-450 leading-relaxed max-w-2xl">{exp.description}</p>
                
                {exp.awards && exp.awards.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.awards.map((award, idx) => (
                      <span key={idx} className="bg-zinc-900 border border-zinc-850 px-2 py-0.5 text-[9px] text-zinc-500 rounded">
                        {award}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Action keys */}
              <div className="flex items-center space-x-2 shrink-0 sm:self-start">
                <button
                  onClick={() => handleEditClick(exp)}
                  className="p-2 border border-zinc-900 hover:border-zinc-700 bg-zinc-950 text-zinc-400 hover:text-zinc-200 rounded transition-colors"
                >
                  <Edit className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => handleDelete((exp.id || exp._id)!.toString())}
                  className="p-2 border border-zinc-900 hover:border-red-900/60 bg-zinc-950 text-zinc-500 hover:text-red-400 rounded transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 border border-dashed border-zinc-800 text-zinc-500 space-y-3">
          <Calendar className="mx-auto h-8 w-8 text-zinc-600" />
          <h3 className="text-sm tracking-wider uppercase font-light">No timeline entries found</h3>
          <p className="text-xs text-zinc-650 font-light max-w-xs mx-auto">
            Click &quot;Add Position&quot; to populate your career history and award certificates.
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
