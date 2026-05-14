import express from "express"

import protect from "../middleware/authMiddleware.js"

import {
  upload,
  uploadModel,
} from "../controllers/uploadController.js"

const router = express.Router()

router.post(
  "/",
  protect,
  upload.single("model"),
  uploadModel
)

export default router