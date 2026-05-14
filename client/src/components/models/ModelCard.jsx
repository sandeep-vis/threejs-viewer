const ModelCard = ({
  item,
  setSelectedModel,
}) => {
  return (
    <button
      onClick={() =>
        setSelectedModel(item.fileUrl)
      }
      className="
      w-full
      bg-slate-800
      hover:bg-slate-700
      transition-all
      p-4
      rounded-2xl
      text-left
      border
      border-slate-700
      "
    >
      <h3
        className="
        font-semibold
        text-white
        truncate
        "
      >
        {item.fileName}
      </h3>
    </button>
  )
}

export default ModelCard