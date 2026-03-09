const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()

exports.TokenGenerate = (id , res)=>{
    const token = jwt.sign({id}, process.env.secret, {
      expiresIn : "7d"
    })

    res.cookie(token)
}