const express = require("express")
const { ADDProduct, getall, getbyId, Update, Delete } = require("../controller/Product")
const router = express.Router()

router.post('/add', ADDProduct)
router.get('/getall', getall)
router.get("/get/:id", getbyId)
router.put('/update/:id', Update)
router.delete('/delete/:id', Delete)

module.exports = router