const express=require("express")
const router=express.Router()
const {createBlog,getBlogs,getOneBlog, updateBlog,deleteBlog}=require("../controllers/blog.controllers")
router.route("/createblog").post(createBlog)
router.route("/getblogs").get(getBlogs)
router.route("/getoneblog/:id").get(getOneBlog)
router.route("/updateblog/:id").put(updateBlog)
router.route("/deleteblog/:id").delete(deleteBlog)
module.exports=router