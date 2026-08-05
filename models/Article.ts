import mongoose, { Schema } from "mongoose";

const ArticleSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    coverImage: { type: String, required: true },
    content: { type: String, required: true }, // Markdown or HTML rich text
    tags: [{ type: String }],
    readTime: { type: String },
    published: { type: Boolean, default: true },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const Article = mongoose.models.Article || mongoose.model("Article", ArticleSchema);
