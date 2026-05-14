
import Sidebar from "./Sidebar"

import Navbar from "./Navbar"

const DashboardLayout = ({
  children,
}) => {
  return (
    <div
      className="
      min-h-screen
      flex
      bg-slate-950
      text-white
      "
    >
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout