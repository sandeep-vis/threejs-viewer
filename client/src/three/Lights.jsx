const Lights = () => {
  return (
    <>
      <ambientLight intensity={2} />

      <directionalLight
        position={[2, 2, 2]}
      />

      <directionalLight
        position={[-2, 5, 2]}
      />
    </>
  )
}

export default Lights