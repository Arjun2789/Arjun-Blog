const express=require("express")
const router=express.Router()
const {createUser,getAllUsers,getUser,login}=require("../controllers/user.controller")

router.route("/createuser").post(createUser)
router.route("/getuser/:id").get(getUser)
router.route("/getallusers").get(getAllUsers)
router.route("/login").post(login)

module.exports=router