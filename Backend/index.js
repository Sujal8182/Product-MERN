  const express = require("express")
  const dotenv = require("dotenv")
  dotenv.config()
  const { ConnectDB } = require("./config/db")
  const router = require("./routes/Admin")
  const Prouter = require("./routes/Product")
  const cookieParser = require("cookie-parser")
  const app = express()
  const cors = require("cors")

  app.use(express.json())
  app.use(express.urlencoded({extended : true}))
  app.use(cookieParser())
  app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,         
}));
  ConnectDB()

  app.use('/api', router)
  app.use('/api/product', Prouter)
  
  app.listen(process.env.PORT, ()=>{
    console.log("Working...")
  })