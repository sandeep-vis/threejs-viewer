import {
  useEffect,
} from "react"

import { useThree } from "@react-three/fiber"

import { saveCameraState } from "../services/modelService"

const CameraSaver = ({
  selectedModelData,
}) => {
  const { camera } = useThree()

  useEffect(() => {
    const saveState = async () => {
      if (!selectedModelData) return

      try {
        await saveCameraState(
          selectedModelData._id,
          {
            position: {
              x: camera.position.x,
              y: camera.position.y,
              z: camera.position.z,
            },

            target: {
              x: 0,
              y: 0,
              z: 0,
            },
          }
        )
      } catch (error) {
        console.log(error)
      }
    }

    window.addEventListener(
      "mouseup",
      saveState
    )

    return () => {
      window.removeEventListener(
        "mouseup",
        saveState
      )
    }
  }, [camera, selectedModelData])

  return null
}

export default CameraSaver