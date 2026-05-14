import { FaUpload } from "react-icons/fa"

const UploadBox = ({
  uploadFile,
}) => {
  return (
    <div
      className="
      bg-slate-900
      border
      border-slate-700
      rounded-3xl
      p-6
      "
    >
      <h2
        className="
        text-2xl
        font-bold
        text-cyan-400
        mb-6
        "
      >
        Upload GLB Model
      </h2>

      <label
        className="
        flex
        flex-col
        items-center
        justify-center
        gap-4
        border-2
        border-dashed
        border-slate-600
        rounded-3xl
        p-10
        cursor-pointer
        hover:border-cyan-500
        transition-all
        "
      >
        <FaUpload className="text-4xl" />

        <p>Click To Upload GLB File</p>

        <input
          type="file"
          accept=".glb"
          hidden
          onChange={uploadFile}
        />
      </label>
    </div>
  )
}

export default UploadBox