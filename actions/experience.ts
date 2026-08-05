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

export async function saveExperienceAction(expData: any) {
  try {
    await verifyAdmin();
    const saved = await dataService.saveExperience(expData);
    revalidatePath("/");
    return { success: true, experience: JSON.parse(JSON.stringify(saved)) };
  } catch (error: any) {
    console.error("Save experience error:", error);
    return { success: false, error: error.message || "Failed to save experience." };
  }
}

export async function deleteExperienceAction(id: string) {
  try {
    await verifyAdmin();
    await dataService.deleteExperience(id);
    revalidatePath("/");
    return { success: true };
  } catch (error: any) {
    console.error("Delete experience error:", error);
    return { success: false, error: error.message || "Failed to delete experience." };
  }
}
