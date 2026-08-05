import fs from "fs";
import path from "path";
import { v2 as cloudinary } from "cloudinary";

// Configure Cloudinary if keys exist
const hasCloudinary = 
  !!process.env.CLOUDINARY_CLOUD_NAME && 
  !!process.env.CLOUDINARY_API_KEY && 
  !!process.env.CLOUDINARY_API_SECRET;

if (hasCloudinary) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

const LOCAL_UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

// Ensure the local uploads directory exists
function ensureLocalUploadDir() {
  if (!fs.existsSync(LOCAL_UPLOAD_DIR)) {
    fs.mkdirSync(LOCAL_UPLOAD_DIR, { recursive: true });
  }
}

export async function uploadFile(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  // 1. Try Cloudinary if keys are defined
  if (hasCloudinary) {
    try {
      const result = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { 
            resource_type: "auto",
            folder: "architect_portfolio",
          }, 
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        ).end(buffer);
      });
      return (result as any).secure_url;
    } catch (e) {
      console.error("Cloudinary upload failed, falling back to local storage:", e);
    }
  }

  // 2. Fallback to Local Storage
  ensureLocalUploadDir();
  const safeFilename = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
  const filePath = path.join(LOCAL_UPLOAD_DIR, safeFilename);
  
  fs.writeFileSync(filePath, buffer);
  
  // Return the public path accessible from the client
  return `/uploads/${safeFilename}`;
}

export async function deleteUploadedFile(fileUrl: string) {
  // If local file, remove it
  if (fileUrl.startsWith("/uploads/")) {
    const filename = fileUrl.replace("/uploads/", "");
    const filePath = path.join(LOCAL_UPLOAD_DIR, filename);
    if (fs.existsSync(filePath)) {
      try {
        fs.unlinkSync(filePath);
        return true;
      } catch (e) {
        console.error("Failed to delete local file:", e);
        return false;
      }
    }
  }

  // If Cloudinary file, attempt deletion using public ID
  if (hasCloudinary && fileUrl.includes("res.cloudinary.com")) {
    try {
      // Extract public ID from cloudinary URL
      // Format: https://res.cloudinary.com/cloud_name/image/upload/v123456/architect_portfolio/public_id.jpg
      const parts = fileUrl.split("/");
      const filenameWithExtension = parts[parts.length - 1];
      const filename = filenameWithExtension.split(".")[0];
      const publicId = `architect_portfolio/${filename}`;
      
      await cloudinary.uploader.destroy(publicId);
      return true;
    } catch (e) {
      console.error("Failed to delete Cloudinary file:", e);
      return false;
    }
  }

  return false;
}
