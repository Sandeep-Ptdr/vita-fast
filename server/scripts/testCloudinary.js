import "dotenv/config";
import cloudinary from "../src/config/cloudinary.js";

const testCloudinary = async () => {
  try {
    const result = await cloudinary.api.ping();

    console.log("Cloudinary connection successful");
    console.log(result);
  } catch (error) {
    console.error("Cloudinary connection failed:", error.message);

    process.exitCode = 1;
  }
};

testCloudinary();
