const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()

exports.isAuth = async (req,res,next)=>{
  const {token} = req.cookies

  if(!token){
    return res.status(403).json({message : "Not authenticated"})
  }

  const decoded = jwt.verify(token , process.env.secret)
  req.user = decoded

  res.status(201).json({message : "Authenticated"})
  next()
}