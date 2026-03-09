const express = require("express")
const router = express.Router()
const { Register, Login, getall } = require("../controller/admin")

router.post('/reg', Register)
router.post('/login', Login)
router.get('/get', getall)

module.exports = router