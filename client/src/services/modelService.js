import API from "./api"

export const getModels = async () => {
  const response = await API.get(
    "/models"
  )

  return response.data
}

export const uploadModel =
  async (formData) => {
    const response = await API.post(
      "/upload",
      formData
    )

    return response.data
  }

export const saveCameraState =
  async (
    modelId,
    cameraData
  ) => {
    const response = await API.put(
      `/models/${modelId}/camera`,
      cameraData
    )

    return response.data
  }