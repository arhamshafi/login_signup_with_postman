import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import ConnectDB from "./config/mongo.js"
dotenv.config()
ConnectDB()


const app = express()
app.use(cors())
app.use(express.json())


app.listen(process.env.PORT, () => {
    console.log("server is running on PORT : ", process.env.PORT);
})

