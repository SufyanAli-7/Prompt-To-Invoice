import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Upload an in-memory Multer file buffer to Cloudinary and return its secure URL.
 */
export function uploadBufferToCloudinary(file, folder = "prompt-to-invoice") {
  return new Promise((resolve, reject) => {
    if (!file?.buffer) {
      return reject(new Error("Missing file buffer for Cloudinary upload"));
    }

    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "image" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result?.secure_url || result?.url);
      }
    );

    stream.end(file.buffer);
  });
}

export default cloudinary;
