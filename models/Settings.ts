import mongoose, { Schema } from "mongoose";

const SettingsSchema = new Schema(
  {
    key: { type: String, default: "site_settings", unique: true },
    
    // Hero Section
    heroImage: { type: String },
    heroTitle: { type: String },
    heroSubtitle: { type: String },
    
    // Homepage Intro & About
    introText: { type: String },
    aboutText: { type: String },
    aboutImage: { type: String },
    experienceImage: { type: String },
    skillsImage: { type: String },
    
    // Philosophy
    philosophyTitle: { type: String },
    philosophyText: { type: String },
    philosophyImage: { type: String },
    philosophySections: [
      {
        title: { type: String },
        text: { type: String },
        image: { type: String },
      }
    ],
    
    // Contact Info
    contactEmail: { type: String },
    contactPhone: { type: String },
    contactAddress: { type: String },
    contactMapUrl: { type: String },
    socials: {
      instagram: { type: String },
      linkedin: { type: String },
      behance: { type: String },
      website: { type: String },
    },
    
    // Resume & Portfolio PDFs
    resumePdfUrl: { type: String },
    portfolioPdfUrl: { type: String },
  },
  { timestamps: true }
);

export const Settings = mongoose.models.Settings || mongoose.model("Settings", SettingsSchema);
