import mongoose, { Schema } from "mongoose";

const ExperienceSchema = new Schema(
  {
    company: { type: String, required: true },
    role: { type: String, required: true },
    duration: { type: String, required: true }, // e.g. "2020 - 2023"
    description: { type: String, required: true },
    awards: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Experience = mongoose.models.Experience || mongoose.model("Experience", ExperienceSchema);
