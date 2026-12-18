import cloudinary from "../src/config/cloudinary.js";
import { fileURLToPath } from "node:url";

const imagePath = fileURLToPath(new URL("./images.jpg", import.meta.url));

const testUpload = async () => {
  try {
    const result = await cloudinary.uploader.upload(imagePath, {
      folder: "vitafast/testing",
      resource_type: "image",
    });

    console.log("Image uploaded successfully");
    console.log("Image URL:", result.secure_url);
    console.log("Public ID:", result.public_id);
  } catch (error) {
    console.error("Upload failed:", error.message);
    process.exitCode = 1;
  }
};

testUpload();
