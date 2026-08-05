"use server";

import { revalidatePath } from "next/cache";
import { dataService } from "@/lib/dataService";
import { checkSession } from "./auth";

// Guard helper to verify admin session
async function verifyAdmin() {
  const session = await checkSession();
  if (!session || session.role !== "admin") {
    throw new Error("Unauthorized access.");
  }
}

export async function saveProjectAction(projectData: any) {
  try {
    await verifyAdmin();
    
    // Format and sanitize slug to make it URL-safe
    if (!projectData.slug && projectData.title) {
      projectData.slug = projectData.title;
    }
    
    if (projectData.slug) {
      projectData.slug = projectData.slug
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-");
    }

    const saved = await dataService.saveProject(projectData);
    
    // Clear Next.js cache for projects pages
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${projectData.slug}`);
    
    return { success: true, project: JSON.parse(JSON.stringify(saved)) };
  } catch (error: any) {
    console.error("Save project error:", error);
    return { success: false, error: error.message || "Failed to save project." };
  }
}

export async function deleteProjectAction(id: string) {
  try {
    await verifyAdmin();
    const project = await dataService.getProjectById(id);
    const slug = project?.slug;
    
    await dataService.deleteProject(id);
    
    revalidatePath("/");
    revalidatePath("/projects");
    if (slug) {
      revalidatePath(`/projects/${slug}`);
    }
    
    return { success: true };
  } catch (error: any) {
    console.error("Delete project error:", error);
    return { success: false, error: error.message || "Failed to delete project." };
  }
}

export async function reorderProjectsAction(orderList: { id: string; order: number }[]) {
  try {
    await verifyAdmin();
    await dataService.updateProjectsOrder(orderList);
    revalidatePath("/");
    revalidatePath("/projects");
    return { success: true };
  } catch (error: any) {
    console.error("Reorder projects error:", error);
    return { success: false, error: error.message || "Failed to reorder projects." };
  }
}
