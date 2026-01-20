const express = require("express");
const app = express();
require("dotenv").config()
const mongoUrl = process.env.MONGO_URL
const mongoose = require("mongoose");
const userRouter = require("./routes/user");
const cors = require("cors")
app.use(express.json());

app.use(cors({
    origin: ["http://localhost:3000", "https://zygobit-task-frontend.vercel.app"],
    credentials: true
}))
app.use("/user", userRouter)
 app.use((err, req, res, next) => {
    const status = err?.status;
    const message = err.message
    return res.status(status ?? 500).json({message: message ?? "Internal server error"})
})

mongoose.connect(mongoUrl)
.then(() => {
    app.listen(4000, () => console.log("server is listening"))
})
.catch((err) => console.log("err  in db", err))