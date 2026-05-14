import {
  FaCube,
  FaUpload,
} from "react-icons/fa"

const Sidebar = () => {
  return (
    <aside
      className="
      w-72
      bg-slate-900
      border-r
      border-slate-800
      p-6
      "
    >
      <h1
        className="
        text-3xl
        font-bold
        text-cyan-400
        mb-10
        "
      >
        3D Dashboard
      </h1>

      <div className="space-y-4">
        <button
          className="
          w-full
          py-4
          bg-cyan-500
          rounded-2xl
          font-semibold
          flex
          items-center
          gap-3
          justify-center
          "
        >
          <FaUpload />

          Upload Models
        </button>

        <button
          className="
          w-full
          py-4
          bg-slate-800
          rounded-2xl
          flex
          items-center
          gap-3
          justify-center
          "
        >
          <FaCube />

          Saved Models
        </button>
      </div>
    </aside>
  )
}

export default Sidebar