"use server";

import { revalidatePath } from "next/cache";
import { dataService } from "@/lib/dataService";
import { checkSession } from "./auth";

async function verifyAdmin() {
  const session = await checkSession();
  if (!session || session.role !== "admin") {
    throw new Error("Unauthorized access.");
  }
}

export async function saveArticleAction(articleData: any) {
  try {
    await verifyAdmin();
    
    // Format and sanitize slug to make it URL-safe
    if (!articleData.slug && articleData.title) {
      articleData.slug = articleData.title;
    }
    
    if (articleData.slug) {
      articleData.slug = articleData.slug
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-");
    }

    // Auto-calculate read time if not set
    if (!articleData.readTime && articleData.content) {
      const words = articleData.content.replace(/<[^>]*>/g, "").split(/\s+/).length;
      const mins = Math.ceil(words / 200); // 200 words per minute average
      articleData.readTime = `${mins} min read`;
    }

    const saved = await dataService.saveArticle(articleData);
    
    revalidatePath("/");
    revalidatePath("/writing");
    revalidatePath(`/writing/${articleData.slug}`);
    
    return { success: true, article: JSON.parse(JSON.stringify(saved)) };
  } catch (error: any) {
    console.error("Save article error:", error);
    return { success: false, error: error.message || "Failed to save article." };
  }
}

export async function deleteArticleAction(id: string) {
  try {
    await verifyAdmin();
    const article = await dataService.getArticleById(id);
    const slug = article?.slug;
    
    await dataService.deleteArticle(id);
    
    revalidatePath("/");
    revalidatePath("/writing");
    if (slug) {
      revalidatePath(`/writing/${slug}`);
    }
    
    return { success: true };
  } catch (error: any) {
    console.error("Delete article error:", error);
    return { success: false, error: error.message || "Failed to delete article." };
  }
}
