const Product = require("../model/Product")

exports.ADDProduct = async (req,res)=>{
  const {name , price  , image , category} = req.body

  if(!name , !price , !image , !category){
    return res.status(403).json({message : "Filed required"})
  }
   const Exproduct = await Product.findOne({name})
      if(Exproduct){
      return res.status(403).json({message : "Already"})
      }


      if(!category === "Device" || !category === "Clothes"){
        return res.status(403).json({message : "Category is incorrect"})
      }

      const product = await Product.create({
        name,
        price,
        image,
        category
      })
      res.status(201).json({message : "Crated..", product})
}

exports.getall = async (req,res)=>{
  const product = await Product.find()

  if(!product){
    return res.status(403).json({message : "Empty."})
    
  }

  res.status(201).json({product})
}
exports.getbyId = async (req,res)=>{
  

  const product = await Product.findById(req.params.id)
  if(!product){
    return res.status(403).json({message : "Not found."})
  }
  res.status(201).json({product})
}

exports.Update = async (req,res)=>{
  

  const {name , price , img , category} = req.body

  const product = await Product.findByIdAndUpdate(req.params.id, {name , price , img , category} , {
    new : true,
    runValidators : true
  })

  if(!product){
    return res.status(403).json({message : "Not found."})
  }
  res.status(201).json({msg : "Updated..",product})
}
exports.Delete = async (req,res)=>{

  if(!id){
    return res.status(403).json({message : "Not id."})
  }

  const product = await Product.findByIdAndDelete(req.params.id)
  if(!product){
    return res.status(403).json({message : "Not found."})
  }
  res.status(201).json({msg : "Deleted.."})
}