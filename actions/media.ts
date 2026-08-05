"use server";

import fs from "fs";
import path from "path";
import { uploadFile, deleteUploadedFile } from "@/lib/mediaService";
import { checkSession } from "./auth";

async function verifyAdmin() {
  const session = await checkSession();
  if (!session || session.role !== "admin") {
    throw new Error("Unauthorized access.");
  }
}

const LOCAL_UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

// Stock photography library presets to populate the Media Library
const STOCK_PRESETS = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
];

export async function uploadMediaAction(formData: FormData) {
  try {
    await verifyAdmin();
    const file = formData.get("file") as File;
    if (!file) {
      return { success: false, error: "No file provided." };
    }

    const url = await uploadFile(file);
    return { success: true, url };
  } catch (error: any) {
    console.error("Upload action error:", error);
    return { success: false, error: error.message || "Failed to upload file." };
  }
}

export async function deleteMediaAction(url: string) {
  try {
    await verifyAdmin();
    await deleteUploadedFile(url);
    return { success: true };
  } catch (error: any) {
    console.error("Delete action error:", error);
    return { success: false, error: error.message || "Failed to delete file." };
  }
}

export async function listMediaAction() {
  try {
    await verifyAdmin();
    
    const localFiles: string[] = [];
    if (fs.existsSync(LOCAL_UPLOAD_DIR)) {
      try {
        const files = fs.readdirSync(LOCAL_UPLOAD_DIR);
        files.forEach((file) => {
          // Ignore dotfiles / hidden files
          if (!file.startsWith(".")) {
            localFiles.push(`/uploads/${file}`);
          }
        });
      } catch (e) {
        console.error("Failed to read local upload directory:", e);
      }
    }

    // Combine local uploads with premium presets for immediate editor layout selection
    const combined = [...localFiles.reverse(), ...STOCK_PRESETS];
    return { success: true, media: combined };
  } catch (error: any) {
    console.error("List media error:", error);
    return { success: false, error: error.message || "Failed to list media." };
  }
}
