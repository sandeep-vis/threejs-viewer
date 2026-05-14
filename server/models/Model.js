import mongoose from "mongoose"

const modelSchema =
  new mongoose.Schema(
    {
      user: {
        type:
          mongoose.Schema.Types
            .ObjectId,

        ref: "User",
      },

      fileName: String,

      fileUrl: String,

      cameraState: {
        position: {
          x: {
            type: Number,
            default: 0,
          },

          y: {
            type: Number,
            default: 0,
          },

          z: {
            type: Number,
            default: 5,
          },
        },

        target: {
          x: {
            type: Number,
            default: 0,
          },

          y: {
            type: Number,
            default: 0,
          },

          z: {
            type: Number,
            default: 0,
          },
        },
      },
    },
    {
      timestamps: true,
    }
  )

export default mongoose.model(
  "Model",
  modelSchema
)