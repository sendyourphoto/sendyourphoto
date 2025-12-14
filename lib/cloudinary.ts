import { v2 as cloudinary } from "cloudinary";

function requiredEnv(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`${name} eksik (.env.local)`);
  return v;
}

cloudinary.config({
  cloud_name: requiredEnv("CLOUDINARY_CLOUD_NAME"),
  api_key: requiredEnv("CLOUDINARY_API_KEY"),
  api_secret: requiredEnv("CLOUDINARY_API_SECRET"),
});

export default cloudinary;
