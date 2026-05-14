import Model from "../models/Model.js"

export const getModels =
  async (req, res) => {
    try {
      const models =
        await Model.find({
          user: req.user._id,
        }).sort({
          createdAt: -1,
        })

      res.json(models)
    } catch (error) {
      res.status(500).json({
        message: error.message,
      })
    }
  }

export const saveCameraState =
  async (req, res) => {
    try {
      const { modelId } =
        req.params

      const {
        position,
        target,
      } = req.body

      const model =
        await Model.findById(
          modelId
        )

      if (!model) {
        return res.status(404).json({
          message:
            "Model not found",
        })
      }

      model.cameraState = {
        position,
        target,
      }

      await model.save()

      res.json({
        message:
          "Camera state saved",
      })
    } catch (error) {
      res.status(500).json({
        message: error.message,
      })
    }
  }