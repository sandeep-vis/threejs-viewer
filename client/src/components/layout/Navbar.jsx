

import {
  useNavigate,
} from "react-router-dom"

const Navbar = () => {
  const navigate =
    useNavigate()

  const logout = () => {
    localStorage.removeItem(
      "token"
    )

    navigate("/")
  }

  return (
    <div
      className="
      h-20
      border-b
      border-slate-800
      bg-slate-900
      px-6
      flex
      items-center
      justify-between
      "
    >
      <h2
        className="
        text-2xl
        font-bold
        "
      >
        ThreeJS Viewer
      </h2>

      <button
        onClick={logout}
        className="
        bg-red-500
        hover:bg-red-600
        px-6
        py-3
        rounded-2xl
        "
      >
        Logout
      </button>
    </div>
  )
}

export default Navbar