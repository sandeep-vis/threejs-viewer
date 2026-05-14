import bcrypt from "bcryptjs"

import User from "../models/User.js"

import generateToken from "../utils/generateToken.js"

export const registerUser =
  async (req, res) => {
    try {
      const {
        name,
        email,
        password,
      } = req.body

      const existingUser =
        await User.findOne({
          email,
        })

      if (existingUser) {
        return res.status(400).json({
          message:
            "User already exists",
        })
      }

      const hashedPassword =
        await bcrypt.hash(password, 10)

      const user =
        await User.create({
          name,
          email,
          password:
            hashedPassword,
        })

      console.log(
        "Registered:",
        user.email
      )

      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(
          user._id
        ),
      })
    } catch (error) {
      console.log(error)

      res.status(500).json({
        message: error.message,
      })
    }
  }

export const loginUser =
  async (req, res) => {
    try {
      const { email, password } =
        req.body

      console.log(
        "Login Attempt:",
        email
      )

      const user =
        await User.findOne({
          email,
        })

      if (!user) {
        console.log(
          "User Not Found"
        )

        return res.status(400).json({
          message:
            "User not found",
        })
      }

      console.log(
        "User Found"
      )

      const isMatch =
        await bcrypt.compare(
          password,
          user.password
        )

      console.log(
        "Password Match:",
        isMatch
      )

      if (!isMatch) {
        return res.status(400).json({
          message:
            "Invalid password",
        })
      }

      console.log(
        "Login Success"
      )

      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(
          user._id
        ),
      })
    } catch (error) {
      console.log(error)

      res.status(500).json({
        message: error.message,
      })
    }
  }