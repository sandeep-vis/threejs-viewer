import multer from "multer";
import path from "path";
import Model from "../models/Model.js";

/* ---------------------------
   STORAGE CONFIG
----------------------------*/
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

/* ---------------------------
   FILE FILTER (ONLY .GLB)
----------------------------*/
const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();

  if (ext === ".glb") {
    cb(null, true);
  } else {
    cb(new Error("Only .glb files are allowed"), false);
  }
};

/* ---------------------------
   MULTER MIDDLEWARE
----------------------------*/
export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB
  },
});

/* ---------------------------
   CONTROLLER: UPLOAD MODEL
----------------------------*/
export const uploadModel = async (req, res) => {
  try {
    console.log("UPLOAD HIT");

    console.log("FILE RECEIVED:", req.file);

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded or file rejected by multer",
      });
    }

    const fileUrl = `http://localhost:5000/uploads/${req.file.filename}`;

    const model = await Model.create({
      user: req.user?._id || null,

      fileName: req.file.filename,
      fileUrl,

      cameraState: {
        position: { x: 0, y: 0, z: 5 },
        target: { x: 0, y: 0, z: 0 },
      },
    });

    res.status(201).json({
      success: true,
      message: "Model uploaded successfully",
      data: model,
    });
  } catch (error) {
    console.error("UPLOAD ERROR:", error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};