// import { useState } from "react"

// import { Link, useNavigate } from "react-router-dom"

// import Input from "../common/Input"

// import Button from "../common/Button"

// import { loginUser } from "../../services/authService"

// const LoginForm = () => {
//   const navigate = useNavigate()

//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   })

//   const handleSubmit = async (e) => {
//     e.preventDefault()

//     try {
//       const data = await loginUser(form)

//       localStorage.setItem(
//         "token",
//         data.token
//       )

//       navigate("/dashboard")
//     } catch (error) {
//       console.log(error)
//     }
//   }

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="
//       w-full
//       max-w-md
//       bg-slate-900
//       border
//       border-slate-700
//       p-8
//       rounded-3xl
//       shadow-2xl
//       "
//     >
//       <h1
//         className="
//         text-4xl
//         font-bold
//         text-cyan-400
//         mb-8
//         text-center
//         "
//       >
//         Login
//       </h1>

//       <div className="space-y-5">
//         <Input
//           type="email"
//           placeholder="Enter Email"
//           onChange={(e) =>
//             setForm({
//               ...form,
//               email: e.target.value,
//             })
//           }
//         />

//         <Input
//           type="password"
//           placeholder="Enter Password"
//           onChange={(e) =>
//             setForm({
//               ...form,
//               password: e.target.value,
//             })
//           }
//         />

//         <Button
//           text="Login"
//           type="submit"
//         />

//         <Link
//           to="/register"
//           className="
//           block
//           text-center
//           text-cyan-400
//           "
//         >
//           Create New Account
//         </Link>
//       </div>
//     </form>
//   )
// }

// export default LoginForm
// import {
//   useState,
// } from "react"

// import {
//   useNavigate,
//   Link,
// } from "react-router-dom"

// import {
//   loginUser,
// } from "../../services/authService"

// const LoginForm = () => {
//   const navigate = useNavigate()

//   const [email, setEmail] =
//     useState("")

//   const [
//     password,
//     setPassword,
//   ] = useState("")

//   const handleSubmit = async (
//     e
//   ) => {
//     e.preventDefault()

//     try {
//       const data =
//         await loginUser({
//           email,
//           password,
//         })

//       localStorage.setItem(
//         "token",
//         data.token
//       )

//       navigate("/dashboard")
//     } catch (error) {
//       console.log(error)
//     }
//   }

//   return (
//     <div
//       className="
//       min-h-screen
//       flex
//       items-center
//       justify-center
//       bg-slate-950
//       p-6
//       "
//     >
//       <form
//         onSubmit={handleSubmit}
//         className="
//         bg-slate-900
//         w-full
//         max-w-md
//         p-8
//         rounded-3xl
//         border
//         border-slate-700
//         shadow-2xl
//         "
//       >
//         <h1
//           className="
//           text-4xl
//           font-bold
//           text-cyan-400
//           mb-8
//           text-center
//           "
//         >
//           Login
//         </h1>

//         <div className="space-y-5">
//           <input
//             type="email"
//             placeholder="Enter Email"
//             value={email}
//             onChange={(e) =>
//               setEmail(
//                 e.target.value
//               )
//             }
//             className="
//             w-full
//             p-4
//             rounded-2xl
//             bg-slate-800
//             outline-none
//             "
//           />

//           <input
//             type="password"
//             placeholder="Enter Password"
//             value={password}
//             onChange={(e) =>
//               setPassword(
//                 e.target.value
//               )
//             }
//             className="
//             w-full
//             p-4
//             rounded-2xl
//             bg-slate-800
//             outline-none
//             "
//           />

//           <button
//             type="submit"
//             className="
//             w-full
//             bg-cyan-500
//             hover:bg-cyan-600
//             transition
//             p-4
//             rounded-2xl
//             font-bold
//             text-lg
//             "
//           >
//             Login
//           </button>

//           <p className="text-center">
//             No account?
//             <Link
//               to="/register"
//               className="
//               text-cyan-400
//               ml-2
//               "
//             >
//               Register
//             </Link>
//           </p>
//         </div>
//       </form>
//     </div>
//   )
// }

// export default LoginForm



import {
  useState,
} from "react"

import {
  useNavigate,
  Link,
} from "react-router-dom"

import {
  loginUser,
} from "../../services/authService"

const LoginForm = () => {
  const navigate = useNavigate()

  const [email, setEmail] =
    useState("")

  const [
    password,
    setPassword,
  ] = useState("")

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault()

    try {
      const data =
        await loginUser({
          email,
          password,
        })

      console.log(data)

      localStorage.setItem(
        "token",
        data.token
      )

      navigate("/dashboard")
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div
      className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-slate-950
      p-6
      "
    >
      <form
        onSubmit={handleSubmit}
        className="
        bg-slate-900
        w-full
        max-w-md
        p-8
        rounded-3xl
        border
        border-slate-700
        "
      >
        <h1
          className="
          text-4xl
          font-bold
          text-cyan-400
          mb-8
          text-center
          "
        >
          Login
        </h1>

        <div className="space-y-5">
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            className="
            w-full
            p-4
            rounded-2xl
            bg-slate-800
            outline-none
            "
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="
            w-full
            p-4
            rounded-2xl
            bg-slate-800
            outline-none
            "
          />

          <button
            type="submit"
            className="
            w-full
            bg-cyan-500
            hover:bg-cyan-600
            p-4
            rounded-2xl
            font-bold
            "
          >
            Login
          </button>

          <p className="text-center">
            No account?
            <Link
              to="/register"
              className="
              text-cyan-400
              ml-2
              "
            >
              Register
            </Link>
          </p>
        </div>
      </form>
    </div>
  )
}

export default LoginForm