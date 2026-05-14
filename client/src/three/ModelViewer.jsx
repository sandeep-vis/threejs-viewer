// import { Canvas } from "@react-three/fiber"

// import Scene from "./Scene"

// const ModelViewer = ({
//   selectedModel,
// }) => {
//   return (
//     <Canvas
//       camera={{
//         position: [0, 0, 5],
//       }}
//     >
//       <Scene model={selectedModel} />
//     </Canvas>
//   )
// }

// export default ModelViewer

import { Canvas } from "@react-three/fiber"

import Scene from "./Scene"

const ModelViewer = ({
  selectedModel,
  selectedModelData,
}) => {
  const cameraPosition =
    selectedModelData?.cameraState
      ?.position

  return (
    <Canvas
      camera={{
        position: cameraPosition
          ? [
              cameraPosition.x,
              cameraPosition.y,
              cameraPosition.z,
            ]
          : [0, 0, 5],
      }}
    >
      <Scene
        model={selectedModel}
        selectedModelData={
          selectedModelData
        }
      />
    </Canvas>
  )
}

export default ModelViewer