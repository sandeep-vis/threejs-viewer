// import { Navigate } from "react-router-dom"

// import useAuth from "../../hooks/useAuth"

// const ProtectedRoute = ({ children }) => {
//   const { user } = useAuth()

//   if (!user) {
//     return <Navigate to="/" />
//   }

//   return children
// }

// export default ProtectedRoute

import {
  Navigate,
} from "react-router-dom"

const ProtectedRoute = ({
  children,
}) => {
  const token =
    localStorage.getItem(
      "token"
    )

  if (
    token === null ||
    token === undefined
  ) {
    return <Navigate to="/" />
  }

  return children
}

export default ProtectedRoute