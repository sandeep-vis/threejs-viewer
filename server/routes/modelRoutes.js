import express from "express"

import protect from "../middleware/authMiddleware.js"

import {
  getModels,
  saveCameraState,
} from "../controllers/modelController.js"

const router = express.Router()

router.get(
  "/",
  protect,
  getModels
)

router.put(
  "/:modelId/camera",
  protect,
  saveCameraState
)

export default router