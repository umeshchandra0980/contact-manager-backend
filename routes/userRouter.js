const express = require("express")
const router = express.Router()

const {registerUsers,currentUser, loginUser} = require("../Controllers/userController")
const validateToken = require("../Middleware/validateUser")
router.post("/register",registerUsers)

router.post("/login",loginUser)

router.post("/current",validateToken,currentUser)

module.exports=router;