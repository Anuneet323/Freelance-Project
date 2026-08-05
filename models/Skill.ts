import mongoose, { Schema } from "mongoose";

const SkillSchema = new Schema(
  {
    category: { type: String, required: true },
    items: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Skill = mongoose.models.Skill || mongoose.model("Skill", SkillSchema);
