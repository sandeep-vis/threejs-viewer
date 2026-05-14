import {
  OrbitControls,
  Grid,
} from "@react-three/drei"

import GLBModel from "./GLBModel"

import Lights from "./Lights"

import CameraSaver from "./CameraSaver"

const Scene = ({
  model,
  selectedModelData,
}) => {
  return (
    <>
      <Lights />

      <Grid
        args={[20, 20]}
        cellSize={1}
        cellThickness={1}
      />

      {model && (
        <GLBModel url={model} />
      )}

      <OrbitControls />

      <CameraSaver
        selectedModelData={
          selectedModelData
        }
      />
    </>
  )
}

export default Scene