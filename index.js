const express = require("express");
const connectDb = require("./config/dbConnection")
const dotenv = require("dotenv").config();
const errorHandler = require("./Middleware/errorHandler")
connectDb()
const app = express()

port = process.env.port || 3000
console.log("MONGO_URI =", process.env.MONGO_URI);

app.use(express.json())
app.use("/api/contacts",require("./routes/ContactRoute"))
app.use("/api/users",require("./routes/userRouter"))
app.use(errorHandler)
app.listen(port,() => {console.log("running a port  ",port)})