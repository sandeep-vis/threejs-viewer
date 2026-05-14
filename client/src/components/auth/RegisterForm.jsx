import { useState } from "react"

import { useNavigate } from "react-router-dom"

import Input from "../common/Input"

import Button from "../common/Button"

import { registerUser } from "../../services/authService"

const RegisterForm = () => {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  })

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      await registerUser(form)

      navigate("/")
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="
      w-full
      max-w-md
      bg-slate-900
      border
      border-slate-700
      p-8
      rounded-3xl
      shadow-2xl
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
        Register
      </h1>

      <div className="space-y-5">
        <Input
          type="text"
          placeholder="Enter Name"
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
        />

        <Input
          type="email"
          placeholder="Enter Email"
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <Input
          type="password"
          placeholder="Enter Password"
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
        />

        <Button
          text="Register"
          type="submit"
        />
      </div>
    </form>
  )
}

export default RegisterForm