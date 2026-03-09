const bcrypt = require("bcrypt")
const Admin = require("../model/admin")
const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()

exports.Register = async (req,res)=>{
  const {email , password} = req.body

  if(!email || !password){
    return res.status(403).json({message : "Filed required"})

  }
  
  const Extadmin = await Admin.findOne({email})
  if(Extadmin){
    return res.status(403).json({message : "already.."})
  }

  const hash = await bcrypt.hash(password , 10)
  const admin = await Admin.create({
    email ,
    password : hash
  })

  res.status(201).json({message : "Created.." , admin})
}


exports.Login = async (req,res)=>{
    const {email , password} = req.body

    if(!email || !password){
      return res.status(403).json({message : "Filed required"})

    }
    const admin = await Admin.findOne({email}).select("+password")
    if(!admin){
      return res.status(403).json({message : "user not found"})
    }

    const token = jwt.sign({id : admin._id}, process.env.secret , {expiresIn : "7d"})
    res.cookie("token", token)
    res.status(201).json({message : "Welcome Admin..", token})

}
exports.getall = async (req,res)=>{
  return res.status(201).json({message : "clear.."})
}
