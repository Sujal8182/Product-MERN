  const mongoose = require("mongoose")
  const dotenv = require("dotenv")
  dotenv.config()

  exports.ConnectDB = async ()=>{
    try {
      
      await mongoose.connect(process.env.MONGO_URI)
      .then(()=> console.log("connected.."))
      .catch((e)=> console.log(e))
    } catch (error) {
      console.error(error)
    }
  }