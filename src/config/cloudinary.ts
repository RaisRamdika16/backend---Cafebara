import { v2 as cloudinary } from "cloudinary";
import 'dotenv/config';
import multer from "multer";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "yniqdm00",
  api_key: process.env.CLOUDINARY_API_KEY || "144279773138982",
  api_secret: process.env.CLOUDINARY_API_SECRET || "RdIeBLLXh84PcIAyvfnoZ4u5YhM",
});

export const upload = multer({ storage: multer.memoryStorage() });
export default cloudinary;