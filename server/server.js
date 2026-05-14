import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import path from "path"
import connectDB from "./config/db.js"
import authRoutes from "./routes/authRoutes.js"
import uploadRoutes from "./routes/uploadRoutes.js"
import modelRoutes from "./routes/modelRoutes.js"
import {
    notFound,
    errorHandler,
} from "./middleware/errorMiddleware.js"

dotenv.config()

connectDB()

const app = express()

app.use(cors())

app.use(express.json())

app.use(
    "/uploads",
    express.static(
        path.join("uploads")
    )
)

app.use(
    "/api/auth",
    authRoutes
)

app.use(
    "/api/upload",
    uploadRoutes
)

app.use(
    "/api/models",
    modelRoutes
)

app.get("/", (req, res) => {
    res.send("API Running")
})

app.use(notFound)

app.use(errorHandler)

const PORT =
    process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(
        `Server running on ${PORT}`
    )
})