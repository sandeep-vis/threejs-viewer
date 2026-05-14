import ModelCard from "./ModelCard"

const ModelsList = ({
  models,
  setSelectedModel,
}) => {
  return (
    <div className="space-y-4 mt-6">
      {models.map((item) => (
        <ModelCard
          key={item._id}
          item={item}
          setSelectedModel={
            setSelectedModel
          }
        />
      ))}
    </div>
  )
}

export default ModelsList