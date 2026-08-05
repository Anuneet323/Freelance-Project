"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { saveSettingsAction } from "@/actions/settings";
import MediaSelectModal from "./MediaSelectModal";
import { Save, Loader2, Image as ImageIcon, FileText } from "lucide-react";

interface PhilosophySection {
  _id?: string;
  id?: string;
  title: string;
  text: string;
  image: string;
}

interface SettingsData {
  heroImage: string;
  heroTitle: string;
  heroSubtitle: string;
  introText: string;
  aboutText: string;
  aboutImage: string;
  philosophyTitle: string;
  philosophyText: string;
  philosophyImage: string;
  philosophySections: PhilosophySection[];
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  contactMapUrl: string;
  socials: {
    instagram?: string;
    linkedin?: string;
    behance?: string;
    website?: string;
  };
  resumePdfUrl: string;
  portfolioPdfUrl: string;
}

export default function SettingsManager({ initialSettings }: { initialSettings: SettingsData }) {
  const router = useRouter();
  const [settings, setSettings] = useState<SettingsData>(initialSettings);
  const [activeTab, setActiveTab] = useState<"homepage" | "philosophy" | "contact" | "files">("homepage");
  const [saving, setSaving] = useState(false);

  // Media Select Modal states
  const [mediaOpen, setMediaOpen] = useState(false);
  const [mediaTarget, setMediaTarget] = useState<string | null>(null);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name.startsWith("socials.")) {
      const field = name.split(".")[1];
      setSettings((prev) => ({
        ...prev,
        socials: {
          ...prev.socials,
          [field]: value,
        },
      }));
    } else {
      setSettings((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handlePhilosophySectionChange = (index: number, field: string, value: string) => {
    const updatedSections = [...settings.philosophySections];
    updatedSections[index] = {
      ...updatedSections[index],
      [field]: value,
    };
    setSettings((prev) => ({
      ...prev,
      philosophySections: updatedSections,
    }));
  };

  const addPhilosophySection = () => {
    setSettings((prev) => ({
      ...prev,
      philosophySections: [
        ...prev.philosophySections,
        { title: "", text: "", image: "" },
      ],
    }));
  };

  const removePhilosophySection = (index: number) => {
    setSettings((prev) => ({
      ...prev,
      philosophySections: prev.philosophySections.filter((_, idx) => idx !== index),
    }));
  };

  // Media select overlay triggers
  const openMediaSelector = (target: string) => {
    setMediaTarget(target);
    setMediaOpen(true);
  };

  const handleMediaSelect = (url: string) => {
    if (!mediaTarget) return;

    if (mediaTarget.startsWith("philosophySection.")) {
      const index = parseInt(mediaTarget.split(".")[1], 10);
      handlePhilosophySectionChange(index, "image", url);
    } else {
      setSettings((prev) => ({
        ...prev,
        [mediaTarget]: url,
      }));
    }
    setMediaTarget(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await saveSettingsAction(settings);
      if (res.success) {
        alert("Settings successfully saved and compiled.");
        router.refresh();
      } else {
        alert(`Failed to save settings: ${res.error}`);
      }
    } catch (err: any) {
      alert(`Error saving settings: ${err.message}`);
    }
    setSaving(false);
  };

  return (
    <div className="space-y-6">
      {/* Settings Navigation Tabs */}
      <div className="flex border-b border-zinc-900 gap-2 overflow-x-auto select-none">
        {[
          { id: "homepage", name: "Homepage & Hero" },
          { id: "contact", name: "Contact & Socials" },
          { id: "files", name: "Portfolio & Resume PDFs" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-3 text-xs tracking-widest uppercase font-light border-b-2 shrink-0 ${
              activeTab === tab.id ? "border-zinc-100 text-zinc-100" : "border-transparent text-zinc-500"
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Main Settings Form */}
      <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl font-light">
        
        {/* TAB 1: HOMEPAGE & HERO */}
        {activeTab === "homepage" && (
          <div className="space-y-6">
            <h3 className="font-serif text-xl text-zinc-300 border-b border-zinc-900 pb-2">Hero Header Settings</h3>
            
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Hero Background Image</label>
              <div className="flex gap-4">
                <input
                  type="text"
                  name="heroImage"
                  value={settings.heroImage}
                  onChange={handleFormChange}
                  placeholder="Select background image..."
                  className="flex-1 bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
                />
                <button
                  type="button"
                  onClick={() => openMediaSelector("heroImage")}
                  className="bg-zinc-800 border border-zinc-750 hover:bg-zinc-700 px-4 text-xs tracking-wider uppercase font-light text-zinc-200"
                >
                  Choose Image
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Hero Title</label>
                <input
                  type="text"
                  name="heroTitle"
                  value={settings.heroTitle}
                  onChange={handleFormChange}
                  placeholder="Form. Light. Space."
                  className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-200"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Hero Subtitle</label>
                <input
                  type="text"
                  name="heroSubtitle"
                  value={settings.heroSubtitle}
                  onChange={handleFormChange}
                  placeholder="We design timeless architectural structures..."
                  className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-200"
                />
              </div>
            </div>

            <h3 className="font-serif text-xl text-zinc-300 border-b border-zinc-900 pb-2 pt-6">Homepage About Section</h3>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Editorial Intro Quote</label>
              <textarea
                name="introText"
                rows={3}
                value={settings.introText}
                onChange={handleFormChange}
                placeholder="Large-text intro on home page..."
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2 px-3 text-sm outline-none text-zinc-300 resize-none"
              />
            </div>

            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">About Paragraph Details</label>
              <textarea
                name="aboutText"
                rows={5}
                value={settings.aboutText}
                onChange={handleFormChange}
                placeholder="Detail history profile of the practice..."
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
              />
            </div>

            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">About Supporting Image</label>
              <div className="flex gap-4">
                <input
                  type="text"
                  name="aboutImage"
                  value={settings.aboutImage}
                  onChange={handleFormChange}
                  placeholder="Select supporting image..."
                  className="flex-1 bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
                />
                <button
                  type="button"
                  onClick={() => openMediaSelector("aboutImage")}
                  className="bg-zinc-800 border border-zinc-750 hover:bg-zinc-700 px-4 text-xs tracking-wider uppercase font-light text-zinc-200"
                >
                  Choose Image
                </button>
              </div>
            </div>
          </div>
        )}



        {/* TAB 3: CONTACT & SOCIALS */}
        {activeTab === "contact" && (
          <div className="space-y-6">
            <h3 className="font-serif text-xl text-zinc-300 border-b border-zinc-900 pb-2">Office Locations & Details</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Office Email</label>
                <input
                  type="email"
                  name="contactEmail"
                  value={settings.contactEmail}
                  onChange={handleFormChange}
                  placeholder="info@sarmishthasingh.com"
                  className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Office Phone</label>
                <input
                  type="text"
                  name="contactPhone"
                  value={settings.contactPhone}
                  onChange={handleFormChange}
                  placeholder="+1 (503) 555-0198"
                  className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Physical Office Address</label>
              <input
                type="text"
                name="contactAddress"
                value={settings.contactAddress}
                onChange={handleFormChange}
                placeholder="420 NW 11th Avenue, Portland, OR 97209, USA"
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Google Map Iframe Embed URL</label>
              <input
                type="text"
                name="contactMapUrl"
                value={settings.contactMapUrl}
                onChange={handleFormChange}
                placeholder="https://www.google.com/maps/embed?pb=..."
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
              />
            </div>

            <h3 className="font-serif text-xl text-zinc-300 border-b border-zinc-900 pb-2 pt-6">Digital Social Links</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Instagram Link</label>
                <input
                  type="text"
                  name="socials.instagram"
                  value={settings.socials?.instagram || ""}
                  onChange={handleFormChange}
                  placeholder="https://instagram.com/studio"
                  className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">LinkedIn Profile</label>
                <input
                  type="text"
                  name="socials.linkedin"
                  value={settings.socials?.linkedin || ""}
                  onChange={handleFormChange}
                  placeholder="https://linkedin.com/company/studio"
                  className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Behance Portfolio</label>
                <input
                  type="text"
                  name="socials.behance"
                  value={settings.socials?.behance || ""}
                  onChange={handleFormChange}
                  placeholder="https://behance.net/studio"
                  className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Alternate Website</label>
                <input
                  type="text"
                  name="socials.website"
                  value={settings.socials?.website || ""}
                  onChange={handleFormChange}
                  placeholder="https://studio-alternate.com"
                  className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PDF DOCUMENTS */}
        {activeTab === "files" && (
          <div className="space-y-6">
            <h3 className="font-serif text-xl text-zinc-300 border-b border-zinc-900 pb-2">Global Document Attachments</h3>
            
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Resume PDF Attachment</label>
              <div className="flex gap-4">
                <input
                  type="text"
                  name="resumePdfUrl"
                  value={settings.resumePdfUrl}
                  onChange={handleFormChange}
                  placeholder="Select PDF document from Media Library..."
                  className="flex-1 bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
                />
                <button
                  type="button"
                  onClick={() => openMediaSelector("resumePdfUrl")}
                  className="bg-zinc-800 border border-zinc-750 hover:bg-zinc-700 px-4 text-xs tracking-wider uppercase font-light text-zinc-200"
                >
                  Select PDF
                </button>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-zinc-900/60">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 block">Full Studio Portfolio PDF</label>
              <div className="flex gap-4">
                <input
                  type="text"
                  name="portfolioPdfUrl"
                  value={settings.portfolioPdfUrl}
                  onChange={handleFormChange}
                  placeholder="Select Portfolio PDF from Media Library..."
                  className="flex-1 bg-zinc-950/60 border border-zinc-800 focus:border-zinc-700 py-2.5 px-3 text-sm outline-none text-zinc-300"
                />
                <button
                  type="button"
                  onClick={() => openMediaSelector("portfolioPdfUrl")}
                  className="bg-zinc-800 border border-zinc-750 hover:bg-zinc-700 px-4 text-xs tracking-wider uppercase font-light text-zinc-200"
                >
                  Select PDF
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Global Save Controls */}
        <div className="pt-6 border-t border-zinc-900">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center space-x-2 bg-zinc-100 text-zinc-950 px-6 py-3 text-xs tracking-wider uppercase font-medium hover:bg-zinc-300 transition-colors duration-300 disabled:opacity-50"
          >
            {saving ? (
              <Loader2 className="h-4.5 w-4.5 animate-spin" />
            ) : (
              <Save className="h-4.5 w-4.5" />
            )}
            <span>{saving ? "Compiling Settings..." : "Save Settings"}</span>
          </button>
        </div>

      </form>

      {/* Media Select Modal rendering */}
      <MediaSelectModal
        isOpen={mediaOpen}
        onClose={() => setMediaOpen(false)}
        onSelect={handleMediaSelect}
        title="Select Asset from Library"
      />
    </div>
  );
}
