import { useGLTF } from "@react-three/drei"

const GLBModel = ({ url }) => {
  const { scene } = useGLTF(url)

  return (
    <primitive
      object={scene}
      scale={1.5}
    />
  )
}

export default GLBModel