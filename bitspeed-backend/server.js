const express = require("express")


const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const identifyRoute = require("./routes/identify")

const app = express()


app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err))

app.use("/identify", identifyRoute)

app.listen(process.env.PORT, ()=>{
 console.log("Server running on port",process.env.PORT)
})