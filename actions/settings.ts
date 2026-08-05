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

export async function saveSettingsAction(settingsData: any) {
  try {
    await verifyAdmin();
    const saved = await dataService.saveSettings(settingsData);
    
    // Global path updates
    revalidatePath("/");
    revalidatePath("/philosophy");
    revalidatePath("/contact");
    revalidatePath("/projects");
    revalidatePath("/writing");
    
    return { success: true, settings: JSON.parse(JSON.stringify(saved)) };
  } catch (error: any) {
    console.error("Save settings error:", error);
    return { success: false, error: error.message || "Failed to save settings." };
  }
}
