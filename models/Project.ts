import mongoose, { Schema } from "mongoose";

const ProjectSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    coverImage: { type: String, required: true },
    images: [{ type: String }],
    description: { type: String, required: true },
    details: {
      location: { type: String },
      year: { type: String },
      client: { type: String },
      siteArea: { type: String },
      builtArea: { type: String },
      status: { type: String }, // Completed, Ongoing, Concept
      buildingType: { type: String }, // Residential, Commercial, Hospitality, Interior, Landscape, Urban Design
      area: { type: String },
    },
    concept: { type: String },
    process: { type: String },
    materials: [{ type: String }],
    journey: { type: String },
    drawings: [{ type: String }],
    pdfUrl: { type: String },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    seo: {
      title: { type: String },
      description: { type: String },
      keywords: [{ type: String }],
    },
  },
  { timestamps: true }
);

export const Project = mongoose.models.Project || mongoose.model("Project", ProjectSchema);
