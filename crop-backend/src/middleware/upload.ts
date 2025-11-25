// // src/middleware/upload.ts
// import multer from "multer";
// import path from "path";
// import fs from "fs";

// const UPLOAD_DIR = path.join(process.cwd(), "uploads");

// // ensure upload dir exists
// if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

// const storage = multer.diskStorage({
//   destination: (_req, _file, cb) => {
//     cb(null, UPLOAD_DIR);
//   },
//   filename: (_req, file, cb) => {
//     const ext = path.extname(file.originalname);
//     const name = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
//     cb(null, name);
//   },
// });

// const imageMime = /jpeg|jpg|png|webp/;
// const videoMime = /mp4|quicktime|mov|mpeg|webm/;

// export const fileFilter: multer.Options["fileFilter"] = (_req, file, cb) => {
//   const mimetype = file.mimetype.toLowerCase();
//   if (imageMime.test(mimetype) || videoMime.test(mimetype)) {
//     cb(null, true);
//   } else {
//     cb(new Error("Only images and videos are allowed"));
//   }
// };

// export const upload = multer({
//   storage,
//   limits: {
//     fileSize: 200 * 1024 * 1024, // 200MB max (adjust if needed)
//   },
//   fileFilter,
// });


// // --------------------------audio code start----------------

// src/middleware/upload.ts
import multer from "multer";
import path from "path";
import fs from "fs";

const UPLOAD_DIR = path.join(process.cwd(), "uploads");

// ensure upload dir exists
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, name);
  },
});

// existing allowed types
const imageMime = /jpeg|jpg|png|webp/;
const videoMime = /mp4|quicktime|mov|mpeg|webm/;

// ✅ NEW AUDIO TYPES
const audioMime = /mp3|wav|m4a|aac|ogg|mpeg/;

export const fileFilter: multer.Options["fileFilter"] = (_req, file, cb) => {
  const mimetype = file.mimetype.toLowerCase();

  if (
    imageMime.test(mimetype) ||
    videoMime.test(mimetype) ||
    audioMime.test(mimetype)         // 👈 Added audio support here
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only images, videos and audio files are allowed"));
  }
};

export const upload = multer({
  storage,
  limits: {
    fileSize: 200 * 1024 * 1024, // 200MB max upload
  },
  fileFilter,
});

//Home section start
